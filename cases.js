// Each row holds elapsed seconds followed by the two displayed quantities.
// Illustrative cases are authored for teaching. Raw source extracts live in records.js.
const series = (fn) =>
  Array.from(
    {
      length: 17,
    },
    (_, t) => [t, ...fn(t)],
  );
const event = (i, kind, label, detail) => ({
  i,
  kind,
  label,
  detail,
});
const quiz = (prompt, options, answer, why) => ({
  prompt,
  options,
  answer,
  why,
});
const cases = {
  k1: {
    title: "What changed?",
    stage: "K1 · Anomaly detection",
    place: "Docked ship",
    minutes: 4,
    intro:
      "A ship is tied alongside the quay. A ship’s heading is the compass direction its front is pointing in. For example, a ship pointing east has a heading of 90°. Rate of turn tells you how quickly that direction changes. Watch both instruments as the replay unfolds.",
    guide:
      "Pause at the first instant the readings disagree. Mark that moment, then reveal K1 to compare your timing.",
    source: "Illustrative docked-ship replay and K1 output.",
    labels: ["Reported heading (°)", "Rate of turn (°/s)"],
    rows: series((t) => [t < 7 ? 90 : 112, 0]),
    normal: series(() => [90, 0]),
    events: [
      event(
        0,
        "obs",
        "Bridge watch",
        "Mooring lines are secured. The bow points east.",
      ),
      event(
        10,
        "context",
        "Weather note",
        "A passing gust was recorded. The turn-rate trace stays at zero throughout the gust.",
      ),
    ],
    aiAt: 8,
    ai: (r) =>
      r[0] < 8
        ? "K1 · Below the illustrative alert threshold."
        : "K1 · Unusual sensor relationship. The example score crosses 0.6 at 8 s.",
    checks: [
      quiz(
        "When does the heading first change?",
        ["At 0 s", "At 7 s", "At 10 s"],
        1,
        "At 7 s the heading jumps from 90° to 112°. The turn-rate reading stays at zero.",
      ),
      quiz(
        "What can you conclude from the alert?",
        [
          "A cyberattack is certain.",
          "The wind explains both readings.",
          "The readings disagree. Check an independent heading observation.",
        ],
        2,
        "Both a faulty sensor and false reporting could produce this disagreement. The weather note alone cannot explain the flat turn-rate trace.",
      ),
    ],
  },
  k2: {
    title: "Which explanation fits?",
    stage: "K2 · Attack classification",
    place: "Moving ship",
    minutes: 6,
    intro:
      "The ship’s reported speed is about 4.64 knots. A knot is one nautical mile per hour, so 4.64 knots is about 8.6 km/h. Watch the pump reading and the flow reading. Pump speed tells you how fast the pump turns. Flow tells you how much fluid passes the measuring point.",
    guide:
      "Mark the first sample where pump speed drops to zero. Look for a simultaneous change in flow, then compare your interpretation with K2.",
    source:
      "MaCySTe recording · 25 June 2026 · combined run, rows 102–115. The watch note is authored.",
    labels: ["Pump speed (revolutions/min)", "Flow (recorded units)"],
    rows: maritime,
    events: [
      event(
        0,
        "obs",
        "Navigation reading",
        "Recorded ship speed is 4.63924 knots at the start of the excerpt.",
      ),
      event(
        5,
        "context",
        "Watch note",
        "The engineer asks whether the pump reading and flow reading update together. Their timing has yet to be checked.",
      ),
    ],
    aiAt: 6,
    ai: (r) =>
      "K2 · " +
      (r[3] === "Normal"
        ? "Normal class."
        : "T0814 · denial of service (a service becomes unavailable)."),
    checks: [
      quiz(
        "What happens at about 2.4 s?",
        [
          "Both values double.",
          "Pump speed reads zero while flow remains near 8.5.",
          "Flow falls to zero.",
        ],
        1,
        "The two readings behave differently. Fluid inertia, measurement timing, or a reporting problem deserve investigation.",
      ),
      quiz(
        "K2 suggests denial of service around 6.5 s. How strong is the evidence?",
        [
          "The displayed traces establish the attack technique.",
          "K2 has proved the pump stopped.",
          "The class is a hypothesis. Look for independent service-status evidence.",
        ],
        2,
        "K2 classifies these observations as T0814. The archived run label describes T0831 and T0856. A run label covers a whole experiment and gives limited evidence about an individual instant.",
      ),
    ],
  },
  k3: {
    title: "Who relies on this reading?",
    stage: "K3 · Network risk assessment",
    place: "Chemical plant",
    minutes: 6,
    intro:
      "During this filling phase, level and pressure usually rise together. Inspect the two traces and switch on the reference run. Then select parts of the network to see who uses the disputed level reading.",
    guide:
      "Mark the first sample where level is below the filling reference. Decide which downstream decision depends on the level sensor.",
    source:
      "Illustrative plant scenario adapted from the GRAD-RL architecture’s fixed-level example. Network, scores, and maintenance note are authored.",
    labels: ["Tank level (%)", "Tank pressure (kPa)"],
    rows: series((t) => [44 + Math.min(t, 6), 100 + t * 2]),
    normal: series((t) => [44 + t, 100 + t * 2]),
    events: [
      event(
        0,
        "obs",
        "Filling begins",
        "The inlet is open. The reference run shows the expected trend for this operating state.",
      ),
      event(
        10,
        "context",
        "Maintenance record",
        "A level-transmitter check was scheduled. The log has no completion entry.",
      ),
    ],
    aiAt: 8,
    ai: (r) =>
      r[0] < 8
        ? "K3 · Illustrative risk 2/10."
        : "K3 · Illustrative risk 8/10. Both the controller and the operator display depend on the disputed signal.",
    checks: [
      quiz(
        "Why does the flat level trace deserve attention?",
        [
          "Every constant reading indicates an attack.",
          "It departs from the filling baseline while pressure continues to rise.",
          "A higher pressure always means a cyberattack.",
        ],
        1,
        "The relationship breaks down during this particular filling phase. A maintenance hold or false reporting could produce that pattern.",
      ),
      quiz(
        "The risk rises to 8/10. What does it express?",
        [
          "The potential consequence of trusting this signal.",
          "An 80% probability of an attack.",
          "Eight compromised devices.",
        ],
        0,
        "A controller could continue filling on the strength of a stale level reading. The risk score describes potential impact. Verify the maintenance record to assess the cause.",
      ),
    ],
  },
  k4: {
    title: "What would you do next?",
    stage: "K4 · Response recommendation",
    place: "Chemical plant",
    minutes: 8,
    intro:
      "You are reviewing a recorded pressure incident. Compare the pressure trend with the detector’s mismatch score. A larger mismatch means the detector found the readings harder to reconstruct. In this recording the alert threshold is 0.5.",
    guide:
      "Mark the first sample where the mismatch exceeds 0.5. Reveal the recommendation and compare it with the later operator report.",
    source:
      "GRFICSv3 live audit · 17 May 2026 · 00:16:35–00:16:51, first observation per recorded second. Operator report authored.",
    labels: ["Reactor pressure (psi)", "Detector mismatch score"],
    rows: plant,
    events: [
      event(
        0,
        "obs",
        "Audit begins",
        "The replay starts at 00:16:35 on the source clock.",
      ),
      event(
        8,
        "risk",
        "Risk assessment",
        "The recorded severity changes from 0 to 9.5/10. Higher severity signals greater potential consequences.",
      ),
      event(
        12,
        "context",
        "Operator report",
        "An independent pressure reading has been requested. It has yet to arrive.",
      ),
    ],
    aiAt: 8,
    ai: (r) =>
      r[0] < 8
        ? "K4 · Log records no action."
        : "K4 · At 8 s the model proposed opening a safety valve. The logged final action required human approval. K2 reported a combined control/setting-change class with 52% confidence.",
    checks: [
      quiz(
        "Which initial response is best supported?",
        [
          "Authorise the valve action solely from the score.",
          "Escalate for human review and request independent pressure evidence.",
          "Close the incident because pressure changes gradually.",
        ],
        1,
        "At 8 s the mismatch passes 0.5 and logged severity rises to 9.5. The logged decision requests human approval. The proposed physical action requires an independent assessment.",
      ),
      quiz(
        "After the operator report, what supports your decision?",
        [
          "The report confirms a cyberattack.",
          "A requested reading is sufficient confirmation.",
          "Keep the escalation open and challenge immediate action pending corroboration.",
        ],
        2,
        "The pressure trace is rising, while the model’s logged diagnosis calls the pressure low. A trend describes change over time. Its absolute significance requires operating context and corroboration.",
      ),
    ],
  },
};

