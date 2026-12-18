# EduTrack QA Test Results – v1.1.0

| Field | Details |
|---|---|
| Document | docs/qa-test-results-v1.1.0.md |
| Related CIs | CI-010 (tests/test-cases.md v1.3), CI-009 (.github/workflows/ci.yml) |
| Final build tested | `develop` branch, commit `5ac07a2` (Merge PR #21, CR-002) |
| Application | EduTrack-SCM-Starter/src/index.html |
| Test date | 18/12/2026 |
| Tester | Iwana Qistyna (QA Lead) |
| Environment | Windows, Microsoft Edge (local file) |
| Previous results | docs/qa-test-results-v1.0.0.md |

## 1. Change Requests Verified in v1.1.0

| CR | Issue | Approval | Implementation PR | QA review | Regression build | Result |
|---|---|---|---|---|---|---|
| CR-001 Login rejects valid password | #9 | PM fast-track | PR #18 (hotfix → main), PR #19 (back-merge → develop) | Approved, with line comment | `750fb1b` | 7/7 PASS |
| CR-003 Dashboard performance | #8 | CCB | PR #20 | Approved, with line comment; QA added TC-08 | `c0e1f78` | 8/8 PASS |
| CR-002 PDF report export | #11 | CCB | PR #21 (includes merge-conflict resolution with CR-003) | Approved, with line comment; QA updated TC-04 | `5ac07a2` | 8/8 PASS |
| CR-004 QR attendance | #10 | CCB – Deferred to v2.0 | – | – | – | Not implemented, not tested |

## 2. Final Regression Results (develop `5ac07a2`)

| Test ID | Requirement | Related CR | v1.0.0 | v1.1.0 |
|---|---|---|---|---|
| TC-01 Valid login | FR-01, FR-02 | CR-001 | FAIL | **PASS** |
| TC-02 Wrong password rejected | FR-01 | – | PASS | **PASS** |
| TC-03 Wrong username rejected | FR-01 | – | PASS | **PASS** |
| TC-04 Export PDF | FR-06 | CR-002 | BLOCKED | **PASS** |
| TC-05 Assessments & portfolio shown | FR-04, FR-05 | CR-003 | BLOCKED | **PASS** |
| TC-06 Student profile shown | FR-03 | – | BLOCKED | **PASS** |
| TC-07 Sign out | FR-07 | – | BLOCKED | **PASS** |
| TC-08 Dashboard performance | FR-04, FR-05 (performance) | CR-003 | – (new) | **PASS** |

**Security checks:** lowercase `edu@2026` and `Edu@2026 ` (trailing space) are rejected.

## 3. TC-08 Performance Measurements
`renderDashboard()` run 1000 times in the browser console; average time per render; 3 runs.

| Build | Run 1 | Run 2 | Run 3 | Average |
|---|---|---|---|---|
| v1.0.0 baseline (`750fb1b`) | 0.0579 ms | 0.0592 ms | 0.0632 ms | ≈ 0.0601 ms |
| After CR-003 (`c0e1f78`) | 0.0755 ms | 0.0458 ms | 0.0346 ms | ≈ 0.0520 ms |
| After CR-002 (`5ac07a2`) | 0.0558 ms | 0.0492 ms | 0.0418 ms | ≈ 0.0489 ms |

The average is not slower than the baseline. The absolute difference is very small, and the first run can be slower because of browser warm-up.

## 4. Automated Tests (GitHub Actions – CI-009)

| Check | Result |
|---|---|
| HTML check (htmlhint) | PASS |
| JavaScript syntax check (`node --check`) | PASS |
| Unit tests TC-01, TC-02, TC-03 | PASS (3/3) |

TC-01 was added as an automated unit test in CR-001, so CI will now fail if the login defect returns.

## 5. Summary

| Total | Pass | Fail | Blocked |
|---|---|---|---|
| 8 | 8 | 0 | 0 |

| Defect | Status |
|---|---|
| DEF-01 (valid login rejected, found in v1.0.0) | **Fixed** by CR-001, verified |

## 6. QA Observations (non-blocking)
1. PDF export uses the browser print dialog. "Microsoft Print to PDF" produces an image-only PDF; the "Save as PDF" destination is recommended.
2. The browser adds its own header/footer (date, title, local file path) to the PDF. This can be switched off in the print settings.
3. Minor formatting left after the merge-conflict resolution in `app.js` (indentation, trailing space). No effect on behaviour.

## 7. Open Follow-up
- FR-06 in the SRS (CI-001, `docs/02-requirements.md`) still says "simulated assessment report export". It should be updated to PDF export, to keep the traceability matrix correct.

## 8. QA Recommendation
All approved change requests (CR-001, CR-002, CR-003) have been implemented and verified, with no regression. **QA recommends `develop` for release as v1.1.0**, after the FR-06 SRS update in section 7.
