"use strict";
const $ = (id) => document.getElementById(id);
const pages = [
  "home",
  "pre",
  "k1",
  "k2",
  "k3",
  "k4",
  "post",
  "sources",
  "notes",
  "certificate",
];
const state = {};
let certificateName = "";
let timer, route;
const button = (id, label) =>
  `<button id="${id}" type="button">${label}</button>`;
const go = (key, label, cls = "btn") =>
  `<a class="${cls}" href="#${key}">${label}</a>`;
const frame = (view, inner, desc) =>
  `<svg role="img" aria-label="${desc}" viewBox="${view}">${inner}</svg>`;
const svgText = (x, y, t, size = 13, fill = "#ddede7") =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="system-ui" font-size="${size}">${t}</text>`;

function compass(heading) {
  const rad = (heading * Math.PI) / 180,
    dx = Math.sin(rad) * 62,
    dy = -Math.cos(rad) * 62;
  return frame(
    "0 0 310 200",
    `<g fill="none" stroke="#507776"><circle cx="155" cy="95" r="68"/><circle cx="155" cy="95" r="48"/><path d="M70 95h170M155 15v160" stroke-dasharray="3 5"/></g>${svgText(150, 15, "N")}${svgText(234, 99, "E")}${svgText(150, 180, "S")}${svgText(60, 99, "W")}<g transform="translate(155 95) rotate(${heading})"><path fill="#a8e7cf" d="M0 -43 Q15 -24 12 24 L-12 24 Q-15 -24 0 -43"/><path d="M-5 -12h10v18H-5z" fill="#265450"/></g><circle cx="${155 + dx}" cy="${95 + dy}" r="4" fill="#f1bb70"/>${svgText(8, 193, heading + "° reported", 13)}`,
    "Compass showing heading " + heading + " degrees",
  );
}
const sequence = ["pre", "k1", "k2", "k3", "k4", "post"];
const titles = [
  "Before the modules",
  "K1 · Spot an unusual reading",
  "K2 · Interpret a possible attack",
  "K3 · Trace the risk",
  "K4 · Decide how to respond",
  "After the modules",
];
const briefs = [
  "Inspect a ship’s instruments, mark a moment, and explain your first judgement.",
  "Compare heading and turn rate on a docked ship.",
  "Assess the AI’s explanation of a moving ship’s instrument readings.",
  "Trace a disputed tank reading to the decisions that depend on it.",
  "Choose a response and reconsider it when new evidence arrives.",
  "Investigate a fresh case, explain your decision, and finish to receive your certificate.",
];

function nextRoute() {
  return sequence[finishedSteps()] || "certificate";
}

function resumeText() {
  const i = finishedSteps();
  if (i === 6) return "Open my certificate";
  return (i ? "Resume step " : "Start step ") + (i + 1) + " · " + titles[i];
}

function home() {
  const i = finishedSteps();
  const rows = titles
    .map(
      (title, j) =>
        `<li><div><strong>${j < i ? go(sequence[j], title, "reviewLink") : title}</strong><p>${briefs[j]}</p></div><small>${j < i ? "Completed" : j === i ? "Available" : "Locked"}</small></li>`,
    )
    .join("");
  return `<div class="hero"><div><p class="tag">Digital twin investigations</p><h1>Can you trust the instruments?</h1><p>Investigate ship and plant readings, question AI recommendations and decide what to check next. Allow about 30 minutes. Take longer whenever you need.</p></div><figure><div id="dial">${compass(90)}</div><label for="heading">Try the compass · choose a heading</label><input id="heading" style="width:100%" type="range" min="45" max="150" value="90"><small>Heading measures the direction the front of a ship points, clockwise from north.</small></figure></div><section><h2>Your six steps</h2><p>A digital twin simulates a physical system and its instrument readings. Complete both independent tasks and all four modules. In each module, complete the investigation, explain your judgement and answer all five questions. You need 4/5 (80%) in each module. Retry as often as needed. Completed steps are saved and available for practice.</p><ol class="course-outline">${rows}</ol><p><strong>${completedCount()} of 4 teaching modules complete</strong> · ${i} of 6 steps</p>${go(nextRoute(), resumeText() + " →", "btn primary")} ${i === 6 ? go("notes", "Review course notes") : ""} ${go("sources", "Sources and digital twins")}</section><div id="syncStatus"></div>`;
}
const gh = "https://github.com/veyselalevcan/";
const ship = gh + "GRAD-RL--Maritime-Digital-Twin-testbed-MaCySTe";
const factory = gh + "GRAD-RL-Autonomous-Cyber-Physical-Defense-for-ICS";

function sources() {
  const link = (url, title) => `<a href="${url}">${title} ↗</a>`;
  return `<h1>Sources and digital twins</h1><p>The course replays short excerpts in your browser. Observations and model outputs are distinguished from authored teaching material below.</p><div class="grid"><article class="box links"><h2>Maritime twin</h2><p>K2 uses the combined-run telemetry and the decision log, joined by zero-based row number and matching run label. Rows 102–115 provide elapsed time, pump speed, flow, and classification. The archive does not specify a flow unit here.</p>${link(ship, "GRAD-RL maritime repository")}${link(ship + "/tree/a22c30360c2918d6eb55a55e6d5e34e59ce0fe1f/results", "Exact recording and classifications")}${link("https://crack-mcr.github.io/MaCySTe/reference/autopilot.html", "MaCySTe autopilot manual")}${link("https://doi.org/10.5281/zenodo.21130212", "Maritime dataset")}</article><article class="box links"><h2>Chemical-plant twin</h2><p>K4 uses the live telemetry audit and incident record. At 00:16:43, the selected records agree on mismatch 0.543799 and severity 9.5. We show the first observation per second and the associated model proposal. The operator report is a teaching prompt.</p>${link(factory, "GRAD-RL industrial defence repository")}${link(factory + "/tree/f8560e079158a1c7256e7dcb7e6baff4fbe0c57d/results/grfics_live", "Exact plant audit and incident records")}${link("https://github.com/Fortiphyd/GRFICSv3", "GRFICSv3 process twin")}${link("https://doi.org/10.5281/zenodo.20433521", "Plant dataset")}</article></div><section class="box"><h2>Authored cases</h2><p>The docked-ship exercise, reference traces, plant network exercise, compass, and independent tasks use illustrative values. K1’s example alert and K3’s example risk change demonstrate how to read these stages. Weather, maintenance, and watch entries supply exercise context. The K2 evidence choices describe possible checks. The second K3 signal path and K4 temperature incident are authored teaching exercises. Model classifications in recorded examples are predictions; the experiment label describes the overall run.</p><p>Module progress is saved in this browser. The connected course records anonymous step completion and the completion date. Scores are checked in your browser. Written assessment answers stay in this tab. The certificate name is entered locally. The research survey is separate. GitHub Pages may log site visits for hosting security.</p></section>${go("home", "Course home")}`;
}

function chart(c, s) {
  const w = 530,
    left = 47,
    right = 507,
    last = c.rows.at(-1)[0],
    xx = (t) => left + (t / last) * (right - left);
  let out = "";
  c.labels.forEach((label, j) => {
    const y = 50 + j * 104,
      bottom = y + 48,
      vals = c.rows.concat(c.normal || []).map((r) => r[j + 1]);
    let lo = Math.min(...vals),
      hi = Math.max(...vals);
    if (hi === lo) {
      lo -= 1;
      hi += 1;
    }
    const yy = (v) => bottom - ((v - lo) / (hi - lo)) * 48,
      path = (rows) =>
        rows
          .map(
            (r, i) =>
              (i ? "L" : "M") +
              xx(r[0]).toFixed(2) +
              " " +
              yy(r[j + 1]).toFixed(2),
          )
          .join(" ");
    const color = j ? "#efbf7e" : "#9ce6ce";
    out += svgText(
      left,
      y - 15,
      label + "  ·  " + Number(c.rows[s.i][j + 1].toFixed(3)),
      16,
      color,
    );
    for (const v of [lo, hi])
      out +=
        `<path d="M${left} ${yy(v)} H${right}" stroke="#4a6868" stroke-dasharray="2 4"/>` +
        svgText(0, yy(v) + 4, Number(v.toFixed(2)), 11);
    if (s.compare && c.normal)
      out += `<path d="${path(c.normal)}" stroke="#cedbd5" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`;
    out += `<path d="${path(c.rows.slice(0, s.i + 1))}" stroke="${color}" stroke-width="3" fill="none"/><circle cx="${xx(c.rows[s.i][0])}" cy="${yy(c.rows[s.i][j + 1])}" r="4" fill="${color}"/>`;
  });
  const x = xx(c.rows[s.i][0]);
  for (let t = 0; t <= last; t += 2) {
    const pos = xx(t);
    out +=
      `<path d="M${pos} 43V205" stroke="#9eb2ad" opacity=".25" stroke-dasharray="2 4"/><path d="M${pos} 205v5" stroke="#ddede7"/>` +
      svgText(pos - 4, 225, t, 13);
  }
  out +=
    `<path d="M${left} 205H${right}" stroke="#ddede7"/><path d="M${x} 43V205" stroke="#fff" stroke-width="1.6"/>` +
    svgText(146, 247, "Time since replay started (s)", 15) +
    svgText(left, 15, "Cursor · " + c.rows[s.i][0] + " s", 13);
  if (s.mark !== null)
    out += `<path d="M${xx(c.rows[s.mark][0])} 43V207" stroke="#ffc065" stroke-width="3" stroke-dasharray="7 4"/>${svgText(295, 15, "Saved · " + c.rows[s.mark][0] + " s", 13, "#ffc065")}`;
  return frame(
    "0 0 530 255",
    out,
    "Time-aligned plots. " +
      c.labels.map((l, j) => l + " " + c.rows[s.i][j + 1]).join(", "),
  );
}

function investigation(k) {
  const c = cases[k],
    s = (state[k] ??= {
      i: 0,
      mark: null,
      ai: false,
      compare: false,
      answers: {},
      checked: {},
      asset: 0,
      reason: "",
      decision: "",
      confidence: "",
      visited: [],
    });
  const step = sequence.indexOf(k) + 1;
  const practice = step <= finishedSteps();
  const instructions = c.assessment
    ? `<ol class="short"><li>Play both traces. Mark the first sample where heading changes while turn rate stays at zero.</li><li>Read the watch entry and choose a response.</li><li>Explain your reasoning and rate your confidence.</li></ol>`
    : teach(k) +
      `<p class="note">Explore the replay, reveal the AI finding and complete the tasks below. Check all five answers and score at least 4/5. You can retry any question.</p>`;
  return `<p class="tag">Step ${step} of 6 · ${c.stage} · ${c.place} · ${c.minutes} min</p>
 <h1>${c.title}</h1>
 ${practice ? `<div class="note">Repeat practice · Your completed step is saved. ${go(nextRoute(), resumeText(), "reviewLink")} ${finishedSteps() === 6 ? go("notes", "Course notes", "reviewLink") : ""}</div>` : ""}
 <p>${c.intro}</p>${instructions}
 <div class="course-layout"><div class="instrument-column"><section class="scope">
 <h2>Instrument replay</h2><p>${c.assessment ? "Mark the first disagreement between the two instruments." : activities[k].mark}</p>
 <div id="plot"></div><label for="time">Replay cursor · <output id="timevalue"></output></label>
 <input id="time" type="range" min="0" max="${c.rows.length - 1}" value="${s.i}">
 <div class="controls">${button("back", "← Step")}${button("play", "Play")}${button("step", "Step →")}${button("mark", "Mark this moment")}</div>
 ${c.normal ? '<label><input id="ref" type="checkbox"> Compare with normal (dashed line)</label>' : ""}
 <small id="marked" role="status"></small></section><p class="mini">${c.source}</p></div>
 <div class="work-column"><section class="box"><h2>Incident history</h2><p>${c.guide}</p><div class="board" id="board"></div>
 ${c.assessment ? "" : button("reveal", "Reveal AI output")}<div id="model"></div></section>
 ${k === "k3" ? network() : ""}
 <div class="mobile-review scope"><h3>Review the traces</h3><div id="reviewPlot"></div><label>Review time · <output id="reviewValue"></output>
 <input id="reviewTime" type="range" min="0" max="${c.rows.length - 1}" value="${s.i}"></label>${button("reviewMark", "Mark this moment")}</div>
 ${c.assessment ? form(c, s) : exercise(k) + checks(c, s)}</div></div>
 <section class="module-checklist"><h3 id="gateTitle"></h3><ul id="tasks" aria-live="polite"></ul>
 <div id="syncStatus" role="status"></div><div class="footnav">${go("home", "Course home")}
 <button class="primary" type="button" id="forward" disabled>${practice ? "Return to " + (finishedSteps() === 6 ? "certificate" : "current step") : k === "post" ? "Finish and get certificate" : "Continue to " + titles[step]} →</button></div></section>`;
}

function network() {
  return `<section class="box"><h2>Follow the level signal</h2><p>Select a component to inspect its dependency. Arrows show the direction of information.</p><div class="flow">${button("sensor", "Level sensor")} → ${button("controller", "Controller")} → ${button("display", "Operator display")}</div><p class="note" id="asset"></p></section>`;
}

// Shuffle only the display indices. The answer key and course notes use the original indices.
function optionOrder(question) {
  const order = question.options.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function checks(c, s) {
  s.optionOrders ??= c.checks.map(optionOrder);
  const questions = c.checks.map((question, j) => {
    const choices = s.optionOrders[j].map(i => {
      const checked = s.answers[j] === i ? "checked" : "";
      return `<label><input type="radio" name="q${j}" value="${i}" ${checked}> ${question.options[i]}</label>`;
    });
    return `<fieldset>
      <legend>${j + 1}. ${question.prompt}</legend>
      ${choices.join("")}
      ${button("check" + j, "Check answer")}
      <div aria-live="polite" id="result${j}"></div>
    </fieldset>`;
  });
  return `<section class="box"><h2>Check your understanding</h2>
    <p id="score" role="status"></p>${questions.join("")}</section>`;
}

function exercise(k) {
  const a = activities[k];
  const diagram =
    k === "k3"
      ? `<div class="trace"><div>Transmitter → Controller → Display</div><div>Transmitter → Controller → Historian</div><div>Local gauge → Local reading</div></div>`
      : "";
  return `<section class="box"><p class="tag">Independent judgement</p><h2>${a.heading || "Explain the discrepancy"}</h2>
 ${a.choices ? `<p>${a.context}</p>${diagram}<div class="controls">${a.choices.map(([label], i) => button("choice" + i, label)).join("")}</div><div id="evidence" role="status"></div>` : ""}
 <div id="writing"><p>Several interpretations may be defensible. Explain what the evidence supports and what remains uncertain.</p>
 <label>${a.prompt}<textarea id="reason"></textarea></label>
 <p class="mini">Required reflection · ungraded. Your words stay in this tab.</p>
 ${button("commit", "Compare my reasoning")}<div id="comparison" role="status"></div></div></section>`;
}

function form() {
  return `<section class="box"><h2>Your judgement</h2>
 <p>Several decisions may be defensible. Choose the one you would take first.</p>
 <dl class="choices"><dt>Investigate</dt><dd>Gather additional evidence.</dd><dt>Escalate</dt><dd>Ask a responsible operator to review the incident.</dd>
 <dt>Challenge</dt><dd>Explain why the current interpretation needs reconsideration.</dd></dl>
 <label>Choose a response <select id="decision"><option value="">Choose…</option><option>Investigate further</option><option>Escalate for review</option><option>Challenge the current interpretation</option></select></label>
 <label>Which readings support your decision? How does the watch entry affect it?<textarea id="reason"></textarea></label>
 <label>How confident are you? <select id="confidence"><option value="">Choose…</option>${["1 · Very unsure", "2", "3", "4", "5 · Very confident"].map((t) => `<option>${t}</option>`).join("")}</select></label>
 ${route === "post" ? '<aside class="enquiry"><h3>Digital twin training for your business</h3><p>Would you like a similar training module built around a digital twin of one of your own systems? Send an enquiry to <a href="https://www.linkedin.com/company/cybertwin-securities/" target="_blank" rel="noopener noreferrer">CyberTwin Securities on LinkedIn</a> to discuss what you would like your team to practise.</p></aside>' : ""}</section>`;
}

function stop() {
  clearTimeout(timer);
  timer = null;
  if ($("play")) $("play").textContent = "Play";
}

function attach(k) {
  const c = cases[k],
    s = state[k];

  function refresh() {
    s.readContext ||= s.i >= c.events.at(-1).i;
    if (!c.assessment) {
      s.sawAI ||= s.ai && s.i >= c.aiAt;
      s.compared ||= s.compare && s.i >= 7;
    }
    const r = c.rows[s.i];
    $("time").value = s.i;
    $("plot").innerHTML = chart(c, s);
    $("timevalue").textContent = r[0] + " s";
    $("reviewPlot").innerHTML = $("plot").innerHTML;
    $("reviewTime").value = s.i;
    $("reviewValue").textContent = r[0] + " s";
    $("back").disabled = s.i === 0;
    $("step").disabled = s.i === c.rows.length - 1;
    $("marked").textContent =
      s.mark === null
        ? "No moment marked."
        : "Saved at " +
          c.rows[s.mark][0] +
          " s (amber dashes). Move the white cursor and mark again to change it.";
    if (s.mark !== null && !c.assessment) {
      const target = activities[k].sample;
      $("marked").textContent +=
        s.mark === target
          ? " You found the first matching sample."
          : " Compare the neighbouring samples. Try stepping " +
            (s.mark > target ? "backwards." : "forwards.");
    }
    const items = c.events
      .filter((e) => e.i <= s.i)
      .map((e) => ({
        ...e,
        t: c.rows[e.i][0],
      }));
    if (s.ai && s.i >= c.aiAt)
      items.push({
        i: c.aiAt,
        t: c.rows[c.aiAt][0],
        kind: "risk",
        label: c.stage.slice(0, 2) + " output",
        detail: c.ai(c.rows[c.aiAt]),
      });
    $("board").innerHTML = items
      .sort((a, b) => a.i - b.i)
      .map(
        (e) =>
          `<button data-index="${e.i}" class="${e.kind}"><b>${e.t} s · ${e.label}</b><br>${e.detail}</button>`,
      )
      .join("");
    $("board")
      .querySelectorAll("button")
      .forEach((b) => (b.onclick = () => move(+b.dataset.index)));
    if (!c.assessment) {
      let meter = "";
      if (k === "k1" || k === "k3" || k === "k4") {
        const value =
          k === "k1"
            ? r[0] < 8
              ? 0.1
              : 0.8
            : k === "k3"
              ? r[0] < 8
                ? 2
                : 8
              : r[3];
        const max = k === "k1" ? 1 : 10;
        meter = `<label>${k === "k1" ? "Example anomaly score" : k === "k3" ? "Example network risk" : "Logged severity"} · ${value}/${max} <meter min="0" max="${max}" value="${value}"></meter></label>`;
      }
      $("model").innerHTML = s.ai
        ? `<p class="note">${c.ai(r)}</p>${meter}${!s.sawAI ? " <small>Keep the AI output open and move forward to see its finding.</small>" : ""}`
        : "";
      $("reveal").textContent = s.ai ? "Hide AI output" : "Reveal AI output";
    }
    updateProgressUI();
  }

  function move(i) {
    stop();
    s.i = i;
    refresh();
  }
  $("time").oninput = (e) => move(+e.target.value);
  $("back").onclick = () => move(s.i - 1);
  $("step").onclick = () => move(s.i + 1);
  $("mark").onclick = () => {
    stop();
    s.mark = s.i;
    refresh();
  };
  $("reviewTime").oninput = (e) => move(+e.target.value);
  $("reviewMark").onclick = () => $("mark").click();
  $("play").onclick = () => {
    if (timer) {
      stop();
      return;
    }
    if (s.i === c.rows.length - 1) s.i = 0;
    refresh();
    $("play").textContent = "Pause";

    function tick() {
      if (s.i === c.rows.length - 1) {
        stop();
        return;
      }
      timer = setTimeout(
        () => {
          s.i++;
          refresh();
          tick();
        },
        1000 * (c.rows[s.i + 1][0] - c.rows[s.i][0]),
      );
    }
    tick();
  };
  if ($("ref")) {
    $("ref").checked = s.compare;
    $("ref").onchange = (e) => {
      s.compare = e.target.checked;
      refresh();
    };
  }
  if ($("reveal"))
    $("reveal").onclick = () => {
      s.ai = !s.ai;
      refresh();
    };
  if (k === "k3") {
    const names = ["sensor", "controller", "display"];
    const info = [
      "The sensor reports level. A frozen value can look plausible.",
      "The controller uses the reading to decide whether filling should continue.",
      "The display repeats the controller value. Both depend on the same sensor.",
    ];
    $("asset").textContent = "Select a component to review its role.";
    names.forEach((id, i) => {
      if (s.visited[i]) $(id).textContent = "✓ " + $(id).textContent;
    });
    names.forEach(
      (name, i) =>
        ($(name).onclick = () => {
          s.visited[i] = true;
          names.forEach((id, j) => $(id).setAttribute("aria-pressed", i === j));
          $(name).textContent = "✓ " + $(name).textContent.replace(/^✓ /, "");
          $("asset").textContent = info[i];
          updateProgressUI();
        }),
    );
  }
  for (const id of ["decision", "confidence", "reason"]) {
    if (!$(id)) continue;
    $(id).value = s[id];
    $(id).oninput = (e) => {
      s[id] = e.target.value;
      if (id === "reason" && !c.assessment) {
        s.committed = false;
        $("comparison").textContent = "";
      }
      updateProgressUI();
    };
  }
  if (!c.assessment) {
    const a = activities[k];

    function showChoice() {
      if (!a.choices) return;
      $("writing").hidden = s.choice === undefined;
      a.choices.forEach((_, i) =>
        $("choice" + i).setAttribute("aria-pressed", s.choice === i),
      );
      if (s.choice !== undefined)
        $("evidence").innerHTML =
          `<p class="note">${a.choices[s.choice][1]}</p>${a.update ? `<p>${a.update}</p>` : ""}`;
    }
    a.choices?.forEach(
      (_, i) =>
        ($("choice" + i).onclick = () => {
          if (s.choice !== i) {
            s.committed = false;
            $("comparison").textContent = "";
          }
          s.choice = i;
          showChoice();
          updateProgressUI();
        }),
    );
    showChoice();

    function compare() {
      s.committed = Boolean(s.reason.trim());
      $("comparison").innerHTML = s.committed
        ? `<p class="feedback"><b>One defensible interpretation</b><br>${a.example}</p>`
        : "Explain your reasoning first.";
      updateProgressUI();
    }
    $("commit").onclick = compare;
    if (s.committed) compare();
    c.checks.forEach((q, j) => {
      const result = $("result" + j);

      function show() {
        const right = s.answers[j] === q.answer;
        result.innerHTML = s.checked[j]
          ? `<p class="feedback ${right ? "" : "revisit"}"><b>${right ? "Correct." : "Try again."}</b> ${q.why}</p>`
          : "";
      }
      document.querySelectorAll(`[name="q${j}"]`).forEach(
        (n) =>
          (n.onchange = () => {
            s.answers[j] = +n.value;
            s.checked[j] = false;
            show();
            updateProgressUI();
          }),
      );
      $("check" + j).onclick = () => {
        if (s.answers[j] === undefined) {
          result.textContent = "Select an answer first.";
          return;
        }
        s.checked[j] = true;
        show();
        updateProgressUI();
      };
      show();
    });
  }
  $("forward").onclick = () => {
    const step = sequence.indexOf(k) + 1;
    if (step <= finishedSteps()) {
      location.hash = nextRoute();
      return;
    }
    if (requirements(k, s).every(([done]) => done)) finishStep(step);
  };
  refresh();
}

function teach(k) {
  const l = lessons[k];
  return `<section class="box lesson"><p class="tag">Learn first</p><h2>${l.heading}</h2><dl>${l.terms.map(([t, v]) => `<dt>${t}</dt><dd>${v}</dd>`).join("")}</dl><h3>Worked example</h3><p>${l.example}</p></section><h2 class="investigate">Try the investigation</h2>`;
}

function requirements(k, s) {
  const c = cases[k];
  const items = [
    [
      s.mark !== null,
      s.mark === null
        ? c.assessment
          ? "Mark the first disagreement on the replay."
          : activities[k].mark
        : "Moment marked at " + c.rows[s.mark][0] + " s.",
    ],
    [
      s.readContext,
      "Play or move the cursor to " +
        c.rows[c.events.at(-1).i][0] +
        " s or later to see the " +
        c.events.at(-1).label.toLowerCase() +
        ".",
    ],
  ];
  if (c.assessment)
    return items.concat([
      [s.decision, "Choose a response."],
      [s.reason.trim(), "Explain your evidence."],
      [s.confidence, "Select a confidence rating."],
    ]);
  items.push([
    s.sawAI,
    "Reveal the AI output and move to " + c.rows[c.aiAt][0] + " s or later.",
  ]);
  if (k === "k3") {
    items.push([
      s.compared,
      "Switch on the reference and inspect the traces at 7 s or later.",
    ]);
    const missing = ["level sensor", "controller", "operator display"].filter(
      (_, i) => !s.visited[i],
    );
    items.push([
      !missing.length,
      missing.length
        ? "Inspect the " + missing.join(", ") + "."
        : "All three components inspected.",
    ]);
  }
  if (activities[k].choices)
    items.push([s.choice !== undefined, activities[k].task]);
  items.push([
    s.committed,
    "Write a justification and select “Compare my reasoning”.",
  ]);
  const unchecked = [],
    incorrect = [];
  c.checks.forEach((q, i) => {
    if (!s.checked[i]) unchecked.push(i + 1);
    else if (s.answers[i] !== q.answer) incorrect.push(i + 1);
  });
  const score = c.checks.length - unchecked.length - incorrect.length;
  const passed = score >= 4;
  const scoreText =
    score +
    "/5 (" +
    score * 20 +
    "%) · " +
    (5 - unchecked.length) +
    " of 5 checked";
  if ($("score")) $("score").textContent = scoreText;
  items.push([
    !unchecked.length,
    unchecked.length
      ? "Check questions " + unchecked.join(", ") + "."
      : "All five questions checked.",
  ]);
  items.push([
    passed,
    scoreText +
      (passed
        ? " · Pass mark reached."
        : " · Need 4/5." +
          (incorrect.length ? " Retry " + incorrect.join(", ") + "." : "")),
  ]);
  return items;
}

function updateProgressUI() {
  const info = $("syncStatus");
  if (info) {
    info.textContent =
      syncError ||
      (busy
        ? "Confirming progress…"
        : !storeAvailable
          ? "Browser storage unavailable. Keep this tab open."
          : trackingRequested
            ? "Connected · Step completion is recorded anonymously."
            : "Local practice · Progress is saved on this device.");
    if (syncError) {
      const retry = document.createElement("button");
      retry.textContent = "Retry";
      retry.onclick = () => syncCourse();
      info.append(" ", retry);
    }
  }
  if ($("forward")) {
    const practice = sequence.indexOf(route) < finishedSteps();
    const list = requirements(route, state[route]);
    const ready = list.every(([done]) => done);
    $("gateTitle").textContent = practice
      ? "Practice · original completion preserved"
      : ready
        ? "Ready to continue"
        : "To unlock the next step";
    const html = list
      .map(
        ([done, msg]) =>
          `<li><span class="tick">${done ? "✓" : "○"}</span>${msg}</li>`,
      )
      .join("");
    if ($("tasks").innerHTML !== html) $("tasks").innerHTML = html;
    $("forward").disabled = !practice && (!ready || busy || !!syncError);
  }
  if (
    ($("homeCount") &&
      Number($("homeCount").dataset.count) !== finishedSteps()) ||
    ($("locked") && !isLocked(route))
  )
    render();
}

function isLocked(k) {
  if (k === "certificate" || k === "notes") return finishedSteps() < 6;
  return sequence.indexOf(k) > finishedSteps();
}

function notes() {
  return `<p class="tag">Cyber Twin Lab · Course complete</p><h1>Course notes</h1>
 <p>Open a module to revisit its worked example, reasoning and answer explanations. You can repeat any investigation and keep your certificate.</p>
 <div class="controls">${go("certificate", "Back to certificate", "btn primary")}${go("home", "All six steps")}${go("sources", "Sources")}</div>
 ${Object.keys(lessons)
   .map((k) => {
     const c = cases[k],
       a = activities[k],
       l = lessons[k];
     return `<details class="box notes"><summary>${c.stage} · ${c.place}</summary>
   <h2>${l.heading}</h2><p>${c.intro}</p>
   <dl class="choices">${l.terms.map(([term, meaning]) => `<dt>${term}</dt><dd>${meaning}</dd>`).join("")}</dl>
   <h3>Worked example</h3><p>${l.example}</p><p>${c.guide}</p>
   <h3>${a.heading || "Your judgement"}</h3><p>${a.context || ""} ${a.update || ""}</p>
   <p>${a.prompt}</p><p class="note">${a.example}</p>
   <h3>Review the five questions</h3>
   <ol>${c.checks.map((q) => `<li><b>${q.prompt}</b><p>${q.options[q.answer]}</p><p>${q.why}</p></li>`).join("")}</ol>
   <p class="mini">${c.source}</p>${go(k, "Repeat this investigation")} ${go("certificate", "Back to certificate")}</details>`;
   })
   .join("")}`;
}

function locked() {
  return `<section id="locked" class="box"><p class="tag">Course sequence</p><h1>${finishedSteps() === 6 ? "Course complete" : "Continue from your current step"}</h1><p>${finishedSteps()} of 6 steps complete.</p>${go(nextRoute(), resumeText(), "btn primary")} ${go("home", "Course home")}<div id="syncStatus"></div></section>`;
}

function certificate() {
  return `<section class="award"><p class="tag">Cyber Twin Lab</p><h1>Certificate of completion</h1><p>Awarded to</p><h2 id="recipient">Course participant</h2><p>for completing all six activities and scoring at least 80% in each of the four modules in</p><h2>Can you trust the instruments?</h2><p>Anomaly detection · Attack classification<br>Network risk assessment · Response recommendation</p><p id="awardDate"></p></section><section class="box cert-tools"><label>Optional name for printing <input maxlength="90" id="certName" autocomplete="off"></label> ${button("printCert", "Print / save as PDF")}<p>Your name stays on this device. Select “Save as PDF” in the print dialogue to download a copy.</p>${go("notes", "Review course notes", "btn primary")} ${go("home", "Repeat an investigation")}</section>`;
}

function render() {
  stop();
  route = location.hash.slice(1);
  if (!pages.includes(route)) route = "home";
  const main = $("content");
  if (isLocked(route)) main.innerHTML = locked(route);
  else if (route === "home") {
    main.innerHTML = home();
    const counter = document.createElement("span");
    counter.id = "homeCount";
    counter.dataset.count = finishedSteps();
    main.append(counter);
    $("heading").oninput = (e) =>
      ($("dial").innerHTML = compass(+e.target.value));
  } else if (route === "notes") {
    main.innerHTML = notes();
  } else if (route === "certificate") {
    main.innerHTML = certificate();
    $("awardDate").textContent = "Completed " + courseProgress.date;
    $("certName").value = certificateName;
    $("certName").oninput = () => {
      certificateName = $("certName").value;
      $("recipient").textContent =
        certificateName.trim() || "Course participant";
    };
    $("certName").oninput();
    $("printCert").onclick = () => window.print();
  } else if (route === "sources") main.innerHTML = sources();
  else {
    main.innerHTML = investigation(route);
    attach(route);
  }
  updateProgressUI();
  document.title =
    (cases[route]?.title ||
      (route === "home" ? "Can you trust the instruments?" : route)) +
    " · Cyber Twin Lab";
  $("notesNav").hidden = finishedSteps() !== 6;
  main.focus({
    preventScroll: true,
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
if (trackingRequested) void syncCourse();
