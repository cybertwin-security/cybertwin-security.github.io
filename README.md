# Cyber Twin Lab · Can you trust the instruments?

A self-guided course in spotting unusual instrument readings and judging AI recommendations. Learners investigate a docked ship, a moving ship, and a chemical plant using secondary-school mathematics. The course and pilot activities are designed to fit within 30 minutes.

[Open the course](https://cybertwin-security.github.io/)

## The five core site files

Upload the entire extracted package to the repository root. The five core site files and their roles are listed below.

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


## Completion, certificates, and counting

Learners complete K1, K2, K3, and K4 in order. To complete a module they move the replay, view the AI output at or after the incident, and submit both self-checks. Participation counts regardless of the selected answer. The home page and direct module links observe the same sequence. Complete the opening investigation before entering K1. Return home at any time to resume at the current step. Earlier activities close when the learner advances.

At 4 of 4, the session enters the module completion count and unlocks the final investigation. Mark a moment, select a response, explain the evidence, and choose confidence. Select **Finish course and get certificate**, enter an optional name locally, and select **Print / save as PDF**. The date is the first completion date. The pre-task and post-task are required. Written feedback and the business enquiry are optional. Written answers stay in the tab. The beta-tester survey is still to be linked.

## Activate the private counter

With empty settings the site runs in local practice mode. Practice progress is stored separately and does not enter the pilot count. Configure the counter before inviting pilot participants.

1. Create a Supabase project. In its Authentication settings enable **Allow anonymous sign-ins**. Learners can then use a session without completing a registration form.
2. Open the project's **SQL Editor**. Run the entire [schema.sql](supabase/schema.sql) once as the project owner. This creates a private progress table and a function that advances one module at a time. The function must be exposed through the default public Data API schema.
3. Open [config.js](config.js). Enter the project's HTTPS URL (without a trailing slash) and its public **publishable** key beginning with `sb_publishable_`. Keep administrative credentials private. Leave the course version at `pilot-v3` for this release.
4. Upload the extracted files and folders alongside `index.html` and commit to `main`. Under **Settings → Pages**, select **Deploy from a branch**, **main**, and **/(root)**. Open the course and look for the connected-pilot status. Test all four modules in a separate test project before collecting pilot data.
5. To see the total, run the following in the project's SQL Editor. The total is private and updates after successful completion of all four modules.

```sql
select count(*) as completed_all_four
from cyber_twin.course_progress_v3
where version = 'pilot-v3' and last_step >= 5;
```

One row represents one anonymous Supabase user for one course version. Revisits, duplicate submissions, and certificate reprints preserve the total. Returning in the same browser normally resumes the same session. Clearing browser data or switching devices can create a new identity. The count measures browser-based completions and does not verify unique people. The backend checks sequence; it relies on the course interface to report participation.

In connected mode, the next stage and certificate unlock after the server acknowledges progress. If a submission fails, keep the browser data, reconnect, and use **Retry**. A pending submission is retried on return. Completing a module transmits its ordinal and course version under the anonymous session. The server retains the highest consecutive completed stage, the session user ID, and the completion date. Certificate names, question responses, and confidence ratings stay outside the progress table. Hosting and authentication services may maintain their own operational logs.

## Supporting files

| File | Role |
| --- | --- |
| [config.js](config.js) | Public connection settings and course version. |
| [progress.js](progress.js) | Manages local practice, anonymous sessions, server acknowledgement, and retries. |
| [supabase-client.js](supabase-client.js) | Bundled Supabase browser client, version 2.119.2. |
| [supabase/schema.sql](supabase/schema.sql) | Installs the private table and the authenticated progress function. |
| [THIRD-PARTY.txt](THIRD-PARTY.txt) | Notices for the bundled client and its dependencies. |

To preview the local practice edition, extract the package and open `index.html`. The target of 30 minutes for the complete pilot still needs checking with a first-time learner.

[Supabase anonymous sign-ins](https://supabase.com/docs/guides/auth/auth-anonymous) · [API keys](https://supabase.com/docs/guides/api/api-keys)

### Upgrading from v2

Run the bundled v3 SQL before deploying. Copy your existing project URL and public publishable key into the new config.js. This release uses separate v3 progress records because the required entry and exit activities have changed. Existing v2 records are preserved. To count full six-step finishes, use the same query with last_step = 6.
