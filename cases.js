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
        : "K1 · AI alert raised at 8 s. The anomaly score exceeded the illustrative threshold of 0.6.",
    checks: [
      quiz(
        "In the instrument replay, when does the reported heading first change?",
        ["At 6 s", "At 7 s", "At 8 s"],
        1,
        "At 6 s the heading is still 90°. At 7 s it reads 112°, while the reported turn rate remains zero.",
      ),
      quiz(
        "Select “Reveal AI output” and play to the end. Which conclusion do the two traces and the K1 alert support?",
        ["The ship turned east.", "The gust caused a turn.", "The readings conflict."],
        2,
        "The heading changes while the turn rate stays at zero. The weather note records a gust, but the cause of the discrepancy remains uncertain.",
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
        "According to the instrument replay, what happens at about 2.4 s?",
        ["Both readings fall to zero.", "Only pump speed reaches zero.", "Flow stops while speed holds steady."],
        1,
        "At 2.38 s the reported speed is zero and flow remains near 8.5. Measurement timing, fluid inertia, and reporting faults are possible explanations.",
      ),
      quiz(
        "Reveal the AI output and read the K2 entry in the incident history at 6.48 s. Which check would best test the proposed denial-of-service explanation?",
        ["Compare the two pump-speed drops.", "Review the ship’s navigation speed.", "Check for timely replies."],
        2,
        "A request log can show whether a service replied. Pump speed and ship speed alone cannot establish service availability.",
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
        "Play the instrument replay to the end. How do level and pressure change after 6 s?",
        ["Both traces level off together.", "Level stalls as pressure keeps rising.", "Pressure falls as level rises."],
        1,
        "Level stays at 50% while pressure continues to rise. A maintenance hold or a reporting fault could produce this pattern.",
      ),
      quiz(
        "Reveal the AI output and advance to 8 s. According to the risk score definition in “Learn first”, what does the K3 score of 8/10 describe?",
        ["The impact of trusting the signal", "The likelihood of an attack", "The number of affected devices"],
        0,
        "The controller may continue filling on the basis of a stale reading. The risk score describes potential consequences.",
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
        "Advance to 8 s and reveal the AI output. Given the severity and approval requirement in the incident history, which response is best supported?",
        ["Approve the action immediately.", "Escalate and verify the pressure.", "Close the alert and monitor the trend."],
        1,
        "The mismatch exceeds 0.5 and severity rises to 9.5/10. Human approval is required. An independent pressure reading would help assess the proposal.",
      ),
      quiz(
        "Read the operator report at 12 s in the incident history. What is the status of the independent pressure reading?",
        ["The operator confirmed the reading.", "The operator cancelled the request.", "The reading is still pending."],
        2,
        "The operator requested a reading and is awaiting the result. Keep the escalation open pending corroboration.",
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
    "Using the method in the worked example, what is the average turn rate for a 12° change in six seconds?",
    ["2°/s", "6°/s", "12°/s"],
    0,
    "Divide 12° by six seconds. The average turn rate is 2°/s.",
  ),
  quiz(
    "Which type of record from “Learn first” would establish that someone requested a turn?",
    ["A recorded change in heading", "A time-stamped bridge weather entry", "A logged turn command"],
    2,
    "A command records a request. The heading trace records reported motion. A weather entry supplies context.",
  ),
  quiz(
    "Select “Reveal AI output” and play to the end. Compare the alert time in the incident history with the first heading change on the graph. When did K1 raise the alert?",
    ["One second later", "At the same time", "One second earlier"],
    0,
    "The first changed heading appears at 7 s. The incident history records the K1 alert at 8 s, one second later.",
  ),
);
cases.k2.checks.push(
  quiz(
    "Move the replay cursor to 6.48 s and select “Reveal AI output”. Which pump reading and classification appear together?",
    ["Zero speed, normal class", "Zero speed, denial of service", "Restored speed, denial of service"],
    2,
    "Pump speed recovers at 5.4 s. K2 first reports T0814 at 6.48 s. The timing alone cannot establish causation.",
  ),
  quiz(
    "In the worked example, which record distinguishes a newly reported zero from a missing reply?",
    ["A time-stamped reply reporting zero", "A screenshot of the zero reading", "A stored copy of the pump reading"],
    0,
    "A fresh reply matched to the request establishes that a message arrived. A display may retain an earlier value.",
  ),
  quiz(
    "Suppose a request for the latest reading times out. What does the timeout establish?",
    ["The pump has stopped.", "No reply arrived in time.", "The service was deliberately disabled."],
    1,
    "A connection fault, congestion, or a service disruption could all delay a reply. The timeout alone cannot establish the cause.",
  ),
);
cases.k3.checks.push(
  quiz(
    "Tick “Compare with normal” and step through the replay. When does the measured level first fall below the dashed reference?",
    ["At 6 s", "At 7 s", "At 8 s"],
    1,
    "Both levels are 50% at 6 s. At 7 s the reference reaches 51% and the reported level stays at 50%.",
  ),
  quiz(
    "Read the maintenance record at 10 s in the incident history. Which additional record would establish whether the signal was held during filling?",
    ["A copy of the planned work order", "The risk score during filling", "A log of actual hold times"],
    2,
    "The entry confirms that work was scheduled. Compare the actual hold interval with the time of the discrepancy.",
  ),
  quiz(
    "Inspect the second network under “Trace a second measurement”. Which source could independently check the pressure transmitter?",
    ["The separate local gauge", "The controller’s value", "The historian’s stored reading"],
    0,
    "The historian and controller share the same transmitter. The local gauge has its own sensing element.",
  ),
);
cases.k4.checks.push(
  quiz(
    "Which record would most directly establish the valve’s physical position after the recommendation?",
    ["A record of operator approval", "The model’s proposed response", "An independent position reading"],
    2,
    "A time-stamped position measurement can verify the physical state. A proposal or approval alone cannot establish execution.",
  ),
  quiz(
    "With AI output visible, step from 7 s to 8 s. What does the decision log report at 8 s?",
    ["Human approval is required.", "The intervention is complete.", "The incident is closed."],
    0,
    "At 7 s the log records no action. At 8 s it requests human approval. The proposed action still requires review.",
  ),
  quiz(
    "The pressure graph shows a rising trend. What else do you need to decide whether the pressure is unusually low?",
    ["The direction of the trend", "The expected pressure range", "The time since the alert was raised"],
    1,
    "A reading can rise while remaining below its expected range. Compare it with the range for the current operating state.",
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