function assessment(post) {
  const i = post ? 10 : 6;
  return {
    title: post ? "After the modules" : "Before the modules",
    stage: "Independent investigation",
    place: "Moving ship",
    minutes: post ? 4 : 2,
    assessment: true,
    intro:
      "The ship should hold a steady course. Heading gives its direction in degrees. Rate of turn tells you how quickly that direction changes.",
    guide: "Read the watch entry before deciding how to respond.",
    source:
      "Authored case · ungraded. Your written response stays in this tab.",
    labels: ["Reported heading (°)", "Rate of turn (°/s)"],
    rows: series((t) => [post ? (t < i ? 140 : 120) : t < i ? 60 : 80, 0]),
    events: [
      event(0, "obs", "Watch begins", "Heading control is active."),
      event(
        i + 2,
        "context",
        "Watch entry",
        post
          ? "No course change was requested. A heading-sensor service visit was logged yesterday."
          : "The bridge reports no turn order. A brief gust was recorded during the watch.",
      ),
    ],
  };
}
cases.pre = assessment(false);
cases.post = assessment(true);

// Each lesson introduces the vocabulary and demonstrates reasoning before the replay.
const lessons = {
  k1: {
    heading: "What can a twin tell us?",
    terms: [
      [
        "Sensor readings",
        "Measurements such as direction, speed, liquid level, or pressure. A timestamp tells you when each reading was taken.",
      ],
      [
        "Commands",
        "Instructions such as “turn east”. They tell you what someone asked the system to do.",
      ],
      [
        "System records",
        "A device log can show whether an instrument replied and when.",
      ],
      [
        "Contextual records",
        "Weather notes, maintenance records, and operator observations can help explain a change.",
      ],
    ],
    example:
      "A moving ship turns from 90° to 96° in three seconds. The average rate of turn is 6 ÷ 3 = 2 degrees per second. An independent instrument showing about 2°/s supports the heading reading. K1 compares patterns like these with the usual behaviour and flags unusual changes for investigation.",
  },
  k2: {
    heading: "Which kinds of attack might explain an alert?",
    terms: [
      [
        "False reporting",
        "An instrument message gives misleading information. A display might report a turn while an independent instrument shows a steady direction.",
      ],
      [
        "Unauthorised command",
        "Equipment receives an instruction from someone without permission, such as an unexpected request to change a pump setting.",
      ],
      [
        "Denial of service",
        "An attack makes a service unavailable when needed. For example, a display repeatedly requests new pump readings and receives no replies.",
      ],
      [
        "Denial of control",
        "The operator loses the ability to control equipment. Readings may still arrive even though an authorised stop command has no effect.",
      ],
    ],
    example:
      "Two screens both suggest trouble. Screen A receives a fresh pump-speed reading of zero. Screen B says that its request timed out. Only B directly shows a missing reply. A connection fault can also cause a timeout. K2 chooses a known class from the patterns it sees, so check the request log before accepting its explanation.",
  },
  k3: {
    heading: "How does one reading affect several decisions?",
    terms: [
      [
        "Component",
        "A sensor, controller, or display in a system. A controller uses readings to decide what equipment should do.",
      ],
      [
        "Connection",
        "An arrow shows where information travels. Follow each arrow to see which component depends on a reading.",
      ],
      [
        "Risk score",
        "A higher score signals greater potential consequences if the reading is compromised. An 8/10 score does not mean an 80% chance of an attack.",
      ],
    ],
    example:
      "A sensor reports 40% full. A controller receives that value and forwards it to a display. During maintenance the sensor freezes at 40% while filling continues. Both devices still agree because their information comes from one source. An independent gauge would provide a stronger check.",
  },
  k4: {
    heading: "What can an operator do with a recommendation?",
    terms: [
      [
        "Investigate",
        "Gather evidence, such as a reading from an independent instrument.",
      ],
      [
        "Escalate",
        "Ask the responsible operator to review a potentially serious event.",
      ],
      [
        "Challenge",
        "Explain why the available evidence is insufficient for the recommended action. You can escalate an incident and challenge a proposal at the same time.",
      ],
    ],
    example:
      "Imagine a high-temperature alert. The model proposes stopping a pump. The incident board then records “human approval required”. These entries show a proposal and a review requirement. Only a later execution record would show that the pump actually stopped. An operator can request a separate temperature reading before authorising a response.",
  },
};

