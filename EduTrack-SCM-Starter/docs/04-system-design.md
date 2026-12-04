# System Design Document – Draft

## Architecture
EduTrack is a client-side demonstration. The browser loads HTML, applies CSS, executes JavaScript and renders fictional mock data. No backend server or database is used.

## Main components
1. Presentation: `src/index.html` and `src/styles.css`.
2. Application logic: `src/app.js`.
3. Mock data: JavaScript object in `src/app.js`.
4. Verification: manual test cases and GitHub Actions syntax checks.

## Data entities (conceptual)
Student, PortfolioEntry and Assessment. These are conceptual entities for the assignment; the prototype stores their sample records as JavaScript objects rather than database tables.

## Security note
The demo login is not real authentication. Do not use real passwords or personal data.
