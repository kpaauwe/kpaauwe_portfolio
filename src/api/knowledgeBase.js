/*
 Extract content from About, Projects, Experience sections
- Structure into semantic chunks (e.g., per project, per skill category, per experience)
- Each chunk: `{ id, category, content, metadata }`
*/

export const knowledgeChunks = [
  {
    "id": "hero_intro",
    "category": "about",
    "content": "Hello, I'm Kieran Paauwe. I am a student full-stack developer with a drive for creating clean and efficient products with modern technology.",
    "metadata": { "section": "home", "type": "intro" }
  },
  {
    "id": "about_summary",
    "category": "about",
    "content": "Highly motivated and detail-oriented Computer Science student (B.Sc) in my fifth year at Vancouver Island University, completing a minor in Mathematics. Most recently a Student Developer intern at Stack Technologies in Calgary. Eager to apply my programming skills and passion for creating user-friendly and visually appealing web experiences with usability in mind. Dedicated to contributing to a dynamic team and gaining practical experience in the field.",
    "metadata": { "section": "about", "type": "summary" }
  },
  {
    "id": "skills_frontend",
    "category": "skills",
    "content": "Frontend technologies include React, Next.js, TailwindCSS, GSAP, JavaScript, HTML, and CSS.",
    "metadata": { "section": "about", "type": "frontend" }
  },
  {
    "id": "skills_backend",
    "category": "skills",
    "content": "Backend technologies include Node.js, Express, MongoDB, Oracle SQL, C/C++, C#, Lisp, and Python.",
    "metadata": { "section": "about", "type": "backend" }
  },
  {
    "id": "skills_tools",
    "category": "skills",
    "content": "Tools and platforms include GitHub, GitLab, Visual Studio Code, Jira, Power Automate, Azure Form Recognizer, SharePoint, Portkey, EmailJS, and Stripe.",
    "metadata": { "section": "about", "type": "tools" }
  },
  {
    "id": "education",
    "category": "education",
    "content": "B.Sc in Computer Science with a minor in Mathematics at Vancouver Island University (2022-present, currently in fifth year). Honour Roll Student with a GPA of 3.8. Relevant coursework includes Data Structures, Web Programming, Database Systems, HCI and UI/UX, and Networks.",
    "metadata": { "section": "about", "type": "education" }
  },
  {
    "id": "work_stack_technologies",
    "category": "experience",
    "content": "Student Developer Intern at Stack Technologies in Calgary, Alberta (May 2026 - August 2026, on-site). Trained machine learning models so new documents could be recognized as a trained document type and paginated, and ran Doc Doctor sessions reviewing training sets to approve or reject documents as a given type. Extracted metadata from trained types such as Certificates of Amalgamation and Transfers of Operatorship using Azure Form Recognizer and Catalyst, so the relevant information could fill UI segments for clients. Incorporated U.S. document types into the system to support Stack's U.S. integration. Evaluated Stack's AI model by prompting it and assessing its output. Built a Power Automate automation that makes client uploads easier: when a client changes a SharePoint document's field to Final, the flow extracts the folder name and file contents and sends an HTTP API request to Stack for that specific well file. Developed a React/Node proof of concept to replace the Power Automate flow, a SharePoint/Stack integration that connects to Stack from SharePoint and to SharePoint from Stack using Microsoft Graph, an Azure app registration and an SPFx ListView Command Set (a SharePoint toolbar widget), and presented it in in-person client demos. Wrote Python scripts and macros to automate repetitive manual tasks like data extraction. Skills include C#, machine learning, Power Automate, SharePoint, Microsoft Graph, Azure, React, Node.js and Python.",
    "metadata": { "section": "experience", "type": "work" }
  },
  {
    "id": "work_wrwtc_2025",
    "category": "experience",
    "content": "Web Development for We Run The World Coaching (2025). Rebuilt and modernized the website using React, TailwindCSS, and GSAP. Implemented a secure membership dashboard with authentication and role-based access, integrated Stripe payments, and migrated blog content. Improved usability and performance while collaborating closely with the client.",
    "metadata": { "section": "experience", "type": "work" }
  },
  {
    "id": "work_tradersync",
    "category": "experience",
    "content": "AI Developer Intern at TraderSync (2025). Worked in a 3-person team to build an AI coaching system used by tens of thousands of traders. Designed logic flows and prompt strategies to interpret trading data and provide insights. Led development of the memory component and coordinated with senior developers. Iterated based on user feedback to improve reliability.",
    "metadata": { "section": "experience", "type": "work" }
  },
  {
    "id": "work_wrwtc_2022",
    "category": "experience",
    "content": "Web Development for We Run The World Coaching (2022). Built the original website using Wix, enabling the owner to easily manage and update content without technical knowledge.",
    "metadata": { "section": "experience", "type": "work" }
  },
  {
    "id": "work_earls",
    "category": "experience",
    "content": "Line Coach at Earl's Kitchen and Bar (2020-2024). Managed high-pressure environments, ensured quality service, and trained and mentored new employees.",
    "metadata": { "section": "experience", "type": "work" }
  },
  {
    "id": "project_cage_dynasty",
    "category": "projects",
    "content": "Cage Dynasty. A co-developed desktop MMA promotion sim built with Electron, React and TypeScript (with Vite). It has a deterministic fight-simulation engine, real-time 3D fight playback in Three.js with procedural IK animation, and a Playwright-driven visual regression suite. Tech: Electron, React, TypeScript, Vite, Three.js, Playwright. Public builds are released on GitHub at https://github.com/kpaauwe/Cage-Dynasty-Releases.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_wrwtc_wix",
    "category": "projects",
    "content": "We Run The World Coaching (Wix). Built an initial no-code website using Wix, allowing easy content updates while maintaining a clean and professional design.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_athlete_helper",
    "category": "projects",
    "content": "Athlete Helper Application. A full volleyball team management system using MongoDB with JSON schema validation, advanced indexing, complex queries, and aggregation pipelines. Includes text search and a Next.js frontend for data visualization.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_crypt_crawler",
    "category": "projects",
    "content": "Crypt Crawler. A 2D dungeon crawler built with Python and Pygame. Features procedural generation using APIs and dynamic content such as weather-based levels and random facts.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_wrwtc_rebuild",
    "category": "projects",
    "content": "We Run The World Coaching (React Rebuild). Rebuilt the platform with React, TailwindCSS, and GSAP. Added Stripe payments, authentication, a role-based dashboard, MongoDB storage, and Cloudinary integration. Developed iteratively with user feedback.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_tower_of_dave",
    "category": "projects",
    "content": "Tower of Dave. A procedurally generated 2.5D tower-climbing platformer inspired by Jump King and Jetpack Joyride. Built with C++ and Unreal Engine Blueprints.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_portfolio",
    "category": "projects",
    "content": "My Portfolio. A React-based site featuring an AI chat assistant that answers questions about Kieran using retrieval-augmented generation over a custom knowledge base with OpenAI embeddings, plus custom animations, a loading screen, and smooth reveal-on-scroll transitions.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_workout_app",
    "category": "projects",
    "content": "Workout Tracker App. A mobile app built with React Native (Expo) to track workouts and progress, featuring a clean UI and scalable TypeScript architecture.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_tradersync_ai",
    "category": "projects",
    "content": "TraderSync AI Coach. Built an AI-powered trading coach in a team of three. Designed prompt strategies and logic flows to analyze trading data, detect patterns, and provide feedback. Led development of memory systems for persistent user context.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "project_pacwest_db",
    "category": "projects",
    "content": "Pacwest Database Application. A C++ and Oracle SQL system for managing collegiate athletics data with a text-based interface for querying and updating information.",
    "metadata": { "section": "projects", "type": "project" }
  },
  {
    "id": "contact_prompt",
    "category": "contact",
    "content": "Send me a message.",
    "metadata": { "section": "contact", "type": "cta" }
  },
  {
    "id": "contact_info",
    "category": "contact",
    "content": "My email is kpaauwe04@gmail.com, My Number is 403-870-9406",
    "metadata": { "section": "contact", "type": "cta" }
  },
  {
    "id": "my_links",
    "category": "contact",
    "content": "GitHub: https://github.com/kpaauwe, LinkedIn: https://www.linkedin.com/in/kieran-paauwe/",
    "metadata": { "section": "contact", "type": "cta" }
  }, {
    "id": "contact_message",
    "category": "contact",
    "content": "Feel free to reach out to me via email or LinkedIn! I'm always open to discussing new opportunities, collaborations, or just connecting with fellow developers.",
    "metadata": { "section": "contact", "type": "message" }
  }, {
    "id": "hobbies",
    "category": "about",
    "content": "In my free time, I enjoy running, playing volleyball, and exploring game development. I'm passionate about creating engaging and interactive experiences, whether it's through coding or physical activity.",
    "metadata": { "section": "about", "type": "hobbies" }
  }
  // Add more chunks for each project, experience, skill...
];