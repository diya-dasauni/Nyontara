# Nyontara

**A community-first safety reporting concept built around care, privacy, and accountability.**

Nyontara explores how a thoughtful reporting experience could help communities share concerns while keeping privacy, human judgement, and responsible follow-up at the centre.

> **Prototype notice:** Nyontara is currently a frontend-only demonstration. Submitting the form does not send a report to a server, save it permanently, contact an NGO or emergency service, or trigger AI-based threat detection. Do not use this prototype to report a real incident or emergency. If someone is in immediate danger, contact the appropriate local emergency service directly.

## Project status

The current version is a responsive React interface that demonstrates the concept and a sample reporting flow. It is a work in progress, not an operational community-safety service.

## What the prototype includes

- Responsive landing page introducing the project and its principles.
- Guided concern form with category, description, and general-location fields.
- Basic client-side validation and character limits.
- Demo confirmation showing the submitted example within the current page session.
- Clear notices about privacy, human oversight, and the limits of the prototype.

## Design principles

- **Privacy by default:** Share only information that is necessary and safe to disclose. The form asks for a general location, not a private home address.
- **Human accountability:** Technology may help organise information, but people must remain responsible for decisions.
- **Careful review:** Unverified information must not be treated as proof or a verdict.
- **Proportionate response:** Any future workflow must be designed with qualified partners and appropriate safeguards.

## Tech stack

- React 19
- Vite
- JavaScript
- CSS

## Run locally

### Requirements

- Node.js
- npm

### Setup

Clone or download this repository, open a terminal in the project folder, and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

**Windows PowerShell note:** If PowerShell blocks the `npm.ps1` script because of its execution policy, use the Windows command wrapper instead:

```powershell
npm.cmd install
npm.cmd run dev
```

## Quality checks

Run these commands before submitting code changes:

```bash
npm run lint
npm run build
```

On Windows PowerShell, use `npm.cmd run lint` and `npm.cmd run build` if the `npm.ps1` execution-policy message appears.

## Project structure

```text
nyontara/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── nyontara-hero.jpg
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Responsible development roadmap

Before any real reporting capability is considered, the project would need:

1. A clearly defined, minimal report data model and retention policy.
2. Consent, access controls, secure backend storage, and a documented privacy process.
3. A trained human-review workflow with clear escalation criteria, developed with qualified local partners.
4. A verified support directory and carefully maintained emergency information.
5. Auditability, abuse prevention, accessibility testing, and an independent security review.

AI must not independently label a person as dangerous or trigger punitive action. Any future assistance must be limited, explainable, reviewed by authorised people, and tested for bias and misuse.

## License

No license has been added yet. All rights remain with the project owner; please contact the owner before reusing, modifying, or redistributing this project.
