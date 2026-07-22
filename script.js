const data = {
  years: ["1st", "2nd", "3rd", "4th"],
  branches: ["IT", "CSE", "MECH", "ELECTRICAL", "CIVIL", "AIML", "AIDS", "CT", "CSD", "IOT", "VLSI"],
  sections: ["A", "B", "C"],
  subjects: {
    "2nd": {
      IT: {
        C: [
          { name: "LA", lectures: 50 },
          { name: "DsPD", lectures: 43 },
          { name: "OOPS", lectures: 44 },
          { name: "FOME", lectures: 42 },
          { name: "CAO", lectures: 42 },
          { name: "OE", lectures: 28 },
          { name: "ESPM", lectures: 29 },
          { name: "MDM", lectures: 29 }
        ]
      }
    }
  }
};

const loginPanel = document.getElementById("login-panel");
const yearPanel = document.getElementById("year-panel");
const branchPanel = document.getElementById("branch-panel");
const sectionPanel = document.getElementById("section-panel");
const subjectsPanel = document.getElementById("subjects-panel");
const subjectDetailPanel = document.getElementById("subject-detail-panel");
const loginBtn = document.getElementById("loginBtn");
const collegeIdInput = document.getElementById("collegeId");
const loginError = document.getElementById("login-error");
const yearButtons = document.getElementById("year-buttons");
const branchButtons = document.getElementById("branch-buttons");
const sectionButtons = document.getElementById("section-buttons");
const subjectList = document.getElementById("subject-list");
const changeOptions = document.getElementById("change-options");
const backToSubjects = document.getElementById("back-to-subjects");
const subjectTitle = document.getElementById("subject-title");
const subjectSubtitle = document.getElementById("subject-subtitle");
const totalLectures = document.getElementById("total-lectures");
const target95 = document.getElementById("target-95");
const target90 = document.getElementById("target-90");
const target80 = document.getElementById("target-80");
const target75 = document.getElementById("target-75");
const target60 = document.getElementById("target-60");

let selectedYear = null;
let selectedBranch = null;
let selectedSection = null;
let selectedSubject = null;

function show(panel) {
  [loginPanel, yearPanel, branchPanel, sectionPanel, subjectsPanel, subjectDetailPanel].forEach((p) => {
    p.classList.toggle("visible", p === panel);
  });
}

function buildButtons(container, items, callback) {
  container.innerHTML = "";
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.textContent = item;
    button.addEventListener("click", () => callback(item, button));
    container.appendChild(button);
  });
}

function validateCollegeId(value) {
  return /^2510\d{4,8}$/.test(value.trim());
}

loginBtn.addEventListener("click", () => {
  const id = collegeIdInput.value.trim();
  if (!validateCollegeId(id)) {
    loginError.textContent = "Invalid college ID. It should start with 2510 and contain only digits.";
    collegeIdInput.focus();
    return;
  }
  loginError.textContent = "";
  show(yearPanel);
});

buildButtons(yearButtons, data.years, (year, btn) => {
  selectedYear = year;
  highlightSelected(yearButtons, btn);
  show(branchPanel);
});

buildButtons(branchButtons, data.branches, (branch, btn) => {
  selectedBranch = branch;
  highlightSelected(branchButtons, btn);
  show(sectionPanel);
});

buildButtons(sectionButtons, data.sections, (section, btn) => {
  selectedSection = section;
  highlightSelected(sectionButtons, btn);
  buildSubjectList();
  show(subjectsPanel);
});

function highlightSelected(container, activeBtn) {
  Array.from(container.children).forEach((btn) => {
    btn.classList.toggle("active", btn === activeBtn);
  });
}

function buildSubjectList() {
  subjectList.innerHTML = "";
  selectedSubject = null;
  const subjects = getSubjectsForSelection();
  if (!subjects || subjects.length === 0) {
    subjectList.innerHTML = `<div class="subject-card"><h3>Data missing</h3><p>No subjects found yet for ${selectedYear} ${selectedBranch} ${selectedSection}. You can add them in the script later.</p></div>`;
    return;
  }
  subjects.forEach((subject) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "subject-card option-btn";
    card.innerHTML = `<h3>${subject.name}</h3><p>Total lectures: ${subject.lectures}</p>`;
    card.addEventListener("click", () => showSubjectDetail(subject));
    subjectList.appendChild(card);
  });
}

function getSubjectsForSelection() {
  const yearData = data.subjects[selectedYear];
  if (!yearData) return null;
  const branchData = yearData[selectedBranch];
  if (!branchData) return null;
  return branchData[selectedSection] || null;
}

function showSubjectDetail(subject) {
  selectedSubject = subject;
  subjectTitle.textContent = subject.name;
  subjectSubtitle.textContent = `${selectedYear} ${selectedBranch} ${selectedSection} • ${subject.lectures} lectures`;
  totalLectures.textContent = subject.lectures;
  target95.textContent = calculateTarget(subject.lectures, 0.95);
  target90.textContent = calculateTarget(subject.lectures, 0.90);
  target80.textContent = calculateTarget(subject.lectures, 0.80);
  target75.textContent = calculateTarget(subject.lectures, 0.75);
  target60.textContent = calculateTarget(subject.lectures, 0.60);
  show(subjectDetailPanel);
}

function calculateTarget(total, ratio) {
  return Math.ceil(total * ratio);
}

changeOptions.addEventListener("click", () => {
  show(yearPanel);
});

backToSubjects.addEventListener("click", () => {
  show(subjectsPanel);
});

// Start at the login step
show(loginPanel);
