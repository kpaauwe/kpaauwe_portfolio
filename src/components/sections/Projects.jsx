import { RevealOnScroll } from '../RevealOnScroll'

// To add, remove or reorder a project, edit this list. `link` is optional.
const projects = [
  {
    title: "Cage Dynasty",
    description:
      "A co-developed desktop MMA promotion sim built with Electron, React and TypeScript. It has a deterministic fight-simulation engine, real-time 3D fight playback in Three.js with procedural IK animation, and a Playwright-driven visual regression suite.",
    tech: ["Electron", "React", "TypeScript", "Vite", "Three.js", "Playwright"],
    link: { href: "https://github.com/kpaauwe/Cage-Dynasty-Releases", label: "View Releases" },
  },
  {
    title: "We Run The World Coaching (Wix)",
    description: (
      <>
        Built an initial <i>no-code</i> website for WRTWC using Wix. Designed a site that enabled the
        owner to easily update content without technical knowledge while maintaining a clean and
        professional look.
      </>
    ),
    tech: ["Wix", "Agile Development"],
  },
  {
    title: "Athlete Helper Application",
    description:
      "This project implements a complete volleyball team management system built on four organized MongoDB collections, each supported by thorough JSON Schema validation. The backend includes twelve strategic indexes such as unique, compound, text, and partial indexes to maintain efficient queries and data accuracy. The system also makes extensive use of more than thirty six find queries that utilize logical, comparison, expression, and array operators, along with eight multi stage aggregation pipelines that carry out complex transformations. To enhance usability, the project incorporates text search capabilities and a Next.js frontend designed for clear and effective data visualization.",
    tech: ["Next.js", "MongoDB", "Database Systems"],
    link: { href: "https://github.com/kpaauwe/CSCI485_Project", label: "View Github Repo" },
  },
  {
    title: "Crypt Crawler",
    description:
      "2D top down Dungeon Crawler game built using pygame from Python. School group project with 3 developers. Used API's to randomly generate map levels based on weather and included random facts imported and displayed during level switching",
    tech: ["Python", "Pygame", "Github", "Agile development"],
    link: { href: "https://github.com/kmplit/csci331project", label: "View Github Repo" },
  },
  {
    title: "We Run The World Coaching (React Rebuild)",
    description:
      "Rebuilt the WRTWC site with React, TailwindCSS, and GSAP for a modern, interactive experience. Implemented Stripe-powered payments for custom plans, a role-based member dashboard with authentication, and training tools with data stored in MongoDB. Integrated Cloudinary for media and collaborated closely with the client in an iterative feedback loop throughout the summer. Listened to member feedback through development and tailored the site to their needs.",
    tech: ["React", "TailwindCSS", "GSAP", "Express", "Node.js", "MongoDB", "Stripe", "Cloudinary", "Agile Development", "Jira", "Vercel", "Render"],
    link: { href: "https://weruntheworldcoaching.com", label: "View Site" },
  },
  {
    title: "Tower of Dave",
    description:
      "A procedurally generated 2.5D tower-climbing platformer inspired by Jump King and Jetpack Joyride. Built core mechanics in C++ and extended features with Unreal Engine Blueprints.",
    tech: ["Unreal Engine 5", "C++", "UE Blueprints", "Waterfall Development"],
    link: { href: "https://github.com/kp4ws/tower-of-dave", label: "View Github Repo" },
  },
  {
    title: "My Portfolio",
    description: (
      <>
        The site you're browsing right now! Includes an AI chat assistant (bottom-right corner) that
        answers questions about my experience and projects, using retrieval-augmented generation over
        a custom knowledge base with OpenAI embeddings and a serverless API. Also features custom
        animations, a loading screen, and a <i>reveal-on-scroll</i> component for smooth transitions.
      </>
    ),
    tech: ["React", "Vite", "TailwindCSS", "OpenAI API", "RAG", "Vercel Functions", "EmailJS"],
    link: { href: "https://github.com/kpaauwe/kpaauwe_portfolio", label: "View Github Repo" },
  },
  {
    title: "Workout Tracker App",
    description:
      "A mobile app built with React Native (Expo) to track workouts and progress. Designed a clean UI and structured TypeScript components for scalability.",
    tech: ["React Native (Expo)", "TypeScript"],
    link: { href: "https://github.com/kpaauwe/workout-tracker", label: "View Github Repo" },
  },
  {
    title: "TraderSync AI Coach",
    description:
      "Worked in a team of 3 to design and refine an AI-powered trading coach used by tens of thousands of traders. Built hierarchical logic flows and prompt strategies to interpret trading data, detect patterns, and deliver actionable feedback. Led development of the memory component to persist user-specific context across conversations.",
    tech: ["Prompt Engineering", "Logic Flows", "AI Systems", "User Feedback Integration"],
    link: { href: "https://tradersync.com/features/", label: "View Description" },
  },
  {
    title: "Pacwest Database Application",
    description:
      "C++ and Oracle SQL application for managing public information on the BC collegiate athletics league. Provided a text-based interface for querying and modifying the database with clean, maintainable code.",
    tech: ["C++", "Oracle SQL", "Database Systems"],
    link: { href: "https://github.com/kpaauwe/pacwest_dba", label: "View Github Repo" },
  },
]

const ProjectCard = ({ title, description, tech, link }) => (
  <article className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400 mb-4">{description}</p>
    <ul className="flex flex-wrap gap-2 mb-4" aria-label="Technologies used">
      {tech.map((item) => (
        <li key={item} className="bg-green-500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
          {item}
        </li>
      ))}
    </ul>
    {link && (
      <div className="flex justify-between items-center">
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label}: ${title} (opens in a new tab)`}
          className="text-green-400 hover:text-green-300 transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
        >
          {link.label}
        </a>
      </div>
    )}
  </article>
)

export const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-green-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  )
}
