# Nyontara

**A community-first safety reporting concept built around care, privacy, and accountability.**

Nyontara explores how a thoughtful reporting experience could help communities share concerns while keeping human judgement, privacy, and responsible follow-up at the centre.

## Current status

This repository currently contains a frontend prototype built with React and Vite. It includes:

- A responsive landing page describing the concept and its principles.
- A guided concern-reporting form with basic client-side validation.
- A demo confirmation screen that displays the entered information for the current page session.
- Clear messaging about privacy, human review, and prototype limitations.

**Important:** The form does not send reports to a backend, store them persistently, contact an NGO or emergency service, or perform AI-based threat detection. The confirmation is only a local frontend demonstration. Do not use this prototype to report an actual emergency. Contact local emergency services directly if someone is in immediate danger.

## Tech stack

- React 19
- Vite
- JavaScript
- CSS

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run lint
npm run build
```

## Project structure

```text
nyontara/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── nyontara-hero.jpg
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Responsible development roadmap

1. Define a safe, minimal report data model and retention policy.
2. Design consent, access control, and secure backend storage before collecting real reports.
3. Establish a trained human-review workflow and escalation criteria with qualified local partners.
4. Verify any support directory and emergency information before displaying it.
5. Add auditability, abuse prevention, accessibility testing, and security review.

AI should not independently label a person as dangerous or trigger punitive action. Any future assistance must be limited, explainable, reviewed by authorised people, and tested for bias and misuse.

## License

No license has been added yet. Contact the project owner before reusing or redistributing this project.
