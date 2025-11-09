const MODEL_PATH = "tm_model/";
let model, maxPredictions, chart;

const RISK_MAP = [
  {
    keywords: ["plastic bottle", "plastic wrapper"],
    level: "Recyclable Plastic",
    css: "recycle",
    advice: "Dispose in plastic recycling bin ♻️",
  },
  {
    keywords: ["metal can", "aluminium foil"],
    level: "Recyclable Metal",
    css: "recycle",
    advice: "Collect with metal recyclables ⚙️",
  },
  {
    keywords: ["glass bottle"],
    level: "Recyclable Glass",
    css: "recycle",
    advice: "Handle carefully — recycle separately 🧴",
  },
  {
    keywords: ["food waste", "tissue paper"],
    level: "Compostable",
    css: "ok",
    advice: "Organic waste — compost properly 🌿",
  },
  {
    keywords: ["cardboard", "paper cup"],
    level: "Paper Waste",
    css: "recycle",
    advice: "Recycle dry and clean paper/cardboard 📦",
  },
  {
    keywords: ["cigarette butt"],
    level: "Hazardous",
    css: "hazard",
    advice: "Toxic — dispose safely 🚭",
  },
  {
    keywords: ["not a waste"],
    level: "No Waste",
    css: "unknown",
    advice: "✅ Clean — no disposal needed.",
  },
];

function inferRisk(name) {
  const lower = name.toLowerCase();
  for (const r of RISK_MAP)
    for (const kw of r.keywords) if (lower.includes(kw)) return r;
  return { level: "Unknown", css: "unknown", advice: "Check manually." };
}

const el = (id) => document.getElementById(id);
const fileInput = el("fileInput");
const preview = el("preview");
const previewEmpty = el("previewEmpty");
const predictBtn = el("predictBtn");
const clearBtn = el("clearBtn");
const predList = el("predList");
const topResult = el("topResult");
const riskBox = el("riskBox");
const modelStatus = el("modelStatus");
const confRange = el("confRange");
const confVal = el("confVal");
const chartLegend = el("chartLegend");

let minConf = 0.15;
confRange.addEventListener("input", () => {
  minConf = confRange.value / 100;
  confVal.textContent = minConf.toFixed(2);
});

async function loadModel() {
  modelStatus.textContent = "Loading model...";
  model = await tmImage.load(
    MODEL_PATH + "model.json",
    MODEL_PATH + "metadata.json"
  );
  maxPredictions = model.getTotalClasses();
  modelStatus.textContent = `✅ Model loaded — ${maxPredictions} classes`;
}
loadModel();

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  preview.src = URL.createObjectURL(file);
  previewEmpty.style.display = "none";
});

clearBtn.addEventListener("click", () => {
  preview.src = "";
  previewEmpty.style.display = "block";
  predList.innerHTML = "";
  chartLegend.innerHTML = "";
  riskBox.textContent = "Risk: —";
  topResult.innerHTML =
    "<div class='label'>—</div><div class='confidence'>—</div>";
  if (chart) chart.destroy();
});

predictBtn.addEventListener("click", async () => {
  if (!model || !preview.src) return alert("Upload an image first!");
  modelStatus.textContent = "🔍 Analyzing...";

  const predictions = await model.predict(preview, false);
  predictions.sort((a, b) => b.probability - a.probability);

  // Animated results list
  predList.innerHTML = "";
  predictions.slice(0, 5).forEach((p, i) => {
    const li = document.createElement("li");
    li.style.animationDelay = `${i * 0.1}s`;
    li.innerHTML = `
      <div class="pname">${p.className}</div>
      <div class="bar"><i style="width:${p.probability * 100}%"></i></div>
      <div class="pval">${(p.probability * 100).toFixed(1)}%</div>`;
    predList.appendChild(li);
  });

  const top = predictions[0];
  topResult.innerHTML = `<div class='label animate'>${
    top.className
  }</div><div class='confidence animate'>${(top.probability * 100).toFixed(
    1
  )}%</div>`;

  const risk = inferRisk(top.className);
  riskBox.textContent = `Risk: ${risk.level} — ${risk.advice}`;
  riskBox.className = `risk-box fade-in ${risk.css}`;

  // Donut chart
  const ctx = el("resultChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: predictions.slice(0, 5).map((p) => p.className),
      datasets: [
        {
          data: predictions
            .slice(0, 5)
            .map((p) => (p.probability * 100).toFixed(1)),
          backgroundColor: [
            "#00f5a0",
            "#00d9f5",
            "#38bdf8",
            "#fbbf24",
            "#ef4444",
          ],
          borderWidth: 2,
          hoverOffset: 16,
        },
      ],
    },
    options: {
      animation: { animateScale: true, duration: 1500 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: (ctx) => `${ctx.label}: ${ctx.formattedValue}%` },
        },
      },
    },
  });

  // Custom legend
  chartLegend.innerHTML = "";
  predictions.slice(0, 5).forEach((p, i) => {
    const color = chart.data.datasets[0].backgroundColor[i];
    chartLegend.innerHTML += `<span><i style="background:${color}"></i>${p.className}</span>`;
  });

  modelStatus.textContent = "✅ Prediction complete!";
});

// background animation
(function bgAnim() {
  const c = document.getElementById("bgCanvas");
  const ctx = c.getContext("2d");
  c.width = innerWidth;
  c.height = innerHeight;
  const dots = Array.from({ length: 50 }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    r: Math.random() * 2 + 1,
    vx: Math.random() * 0.3 - 0.15,
    vy: Math.random() * 0.3 - 0.15,
  }));
  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(0,240,200,0.15)";
    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > c.width) d.vx *= -1;
      if (d.y < 0 || d.y > c.height) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, 2 * Math.PI);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
