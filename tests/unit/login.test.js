// EduTrack unit tests for the login form (CI-009 / CI-010)
// Runs in GitHub Actions with: node --test tests/unit/login.test.js
// APP_DIR is set by the workflow (src or EduTrack-SCM-Starter/src).
// Covers TC-02 (wrong password rejected) and TC-03 (wrong username rejected).

const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const appDir = path.join(__dirname, "../..", process.env.APP_DIR || "src");
const html = fs.readFileSync(path.join(appDir, "index.html"), "utf8");
const appJs = fs.readFileSync(path.join(appDir, "app.js"), "utf8");

// Load the page, run app.js, type a username/password and press Sign in.
function tryLogin(username, password) {
  const dom = new JSDOM(html, { runScripts: "outside-only" });
  const { window } = dom;
  window.eval(appJs);
  const doc = window.document;
  doc.querySelector("#username").value = username;
  doc.querySelector("#password").value = password;
  doc.querySelector("#loginForm").dispatchEvent(
    new window.Event("submit", { bubbles: true, cancelable: true })
  );
  return {
    dashboardShown: !doc.querySelector("#appPanel").hidden,
    errorShown: !doc.querySelector("#loginError").hidden,
  };
}

test("TC-02: wrong password is rejected", () => {
  const result = tryLogin("student01", "Wrong@123");
  assert.strictEqual(result.dashboardShown, false);
  assert.strictEqual(result.errorShown, true);
});

test("TC-03: wrong username is rejected", () => {
  const result = tryLogin("student99", "Edu@2026");
  assert.strictEqual(result.dashboardShown, false);
  assert.strictEqual(result.errorShown, true);
});

test("TC-01: valid login opens the dashboard (CR-001)", () => {
  const result = tryLogin("student01", "edu@2026");
  assert.strictEqual(result.dashboardShown, true);
  assert.strictEqual(result.errorShown, false);
});
