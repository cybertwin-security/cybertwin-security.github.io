# Cyber Twin Lab · course-v4

[Open the course](https://cybertwin-security.github.io/)

Six browser activities explore how to evaluate measurements, classifications and response recommendations. Allow about 30 minutes. There is no time limit.

1. Before the modules · introductory judgement, written reason and confidence.
2. K1 · compare a docked ship’s heading and turn rate.
3. K2 · interpret a recorded maritime discrepancy and decide what could corroborate it.
4. K3 · compare the reference trace, inspect each component, then trace a second measurement.
5. K4 · review a recorded recommendation and reconsider a separate temperature incident.
6. After the modules · justify an independent judgement and record confidence.

## Assessment and review

Complete all activities. Each of K1–K4 requires five checked answers and at least four correct in that module. Retry individual questions as often as needed. Changing a choice requires checking it again. The checklist shows outstanding work. A saved marker receives guidance. Written responses are compulsory and ungraded. Compare your reasoning with one possible interpretation. Use Continue to save each step.

After step six, open Course notes from the header, course home or certificate. Each expandable lesson includes teaching material, a worked example and assessment explanations. Completed steps are available for practice from home. Repeating a step preserves credit and the award date. Return in the same browser profile on the same site to recover progress. A private window, cleared site data, or a different device may start a new session. Print the certificate or save it as a PDF for a personal copy.

## Deployment

Run the separate cyber-twin-v4.sql once as project owner in the existing Supabase project's SQL Editor before publishing. Anonymous sign-ins and the Data API for public functions must be enabled. Use the existing public project URL and publishable key in config.js. Never add a secret or service-role key. Deploy the contents of this directory to the GitHub Pages publishing root. No build is required. Keep the SQL outside the public site.

The new public.course_step_v4 function uses a dedicated cyber_twin_v4.progress table. The pilot records and pilot function are independent. Step zero reads progress. Steps 1–6 advance in sequence. The database validates the authenticated session and step order. Repeated requests are idempotent. A failed save offers Retry. Step five marks all four modules passed and step six marks full course completion. Run the final SELECT in the supplied SQL to see both counts. Counts include testing in the connected project and represent anonymous browser sessions. They do not establish unique identities.

The browser checks assessment criteria. Scores, answer choices, written work and certificate names are not sent to the progress function. In-progress responses last for the current page session. The service receives course version and step number with the anonymous session. The table stores user ID, latest step, and final UTC date. The certificate is a course completion record. It does not provide independent identity or server-side grade verification. The separate beta survey evaluated the earlier release.

## Maintenance

- index.html loads the scripts and stylesheet. Increment version query strings after changing cached assets.
- cases.js holds the lessons, traces, assessment items, and supplementary activities.
- records.js contains the original 14 maritime and 17 plant observations. See Sources and digital twins for the pinned repository links.
- app.js handles navigation, replay, questions, feedback, completion criteria, notes and printing.
- progress.js manages saved steps, synchronisation and retries. config.js selects the connected project and version.
- style.css includes mobile and print layouts. supabase-client.js is the bundled SDK. See THIRD-PARTY.txt.

K1 and K3 use authored teaching material. K2 revisits a second drop in the existing recording. The request/reply options are hypothetical checks. The independent K3 network and the second K4 incident are explicitly authored. The recorded K4 example distinguishes the recommendation from approval and execution. No packet capture or firewall log has been added.

For local practice, use a separate copy with both connection fields empty and serve it on localhost. Keep the connected settings in the published version. An offline preview uses separate storage.
