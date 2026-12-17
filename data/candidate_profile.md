# Chris Hsiao — Candidate Profile

## About Chris

Chris Hsiao (full name MingCheng Hsiao) is a Frontend Developer with seven years of commercial experience building responsive, scalable web applications. He has experience developing server-side rendered applications, optimizing app performance, and working with APIs. He is seeking to bring this experience into a full-stack development role.

Chris completed the coursework for a Master of Applied Computing at Lincoln University in New Zealand in November 2026, and has a completion letter from the university. His graduation ceremony is expected in May 2027. On 2 December 2026 he was granted a 3-year New Zealand Post-Study Work Visa, an open work visa that lets him work full-time for any employer in New Zealand.

## Contact

- Location: Lincoln, Canterbury, New Zealand
- Email: chris.hsiao.nz@gmail.com
- GitHub: github.com/hsiaomingcheng
- LinkedIn: linkedin.com/in/ming-cheng-hsiao
- Portfolio website: portfolio.hsiao516.workers.dev

## Education

- Master of Applied Computing, Lincoln University, New Zealand. Coursework completed November 2026 (completion letter issued); graduation ceremony expected May 2027. Coursework included Advanced Database, comparing Neo4j with PostgreSQL, and a group project run with Scrum and Jira.
- Bachelor of Business Administration in Information Management, Kun Shan University, Taiwan. Graduated 2010.
- AI Agents Fundamentals certificate, Hugging Face.

## Work Experience

### Intern at Frizzell Agricultural Electronics (Jun 2026 – Nov 2026)

Chris was the company's sole IT person and rebuilt its WordPress and WooCommerce website.

- Worked directly with the non-technical general manager to gather requirements, plan timelines and report progress.
- Moved all of the old site's data into the new site first, then replaced the old pages with the new design on that base.
- Designed a new three-level site structure (industries, then solutions, then products) so customers can find what they need more easily.
- Added image alt text and checked colour contrast for accessibility; maintained the live site and fixed production issues.

### Frontend Developer at Bravo Star International Company Limited, Taiwan (Jun 2021 – Mar 2025)

At Bravo Star, Chris did frontend development for a large multi-client platform, working with backend and product teams.

- Built the Rich88 website (r88games.com) with Nuxt3 and server-side rendering, as a two-person team with his manager.
- Developed and maintained 15+ responsive client websites within one large platform using React, Vue.js and Nuxt3.
- Added role-based permission checks to every new admin feature: hid actions and menu pages by role, and used route guards to block unauthorised URLs.
- Built an admin feature that lets each client choose the layout for one section of their public website.
- Built the frontend for around five new e-wallet payment options, connecting to the company's backend APIs.
- Reduced bundle size by 5% with lazy loading, code splitting and smaller versions of third-party plugins.
- Worked with self-hosted GitLab, feature branches, code review and a staging environment before each release.

### Frontend Developer at link8tech, Taiwan (Oct 2020 – May 2021)

At link8tech, Chris developed and maintained game platform products across web and mobile apps.

- Built web and mobile features with React and React Native, including three custom mobile app templates.
- Joined a weekly on-call rotation to resolve production issues, and took part in daily stand-ups.

### Frontend Developer at Liren Technology Co., Ltd., Taiwan (Apr 2019 – Apr 2020)

At Liren Technology, Chris developed and maintained game platform products across web and mobile.

- Built a new landing page template and new customer landing pages.
- Built reusable React components with a three-level component structure, including an app-store-style swipe bar for mobile pages.

### Frontend Developer at WADE DIGITAL DESIGN, Taiwan (Feb 2017 – Feb 2019)

At WADE DIGITAL DESIGN, Chris built responsive websites for clients in many different industries.

- Turned design mockups into responsive HTML/CSS pages with CSS and JavaScript animations, working closely with UX/UI designers.
- Delivered websites for clients including MAY CHEN, MOCA Taipei, GOODTIRE, Papillon and H2O Hotel, and set up Schema structured data for richer search results.

## Portfolio: live websites Chris has built

Chris was responsible for the frontend of all of these websites. They are still online, though some may have been changed by other teams since he worked on them.

Built at Bravo Star:

- R88 (RiCH88), a server-side rendered site built with Nuxt3: https://r88games.com/en

Built at WADE DIGITAL DESIGN:

- MAY CHEN (美淳香料), a B2B food flavouring manufacturer in Taiwan: https://www.maychen.com.tw/en
- MOCA Taipei, the Museum of Contemporary Art, Taipei: https://www.mocataipei.org.tw/en
- GOODTIRE (安固橡膠), a Taiwanese maker of rubber inner tubes and rim tapes: https://www.goodtire.com.tw/en
- Papillon (法蝶珠寶), a jewelry brand: https://www.great-papillon.com.tw/zh-tw
- H2O Hotel: https://www.h2ohotel.com.tw/en

