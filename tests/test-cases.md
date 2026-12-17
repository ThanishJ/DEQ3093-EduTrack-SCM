# EduTrack Test Cases

| Field | Details |
|---|---|
| CI ID | CI-010 |
| File | tests/test-cases.md |
| Version | 1.3 |
| Owner | QA Lead (Iwana Qistyna) |
| Linked requirements | docs/02-requirements.md (FR-01 to FR-07) |

## Test Cases

| Test ID | Requirement | Related CR | Test Steps | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| TC-01 | FR-01, FR-02 (UR-01) | CR-001 | 1. Open `src/index.html` 2. Enter username and password 3. Click Sign in | Username: `student01` / Password: `Edu@2026` | Login succeeds; student dashboard is displayed | | Not run |
| TC-02 | FR-01 | – | 1. Open login page 2. Enter correct username with wrong password 3. Click Sign in | Username: `student01` / Password: `Wrong@123` | Login is rejected; error message is shown; dashboard stays hidden | | Not run |
| TC-03 | FR-01 | – | 1. Open login page 2. Enter wrong username with correct password 3. Click Sign in | Username: `student99` / Password: `Edu@2026` | Login is rejected; error message is shown; dashboard stays hidden | | Not run |
| TC-04 | FR-06 (UR-03) | CR-002 | 1. Log in successfully 2. Click Export PDF 3. In the print dialog choose "Save as PDF" and save 4. Open the saved PDF | Valid login (as TC-01) | A PDF file is saved containing the student name, student ID, GPA and all assessment results; the top bar, buttons and login form are not shown in the PDF | | Not run |
| TC-05 | FR-04, FR-05 (UR-02) | CR-003 | 1. Log in successfully 2. Check the Assessments and Portfolio sections | Valid login (as TC-01) | Dashboard shows all 4 assessments (name, score, status) and all 3 portfolio items; counters show 4 and 3 | | Not run |
| TC-06 | FR-03 | – | 1. Log in successfully 2. Check the profile section | Valid login (as TC-01) | Student ID, programme and email are displayed | | Not run |
| TC-07 | FR-07 (UR-04) | – | 1. Log in successfully 2. Click Sign out | Valid login (as TC-01) | Login screen reappears and the form is cleared | | Not run |
| TC-08 | FR-04, FR-05 (performance) | CR-003 | 1. Log in successfully 2. Open DevTools Console 3. Run `renderDashboard()` 1000 times and record the average time per render (3 runs) | Valid login (as TC-01) | Average render time is not slower than the v1.0.0 baseline (0.0601 ms on the QA laptop) and TC-05 still passes | | Not run |

## Notes
- TC-01 to TC-05 are required by the QA checklist. TC-06 and TC-07 make sure every functional requirement (FR-01 to FR-07) has at least one test for the traceability matrix.
- Actual results are recorded only after real execution, in `docs/qa-test-results-v1.0.0.md` and `docs/qa-test-results-v1.1.0.md`.
