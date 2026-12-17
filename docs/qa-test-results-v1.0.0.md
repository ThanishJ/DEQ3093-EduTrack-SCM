# EduTrack QA Test Results – v1.0.0 (Product Baseline)

| Field | Details |
|---|---|
| Document | docs/qa-test-results-v1.0.0.md |
| Related CIs | CI-010 (tests/test-cases.md), CI-009 (.github/workflows/ci.yml) |
| Build tested | `develop` branch, commit `fc98768` (Merge PR #15, Prepare Release v1.0.0) |
| Application | EduTrack-SCM-Starter/src/index.html |
| Test date | 18/12/2026 |
| Tester | Iwana Qistyna (QA Lead) |
| Environment | Windows, Microsoft Edge (local file) |

## 1. Manual Test Results

| Test ID | Requirement | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC-01 | FR-01, FR-02 | `student01` / `Edu@2026` | Login succeeds; dashboard is displayed | Error "Invalid username or password." shown; dashboard not displayed | **FAIL** |
| TC-02 | FR-01 | `student01` / `Wrong@123` | Login rejected; error message shown | Error "Invalid username or password." shown; dashboard stays hidden | PASS |
| TC-03 | FR-01 | `student99` / `Edu@2026` | Login rejected; error message shown | Error "Invalid username or password." shown; dashboard stays hidden | PASS |
| TC-04 | FR-06 | Valid login | Report file downloads | Could not be executed: requires successful login (TC-01 failed) | BLOCKED |
| TC-05 | FR-04, FR-05 | Valid login | 4 assessments and 3 portfolio items shown | Could not be executed: requires successful login (TC-01 failed) | BLOCKED |
| TC-06 | FR-03 | Valid login | Student ID, programme and email shown | Could not be executed: requires successful login (TC-01 failed) | BLOCKED |
| TC-07 | FR-07 | Valid login | Login screen reappears after Sign out | Could not be executed: requires successful login (TC-01 failed) | BLOCKED |

## 2. Automated Test Results (GitHub Actions – CI-009)

| Check | Result | Evidence |
|---|---|---|
| HTML check (htmlhint) | PASS – no errors found | EduTrack CI run, PR #14 |
| JavaScript syntax check (`node --check`) | PASS | EduTrack CI run, PR #14 |
| Unit test TC-02 (wrong password rejected) | PASS | `ok 1 - TC-02` in Actions log |
| Unit test TC-03 (wrong username rejected) | PASS | `ok 2 - TC-03` in Actions log |

## 3. Summary

| Total | Pass | Fail | Blocked |
|---|---|---|---|
| 7 | 2 | 1 | 4 |

## 4. Defects Found

| Defect | Test | Severity | Description | Action |
|---|---|---|---|---|
| DEF-01 | TC-01 | Critical | Valid demo credentials (`student01` / `Edu@2026`) are rejected, so no user can log in. | Raise as **CR-001** (Critical Defect) |

**QA observation (for Lead Developer to confirm):** in `app.js`, the entered password is converted to lowercase (`password.toLowerCase()`) before it is compared with `Edu@2026`. A password containing capital letters can therefore never match.

## 5. QA Recommendation

v1.0.0 may be frozen as the Product Baseline (`v1.0.0-prod`) with DEF-01 listed as a known issue in the Release Notes. DEF-01 must be fixed through CR-001 (hotfix branch). After the fix, TC-01 to TC-07 will be re-run as regression tests and recorded in `docs/qa-test-results-v1.1.0.md`.