Chris's personal portfolio website: https://portfolio.hsiao516.workers.dev

## Personal project: TodoFlow

TodoFlow is a Trello-style board app Chris built. Source code: https://github.com/hsiaomingcheng/Todo-app. Live demo: https://todo-app-two-olive-85.vercel.app

- A board app with lists, cards, drag-and-drop, labels, checklists and search, built with a TypeScript React frontend and a FastAPI backend.
- JWT authentication and Argon2 password hashing; PostgreSQL accessed with plain SQL; deployed across Vercel, Render and Neon.
- Built with Claude Code by splitting the work into small steps and reviewing each part himself.

## Volunteering

### Volunteer at Avonside Elder Care Group (Apr 2026 – Jul 2026)

Chris volunteered weekly with a local elder care group in Christchurch, New Zealand, helping set up activity spaces and leading group exercise and games for elderly participants.

## Skills

- Frontend: React, Vue.js, Nuxt3, React Native, JavaScript, TypeScript, HTML, CSS, SCSS, Tailwind CSS, Pinia, Axios
- Backend and databases: Python, FastAPI, Flask, RESTful APIs, PostgreSQL, MySQL, SQL, Neo4j (coursework)
- AI and LLM: Gemini API, retrieval-augmented generation (RAG), embeddings, vector search (ChromaDB), prompt design, Claude Code
- Security: JWT authentication, Argon2 password hashing, role-based access control
- Tools and practices: Git, GitHub, GitLab, code review, CI/CD (Vercel), Render, Neon, Cloudflare, Jira, Agile/Scrum

## References

Available upon request.

## About this RAG chatbot project

### What the RAG chatbot is and why Chris built it

This website is a chatbot that answers questions about Chris using his CV. Chris built it in October 2026 as a portfolio project. He is very interested in AI applications, and thought it would be cool to build an AI assistant that only answers questions about him. The project also shows he can deliver a full-stack AI application end to end: the Python API, the retrieval pipeline, the React interface and the deployment. The source code is on GitHub: github.com/hsiaomingcheng/rag-chatbot.

### What Chris learned building the RAG chatbot

Chris started by having an AI coding assistant help him build the app, then went deeper until he understood the whole project and how data flows through it. Along the way he learned how a RAG system is put together and how it processes data, for example:

- why each chunk overlaps a little with the previous one, so text cut at a boundary keeps its context;
- why text is turned into embeddings before it is stored in a vector database, so it can be searched by meaning rather than by exact words;
- how the retrieved information is combined with the question before it is sent to the LLM.

The more he learned, the more he wanted to understand. For Chris, this project is no longer just an AI assistant: it is his starting point for diving into AI agents.

### How the RAG chatbot works

The chatbot uses Retrieval-Augmented Generation (RAG) with tool calling: the AI model first chooses how to look things up in Chris's CV, then answers only from what it found.

- On startup, the CV is split into chunks by section heading. Each chunk is tagged with its section (for example Work Experience), turned into a vector with Google's gemini-embedding-001 model, and stored in ChromaDB.
- For each question, Gemini (gemini-3.5-flash-lite) must pick a tool: a search that returns the 5 chunks most similar to the question, or one that returns Chris's whole work history, so "Which companies has he worked for?" never misses a job. It can use both.
- Gemini then answers only from the tool results, and the answer streams back to the browser piece by piece.

### Tech stack and design decisions in the RAG chatbot

- Frontend: React 19, Vite, Tailwind CSS and react-markdown, hosted on Vercel.
- Backend: Python, FastAPI and Uvicorn, hosted on Render. Both use free tiers.
- ChromaDB runs inside the backend instead of a hosted vector database, because the knowledge base is small. The free hosting wipes the disk on every restart, so the server rebuilds the database automatically on startup, and skips the work when a SHA-256 fingerprint shows the CV has not changed.
- The free server sleeps when idle and takes about 50 seconds to wake up. The website detects this, shows a "waking up" message, and unlocks the chat as soon as the server is ready.

### Security choices in the RAG chatbot

- There is no upload feature, so nobody can add false information about Chris to the knowledge base.
- The Gemini API key stays on the server in environment variables, never in the code or the website.
- The backend only accepts browser requests from the chatbot's own website (CORS), and questions are limited to 500 characters.
- The AI is told to answer only from Chris's CV and to say so when it does not know. For example, Chris's phone number is deliberately left out of the knowledge base, so the chatbot declines to give it.

<!-- TODO (Chris): add the sections below when ready, written in your own words.
## Master of Applied Computing — Projects and Coursework
## Why Chris is moving into full-stack development
-->
