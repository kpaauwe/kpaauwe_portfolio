// Request guards for the chat endpoint: origin allowlist, per-visitor rate
// limiting, and validation of the client-supplied conversation history.

// ---------------------------------------------------------------------------
// Origin allowlist
// ---------------------------------------------------------------------------

const DEFAULT_ALLOWED_ORIGINS = ['https://kpaauwe-portfolio.vercel.app'];

// Extra origins (comma separated) can be added without a code change,
// e.g. a custom domain: ALLOWED_ORIGINS=https://kieranpaauwe.com
const extraOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(o => o.trim().replace(/\/$/, ''))
    .filter(Boolean);

// A deployment always accepts its own URL, so Vercel preview deployments
// (e.g. kpaauwe-portfolio-git-<branch>-kpaauwe.vercel.app) can use the chat.
// These are set by Vercel and contain the host without a protocol.
const selfOrigins = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
    .filter(Boolean)
    .map(host => `https://${host}`);

const ALLOWED_ORIGINS = new Set([...DEFAULT_ALLOWED_ORIGINS, ...extraOrigins, ...selfOrigins]);

// Any port on localhost / 127.0.0.1, for `npm run dev` and `vercel dev`.
// Not accepted on the production deployment.
const LOCALHOST_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const IS_PRODUCTION = process.env.VERCEL_ENV === 'production';

export function isAllowedOrigin(origin) {
    if (!origin || typeof origin !== 'string') return false;
    if (ALLOWED_ORIGINS.has(origin)) return true;
    return !IS_PRODUCTION && LOCALHOST_RE.test(origin);
}

// Browsers always send Origin on cross-origin requests and on same-origin
// POSTs. Fall back to Referer for the rare client that omits Origin.
export function getRequestOrigin(req) {
    const origin = req.headers.origin;
    if (origin) return origin;
    const referer = req.headers.referer;
    if (!referer) return null;
    try {
        return new URL(referer).origin;
    } catch {
        return null;
    }
}

// ---------------------------------------------------------------------------
// Rate limiting
// ---------------------------------------------------------------------------
// In-memory sliding window per IP. Serverless instances don't share memory,
// so this is best-effort: it stops a single visitor (or script) hammering a
// warm instance, which is the main cost risk. For a hard global limit, swap
// the Map for a shared store such as Upstash Redis / Vercel KV.

export const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
export const RATE_LIMIT_MAX = 10; // requests per window per visitor
const MAX_TRACKED_VISITORS = 5000;

const hits = new Map(); // ip -> array of request timestamps

export function getClientIp(req) {
    const forwarded = req.headers['x-forwarded-for'];
    if (typeof forwarded === 'string' && forwarded.length > 0) {
        return forwarded.split(',')[0].trim();
    }
    return req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

// Returns { allowed, retryAfterSeconds }.
export function checkRateLimit(key, now = Date.now()) {
    const windowStart = now - RATE_LIMIT_WINDOW_MS;
    const recent = (hits.get(key) || []).filter(t => t > windowStart);

    if (recent.length >= RATE_LIMIT_MAX) {
        hits.set(key, recent);
        const retryAfterMs = recent[0] + RATE_LIMIT_WINDOW_MS - now;
        return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
    }

    recent.push(now);
    hits.set(key, recent);

    // Keep memory bounded: drop stale entries, then oldest if still too big.
    if (hits.size > MAX_TRACKED_VISITORS) {
        for (const [k, times] of hits) {
            if (times[times.length - 1] <= windowStart) hits.delete(k);
        }
        while (hits.size > MAX_TRACKED_VISITORS) {
            hits.delete(hits.keys().next().value);
        }
    }

    return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit() {
    hits.clear();
}

// ---------------------------------------------------------------------------
// Input validation
// ---------------------------------------------------------------------------

export const MAX_MESSAGE_LENGTH = 500;
export const MAX_HISTORY_ITEMS = 10; // reject anything longer outright
export const HISTORY_ITEMS_USED = 6; // only the most recent are sent to the model
export const MAX_HISTORY_CONTENT_LENGTH = 3000; // per entry (assistant replies can be ~500 tokens)
const ALLOWED_ROLES = new Set(['user', 'assistant']);

// Returns { ok: true, message, history } or { ok: false, error }.
export function validateChatInput(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { ok: false, error: 'Invalid request body' };
    }

    const { message, conversationHistory = [] } = body;

    if (typeof message !== 'string') {
        return { ok: false, error: 'Invalid message' };
    }
    const trimmedMessage = message.trim();
    if (!trimmedMessage || trimmedMessage.length > MAX_MESSAGE_LENGTH) {
        return { ok: false, error: 'Invalid message' };
    }

    if (!Array.isArray(conversationHistory)) {
        return { ok: false, error: 'Invalid conversation history' };
    }
    if (conversationHistory.length > MAX_HISTORY_ITEMS) {
        return { ok: false, error: 'Conversation history too long' };
    }

    const history = [];
    for (const entry of conversationHistory) {
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
            return { ok: false, error: 'Invalid conversation history' };
        }
        const { role, content } = entry;
        if (!ALLOWED_ROLES.has(role) || typeof content !== 'string') {
            return { ok: false, error: 'Invalid conversation history' };
        }
        if (content.length > MAX_HISTORY_CONTENT_LENGTH) {
            return { ok: false, error: 'Conversation history entry too long' };
        }
        const trimmed = content.trim();
        if (trimmed) {
            // Rebuild the object so no extra fields (name, tool_calls, ...) reach the model.
            history.push({ role, content: trimmed });
        }
    }

    return {
        ok: true,
        message: trimmedMessage,
        history: history.slice(-HISTORY_ITEMS_USED),
    };
}
