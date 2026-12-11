# Fortexa

Cyber Security Complete Project

## Dashboard prototype

Fortexa is a responsive, browser-based product prototype for a small-business security dashboard. It demonstrates a possible owner experience across alerts, guided actions, security posture, recommendations, and product areas.

## Run it

Open `index.html` in a current desktop or mobile browser. No build step or package install is required.

Open `admin.html` for the separate Fortexa operator dashboard.

## Design reference

The supplied visual reference is saved at `assets/dashboard-reference.png` for future design work. The dashboard itself is built with HTML and CSS; this image is not required to run the prototype.

## What works in this prototype

- Responsive dashboard layout with a collapsible mobile navigation.
- Clickable product navigation with illustrative section summaries.
- Guided response dialogs for sample identity, device, exposure, MFA, and update findings.
- Selecting and confirming an action updates the demo interface and displays a confirmation.
- Report, help, support, and notification buttons provide prototype feedback.

The admin dashboard adds an all-client alert queue, escalation review, assignment and status changes, internal notes, response-action previews, client workspace invitations, and per-workspace member roles. Demo admin changes are saved in the current browser with `localStorage`.

## Important

This is a front-end prototype with illustrative data. It does not connect to email, identity providers, endpoint protection, cloud services, backups, threat feeds, or an AI-agent gateway. It does not monitor businesses, send invitations, enforce access roles, or execute security actions. Admin records are stored in one browser and are not a secure shared system. Production use requires real integrations, a secure backend, tenant isolation, server-side authorization, authentication, audit logging, and tested response workflows before use with customer systems.

The example design uses a guided approval step before changing security settings. Actions that could interrupt business operations should include a clear impact description and be performed only by an authorized user.
