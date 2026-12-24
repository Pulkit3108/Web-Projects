# Web Projects

A collection of independent web-development learning projects built with React, Node.js, and vanilla JavaScript.

| Project | Stack | Description |
| --- | --- | --- |
| [News Hunter](News%20Hunter/) | React | Category-based news reader using News API |
| [TextUtils](TextUtils/) | React | Text transformation utility |
| [To Do List](To%20Do%20List/) | HTML, CSS, JavaScript | Browser-based task list |
| [iNotebook](iNotebook/) | MERN | Authenticated notes application |

## Preview

| News Hunter | TextUtils | To Do List |
| --- | --- | --- |
| ![News Hunter](Docs/screenshots/news-hunter.png) | ![TextUtils](Docs/screenshots/textutils.png) | ![To Do List](Docs/screenshots/todo-list.png) |

| iNotebook sign in | iNotebook notes |
| --- | --- |
| ![iNotebook sign in](Docs/screenshots/inotebook-login.png) | ![iNotebook notes](Docs/screenshots/inotebook-notes.png) |

## Running A Project

Each directory is independent. Open the project README for its setup and run commands. React projects use their own `package.json`; do not run package commands from the repository root.

## Notes

- This repository is a learning portfolio, not a unified application.
- Store API keys, database URLs, and JWT secrets only in local environment files, never in Git.
- No license has been selected. Do not assume permission to copy, modify, or redistribute the projects.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## iNotebook local sessions

Run the UI at \`http://localhost:3000\`. Start a disposable local MongoDB instance or provide
\`MONGODB_URI\` through the backend process environment. From \`iNotebook/backend\`, install
the locked dependencies, set a private random signing secret and launch the backend.

\`\`\`bash
npm ci
export JWT_SECRET="$(node -p "require('node:crypto').randomBytes(32).toString('hex')")"
node index.js
\`\`\`

Sessions expire after an hour. Sign in again after expiry or a secret change. Check that a
new account can immediately open its own notes and that a signed-out request fails.
