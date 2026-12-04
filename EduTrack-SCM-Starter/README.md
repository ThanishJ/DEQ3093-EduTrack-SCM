# EduTrack – Student Portfolio & Assessment Management System

A simulated educational management application for DEQ3093 Software Configuration Management.

## Scope
EduTrack demonstrates student profile viewing, portfolio records and assessment results using local mock data. It is a classroom simulation, not a production student information system. No real student data or authentication service is used.

## Features
- Mock login (any non-empty username and password)
- Student dashboard and profile
- Portfolio records
- Assessment results
- Simulated PDF export action (downloads a printable HTML report)

## Run locally
Open `src/index.html` in a browser. No server, database, package installation or API is required.

## SCM branch model
- `main`: Static library; protected release branch
- `develop`: Controlled integration and QA branch
- `feature/*` and `hotfix/*`: Dynamic development branches

## Suggested baseline tags
Create tags only after the corresponding documents/artifacts have been reviewed and committed:
- `v1.0.0-req`: approved requirements
- `v1.0.0-des`: approved design documents
- `v1.0.0-prod`: frozen product package and QA evidence

## Important
Use fictional names and marks only. Record actual team work in GitHub Issues, commits, pull requests and Actions runs. Do not fabricate screenshots, approvals, test results or commit contributions.