// Each module has five scored items. Independent explanations are ungraded.
cases.k1.checks.push(
  quiz(
    "A heading changes by 12° in six seconds. What average turn rate would support that observation?",
    ["2°/s", "6°/s", "12°/s"],
    0,
    "Divide the change in heading by the elapsed time. A turn of 12° over six seconds averages 2°/s.",
  ),
  quiz(
    "Which record would establish that a change of direction was requested?",
    ["A heading trace", "A weather note", "A time-stamped turn command"],
    2,
    "A command records a request. A separate observation is needed to establish what the vessel did.",
  ),
  quiz(
    "How does the example alert relate to the first changed heading sample?",
    ["It comes one second later.", "They coincide.", "It precedes the change."],
    0,
    "The first changed heading is at 7 s. The illustrative detector flags it at 8 s. An alert time and an event time can differ.",
  ),
);
cases.k2.checks.push(
  quiz(
    "What does the recording show at 6.48 s?",
    [
      "Pump speed still reads zero.",
      "The flow reading disappears.",
      "Pump speed has recovered and the classifier now suggests denial of service.",
    ],
    2,
    "Pump speed recovers at 5.4 s. The classifier first reports T0814 at 6.48 s. The timing alone cannot establish causation.",
  ),
  quiz(
    "Which observation best distinguishes a reported zero from a missing reply?",
    [
      "A time-stamped reply containing zero",
      "A screenshot of the zero",
      "A second copy of the classification",
    ],
    0,
    "A fresh reply establishes that a message arrived for that request. The display may retain an earlier value.",
  ),
  quiz(
    "A fresh request times out. What can you infer?",
    [
      "The motor stopped.",
      "No timely reply arrived. Several causes remain possible.",
      "The timeout establishes malicious interference.",
    ],
    1,
    "A timeout can accompany a connection fault, congestion, or service disruption. Investigate the cause separately.",
  ),
);
cases.k3.checks.push(
  quiz(
    "Which is the first sample below the reference level?",
    ["6 s", "7 s", "8 s"],
    1,
    "Both levels are 50% at 6 s. At 7 s the reference reaches 51% and the reported level stays at 50%.",
  ),
  quiz(
    "A maintenance check was scheduled. Which evidence would best establish whether the level signal was held?",
    [
      "Another copy of the schedule",
      "The risk score",
      "A time-stamped maintenance record showing the hold interval",
    ],
    2,
    "A scheduled task may be delayed or cancelled. Compare the recorded hold interval with the observed discrepancy.",
  ),
  quiz(
    "Which evidence could independently corroborate a sensor reading?",
    [
      "A separately calibrated gauge with its own sensing element",
      "An archive of the same signal",
      "A second display connected to the same controller",
    ],
    0,
    "Independence depends on the measurement source. Several copies can propagate one error.",
  ),
);
cases.k4.checks.push(
  quiz(
    "Which record would most directly establish the valve’s physical position?",
    [
      "The model proposal",
      "The request for approval",
      "An independent position measurement after the proposal",
    ],
    2,
    "A time-stamped position observation can verify the physical state. Approval and recommendation records document decisions.",
  ),
  quiz(
    "Between 7 and 8 s, what changes in the recorded decision?",
    [
      "It changes from no action to a request for human approval.",
      "It confirms a completed intervention.",
      "It closes the incident.",
    ],
    0,
    "The mismatch rises from about 0.423 to 0.544. The log changes to REQUIRE_HUMAN_APPROVAL.",
  ),
  quiz(
    "Can a rising pressure still be below its expected operating range?",
    [
      "No, a rise establishes high pressure.",
      "Yes. Compare its value with the range for the current operating state.",
      "Only if the classifier is certain.",
    ],
    1,
    "The trend describes direction. An operating range supplies the reference needed to interpret the value.",
  ),
);

