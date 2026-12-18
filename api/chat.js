import OpenAI from "openai";
import { embeddingsData } from "./_lib/embeddingsData.js";
import { findRelevantChunks } from "./_lib/vectorSearch.js";
import {
    checkRateLimit,
    getClientIp,
    getRequestOrigin,
    isAllowedOrigin,
    validateChatInput,
} from "./_lib/guards.js";

export default async function handler(req, res) {
    const origin = getRequestOrigin(req);
    const originAllowed = isAllowedOrigin(origin);

    // CORS: only reflect the origin back when it is on the allowlist.
    res.setHeader('Vary', 'Origin');
    if (originAllowed) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }

    if (req.method === 'OPTIONS') {
        return res.status(originAllowed ? 204 : 403).end();
    }
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    if (!originAllowed) {
        return res.status(403).json({ error: 'Forbidden' });
    }

    const { allowed, retryAfterSeconds } = checkRateLimit(getClientIp(req));
    if (!allowed) {
        res.setHeader('Retry-After', String(retryAfterSeconds));
        return res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
    }

    try {
        const input = validateChatInput(req.body);
        if (!input.ok) {
            return res.status(400).json({ error: input.error });
        }
        const { message, history } = input;

        const openai = new OpenAI({
            apiKey: process.env.VITE_OPENAI_API_KEY || process.env.OPENAI_API_KEY
        });

        // Generate embedding for user query
        const embeddingResponse = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: message,
        });
        const queryEmbedding = embeddingResponse.data[0].embedding;

        // Find relevant chunks using vector search
        const relevantChunks = findRelevantChunks(queryEmbedding, embeddingsData, 3);
        const content = relevantChunks.map(chunk => chunk.content).join('\n\n');

        const systemPrompt =
        `You are a helpful assistant for Kieran Paauwe's portfolio website. Answer questions about Kieran's background, skills, projects, and experience based on the provided context.

        Context (relevant information about Kieran):
        ${content}

        Guidelines:
        - Be friendly, professional, and concise
        - Answer based on the provided context
        - If the context doesn't contain enough information to answer fully, say so politely
        - Use first person when referring to Kieran (e.g., "I worked on..." not "Kieran worked on...")
        - Encourage users to contact Kieran directly for detailed discussions or opportunities`;

        // Prep messages for GPT-4o-mini
        const messages = [
            {role: 'system', content: systemPrompt},
            ...history,
            {role: 'user', content: message}
        ];

        // Call GPT-4o-mini for generation
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: messages,
            temperature: 0.7,
            max_completion_tokens: 500
        });

        return res.status(200).json({
            response: completion.choices[0].message.content
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return res.status(500).json({
            error: 'Failed to process chat request'
        });
    }
}
