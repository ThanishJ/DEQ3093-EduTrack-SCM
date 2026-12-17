const mockStudent = {
  name: "Aiman Hakim",
  id: "DT2026001",
  programme: "Diploma in Information Technology",
  email: "aiman.hakim@example.edu",
  gpa: "3.72",
  assessments: [
    { name: "Database Fundamentals", score: "88/100", status: "Completed" },
    { name: "Web Development", score: "92/100", status: "Completed" },
    { name: "Software Engineering", score: "85/100", status: "Completed" },
    { name: "Programming II", score: "79/100", status: "Completed" }
  ],
  portfolio: [
    { title: "Personal Portfolio Website", type: "Web Development", date: "12 Sep 2026" },
    { title: "Database Design Exercise", type: "Database Fundamentals", date: "20 Sep 2026" },
    { title: "Group Software Project", type: "Software Engineering", date: "02 Oct 2026" }
  ]
};

const loginPanel = document.querySelector("#loginPanel");
const appPanel = document.querySelector("#appPanel");

const DEMO_USER = "student01";
const DEMO_PASSWORD = "Edu@2026";

document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value.trim();
  const error = document.querySelector("#loginError");
  if (username !== DEMO_USER || password.toLowerCase() !== DEMO_PASSWORD) {
    error.hidden = false;
    return;
  }
  error.hidden = true;
  loginPanel.hidden = true;
  appPanel.hidden = false;
  renderDashboard();
});

document.querySelector("#logoutButton").addEventListener("click", () => {
  appPanel.hidden = true;
  loginPanel.hidden = false;
  document.querySelector("#loginForm").reset();
});

function renderDashboard() {
  document.querySelector("#welcomeName").textContent = `Welcome, ${mockStudent.name}`;
  document.querySelector("#studentId").textContent = mockStudent.id;
  document.querySelector("#programme").textContent = mockStudent.programme;
  document.querySelector("#email").textContent = mockStudent.email;
  document.querySelector("#gpa").textContent = mockStudent.gpa;
  document.querySelector("#assessmentCount").textContent = mockStudent.assessments.length;
  document.querySelector("#portfolioCount").textContent = mockStudent.portfolio.length;

  document.querySelector("#assessmentRows").innerHTML = mockStudent.assessments.map((item) =>
    `<tr><td>${item.name}</td><td>${item.score}</td><td class="status">${item.status}</td></tr>`
  ).join("");

  document.querySelector("#portfolioList").innerHTML = mockStudent.portfolio.map((item) =>
   `<article class="portfolio-item"><strong>${item.title}</strong><small>${item.type} · ${item.date}</small></article>`
  ).join("");
}

document.querySelector("#exportButton").addEventListener("click", () => {
  const report = `EduTrack Academic Report\nStudent: ${mockStudent.name}\nStudent ID: ${mockStudent.id}\nGPA: ${mockStudent.gpa}\n\nAssessments\n` +
    mockStudent.assessments.map((a) => `${a.name}: ${a.score} (${a.status})`).join("\n");
  const blob = new Blob([report], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "edutrack-assessment-report.txt";
  link.click();
  URL.revokeObjectURL(url);
});