const activities = {
  k1: {
    sample: 7,
    mark: "Mark the first changed heading sample.",
    prompt:
      "Which readings disagree, and what would you check before attributing the discrepancy to a cyberattack?",
    example:
      "The indicated heading changes while the rate of turn stays at zero. An independent heading observation could help distinguish vessel motion from a reporting fault.",
  },
  k2: {
    sample: 2,
    task: "Choose an evidence source for the second drop.",
    mark: "Mark the first zero pump-speed reading.",
    heading: "Choose evidence for the second drop",
    context:
      "Use the same MaCySTe recording. At 12.11 s the pump reading drops again. Select a source to assess whether a fresh reply arrived. The choices describe records you could request. No packet capture accompanies this excerpt.",
    choices: [
      [
        "Flow trace",
        "Flow remains near 8.5. It gives physical context but cannot tell you whether this instrument replied.",
      ],
      [
        "Request and reply timestamps",
        "Match the request to its reply. A fresh zero and a timeout imply different communication histories.",
      ],
      [
        "Classifier history",
        "The classifier reports Normal at 12.11 s. This cannot verify message delivery.",
      ],
    ],
    prompt:
      "Give two plausible explanations. Which observation would distinguish them, and how would it affect your judgement?",
    example:
      "The pump may have slowed while fluid continued moving, or the display may have retained a stale value. I would compare reply times with an independent speed measurement. A fresh zero would weaken the stale-value explanation.",
  },
  k3: {
    sample: 7,
    task: "Choose a check in the second network.",
    mark: "Mark the first level sample below the reference.",
    heading: "Trace a second measurement",
    context:
      "Authored case · A pressure transmitter feeds a controller. The controller supplies a display and a historian, which stores past readings. A local gauge measures pressure separately. The display and historian both show 120 kPa. Trace both readings back to their source, then select a check.",
    choices: [
      [
        "Historian",
        "The historian preserves the controller’s reading. It can help establish timing.",
      ],
      [
        "Local gauge",
        "The gauge has a separate sensing element. Compare readings taken at the same time and location.",
      ],
      [
        "Controller",
        "The controller received its value from the same transmitter. Agreement along this path can conceal a common error.",
      ],
    ],
    prompt:
      "Why might two records agree even if the transmitter is faulty? Which measurement would you use to check them?",
    example:
      "The display and historian inherit one transmitter value through the controller. A time-aligned reading from the local gauge gives an independent check.",
  },
  k4: {
    sample: 8,
    task: "Choose a response to the temperature warning.",
    mark: "Mark the first mismatch above 0.5.",
    heading: "A second incident: a temperature warning",
    context:
      "Authored case · Two displays fed by one probe show 88°C. The usual range for this phase is 68–74°C. An automated recommendation requests an interruption to production. Choose a provisional response to reveal the operator’s follow-up.",
    choices: [
      [
        "Investigate further",
        "You requested another measurement. Consider who needs to know while it is being checked.",
      ],
      [
        "Escalate for review",
        "The operator can review the discrepancy while an independent check is obtained.",
      ],
      [
        "Challenge the recommendation",
        "Explain why the evidence is insufficient and how you would keep the potential incident under review.",
      ],
    ],
    update:
      "Operator update · A separate calibrated probe at the same location indicated 72°C at the same time. The first probe was serviced yesterday.",
    prompt:
      "Compare two explanations. How does the second reading affect your initial decision? What would you ask the responsible operator to verify?",
    example:
      "A genuine temperature excursion or a probe fault could explain the first reading. The independent 72°C reading makes a fault more plausible. I would keep the discrepancy under review and request verification of the maintenance record and both measurements before endorsing the proposal.",
  },
};
