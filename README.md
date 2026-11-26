# Cyber Twin Lab · Can you trust the instruments?

A self-guided course in spotting unusual instrument readings and judging AI recommendations. Learners investigate a docked ship, a moving ship, and a chemical plant using secondary-school mathematics. The course and pilot activities are designed to fit within 30 minutes.

[Open the course](https://cybertwin-security.github.io/)

## The five site files

Keep these five files together at the top level of the repository, alongside this README.

| File | What it is | What it does |
| --- | --- | --- |
| [index.html](index.html) | The page the browser opens first | Provides the page structure and persistent navigation. Loads the stylesheet, then the recorded data, case definitions, and application code in that order. |
| [style.css](style.css) | The site's stylesheet | Controls the layout, typography, instrument panels, colour-coded incident entries, and keyboard focus indicators. Adapts the layout for smaller screens. |
| [records.js](records.js) | The recorded evidence | Stores the maritime excerpt used in K2 and the plant excerpt used in K4. The maritime rows contain elapsed time, pump speed, flow, and classifier output. The plant rows contain elapsed time, pressure, detector mismatch, severity, and the logged action. |
| [cases.js](cases.js) | The teaching content | Defines the four investigations and the independent pre- and post-tasks. Connects recorded excerpts to their cases and supplies illustrative traces, contextual notes, self-check questions, answers, and feedback. Edit this file to revise a lesson or question. |
| [app.js](app.js) | The interactive course application | Builds the home page, module views, and sources page. Draws the compass and plots, synchronises the time marker, runs the replay controls, displays incident history and AI outputs, and handles self-checks and practice responses. |

## Course sequence

| Stage | Learner activity |
| --- | --- |
| [Before the modules](https://cybertwin-security.github.io/#pre) | Inspect an unfamiliar incident, mark the first suspicious moment, and explain a decision. |
| [K1 · Anomaly detection](https://cybertwin-security.github.io/#k1) | Compare heading and turn rate on a docked ship, then reveal the illustrative detector alert. |
| [K2 · Attack classification](https://cybertwin-security.github.io/#k2) | Compare recorded pump speed and flow on a moving ship, then assess the classifier's proposed explanation. |
| [K3 · Network risk assessment](https://cybertwin-security.github.io/#k3) | Trace a disputed tank-level reading through a simplified plant network and identify who relies on it. |
| [K4 · Response recommendation](https://cybertwin-security.github.io/#k4) | Inspect a recorded plant incident and distinguish the model's proposed action from the logged requirement for human approval. |
| [After the modules](https://cybertwin-security.github.io/#post) | Investigate a fresh case, justify a response, and reflect on confidence. |

## Evidence and pilot status

K2 and K4 replay excerpts from the MaCySTe maritime and GRFICSv3 chemical-plant experiments. K1 and K3 use authored examples. Each module identifies the origin of its readings and contextual notes. The sources page links to the upstream repositories and the exact recorded excerpts. [Sources and digital twins](https://cybertwin-security.github.io/#sources)

In this practice edition, answers and feedback stay in the current browser tab and clear on refresh or close. Connecting the anonymous research survey and checking completion time with a first-time learner are pending pilot steps.

## Preview and publish

To preview locally, open `index.html` in a browser with all five site files in the same folder. To publish, put the files in the root of the `cybertwin-security.github.io` repository. Under **Settings → Pages**, select **Deploy from a branch**, **main**, and **/(root)**, then save.
