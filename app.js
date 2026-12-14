const scenarioData = [
  { type: "SUCHO", name: "Suchý závod", detail: "5 % deště · medium/hard", chance: "78 %" },
  { type: "INT", name: "Přechodné", detail: "SC 18 % · 31 % VSC", chance: "17 %" },
  { type: "WET", name: "Mokrý závod", detail: "5 % deště · intermediate", chance: "5 %" }
];

const plans = [
  { name: "Plan A", className: "recommended", tag: "Doporučeno", pit: "Lap 28", tires: "Hard", result: "-4.8 s", stints: [["medium","S1"],["hard","S2"],["hard","S3"]] },
  { name: "Plan B", className: "", tag: "Nízké riziko", pit: "Lap 31", tires: "Medium", result: "-2.1 s", stints: [["medium","S1"],["medium","S2"],["hard","S3"]] },
  { name: "Plan C", className: "", tag: "Agresivní", pit: "Lap 24", tires: "Soft", result: "+1.2 s", stints: [["soft","S1"],["hard","S2"],["soft","S3"]] },
  { name: "Plan D", className: "", tag: "SC varianta", pit: "Dle SC", tires: "Full wet", result: "+3.7 s", stints: [["medium","S1"],["soft","S2"],["medium","S3"]] }
];

function renderScenarios() {
  document.getElementById("scenario-list").innerHTML = scenarioData.map(s => `
    <div class="scenario">
      <div class="scenario-type">${s.type}</div>
      <div><strong>${s.name}</strong><small>${s.detail}</small></div>
      <span class="chance">${s.chance}</span>
    </div>
  `).join("");
}

function renderPlans() {
  document.getElementById("plans-grid").innerHTML = plans.map(p => `
    <article class="plan-card ${p.className}">
      <div class="plan-title"><strong>${p.name}</strong><span class="badge">${p.tag}</span></div>
      <dl>
        <div><dt>PIT WINDOW</dt><dd>${p.pit}</dd></div>
        <div><dt>HLAVNÍ SMĚS</dt><dd>${p.tires}</dd></div>
        <div><dt>ODHAD VS. REF.</dt><dd>${p.result}</dd></div>
      </dl>
      <div class="timeline">${p.stints.map(s => `<div class="tire ${s[0]}">${s[1]} · ${s[0]}</div>`).join("")}</div>
    </article>
  `).join("");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function showView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === viewName));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === viewName));
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.view));
});
document.querySelectorAll("[data-view-jump]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.viewJump));
});

document.getElementById("preferences-form").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Preference jezdce byly uložené.");
});

document.getElementById("validate-data").addEventListener("click", () => {
  const message = document.getElementById("validation-message");
  message.hidden = false;
  message.textContent = "Validace proběhla v pořádku. Všechna povinná vstupní data jsou dostupná.";
});

document.getElementById("run-simulation").addEventListener("click", () => {
  const progress = document.getElementById("simulation-progress");
  const status = document.getElementById("run-status");
  const detail = document.getElementById("run-detail");
  progress.hidden = false;
  status.textContent = "Probíhá";
  status.className = "";
  detail.textContent = "Nastavuji vstupní data, preference a parametry simulace…";
  setTimeout(() => { detail.textContent = "Probíhá 10 000 Monte Carlo běhů…"; }, 900);
  setTimeout(() => {
    progress.hidden = true;
    status.textContent = "Dokončeno";
    status.className = "green-text";
    document.getElementById("simulation-state").textContent = "Dokončeno";
    document.getElementById("simulation-detail").textContent = "10 000 běhů · nová verze";
    renderChart();
    showToast("Simulace byla dokončena.");
  }, 2200);
});

document.getElementById("save-plans").addEventListener("click", () => {
  showToast("Pracovní verze strategie v3 byla uložená.");
});

document.querySelectorAll(".review-submit").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent = "Kontrola odeslána";
    button.disabled = true;
    showToast(`${button.dataset.role} odeslal/a kontrolu.`);
  });
});

function renderChart() {
  const chart = document.getElementById("simulation-chart");
  const values = [18,28,43,57,72,86,91,84,77,69,62,54,49,45,41,36,31,25,22,18,15,13];
  chart.innerHTML = values.map((value, i) =>
    `<div class="chart-bar ${i >= 5 && i <= 8 ? "hot" : ""}" style="height:${value}%"></div>`
  ).join("");
}

renderScenarios();
renderPlans();
renderChart();
