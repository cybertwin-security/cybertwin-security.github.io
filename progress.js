// Local previews use a separate storage key from the connected pilot.
const trackingRequested = Boolean(
  counterConfig.projectUrl || counterConfig.publishableKey,
);
const progressKey = [
  "cyber-twin",
  counterConfig.courseVersion,
  counterConfig.projectUrl || (trackingRequested ? "unconfigured" : "preview"),
].join(":");
let storeAvailable = true;

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(progressKey) || "{}") || {};
  } catch {
    storeAvailable = false;
    return {};
  }
}
let courseProgress = readProgress();
// The server confirms the current anonymous session before access is restored.
if (trackingRequested) courseProgress.completed = 0;

function persistProgress() {
  try {
    localStorage.setItem(progressKey, JSON.stringify(courseProgress));
  } catch {
    storeAvailable = false;
  }
}
let tracker,
  busy = false,
  syncError = "";

function finishedSteps() {
  return Math.min(6, Math.max(0, Number(courseProgress.completed) || 0));
}

function completedCount() {
  return Math.min(4, Math.max(0, finishedSteps() - 1));
}

function trackerClient() {
  if (
    !/^https:\/\/[^/]+$/.test(counterConfig.projectUrl) ||
    !counterConfig.publishableKey.startsWith("sb_publishable_")
  )
    throw Error("The course counter configuration needs attention.");
  return (tracker ||= CyberTwinSDK.createClient(
    counterConfig.projectUrl,
    counterConfig.publishableKey,
  ));
}
async function requestProgress(step) {
  const client = trackerClient();
  const { data: auth, error: authError } = await client.auth.getSession();
  if (authError) throw authError;
  if (!auth.session && step === 0)
    return {
      completed: 0,
      completion_date: null,
    };
  if (!auth.session) {
    const { error } = await client.auth.signInAnonymously();
    if (error) throw error;
  }
  const { data, error } = await client
    .rpc("course_step_v4", {
      course_version: counterConfig.courseVersion,
      step_number: step,
    })
    .single();
  if (error) throw error;
  if (
    !Number.isInteger(data.completed) ||
    data.completed < 0 ||
    data.completed > 6
  )
    throw Error("Invalid response");
  return data;
}
async function syncCourse() {
  if (busy || !trackingRequested) return;
  busy = true;
  syncError = "";
  updateProgressUI();
  const pending = courseProgress.pending;
  const previous = finishedSteps();
  try {
    const result = await requestProgress(pending || 0);
    courseProgress.completed = result.completed;
    courseProgress.date = result.completion_date;
    delete courseProgress.pending;
    persistProgress();
    if (
      pending &&
      pending <= result.completed &&
      sequence.indexOf(route) === pending - 1
    ) {
      location.hash = nextRoute();
    } else if (previous !== result.completed) {
      render();
    }
  } catch (error) {
    if (error.code === "P4001") {
      delete courseProgress.pending;
      persistProgress();
      syncError =
        "Your session is out of sequence. Select Retry to restore the last confirmed step.";
    } else {
      syncError =
        "Progress could not be confirmed. Keep this tab open, check your connection and select Retry.";
    }
  } finally {
    busy = false;
    updateProgressUI();
  }
}

function finishStep(n) {
  if (n !== finishedSteps() + 1 || busy || syncError) return;
  if (trackingRequested) {
    courseProgress.pending = n;
    persistProgress();
    void syncCourse();
  } else {
    courseProgress.completed = n;
    if (n === 6) courseProgress.date = new Date().toISOString().slice(0, 10);
    persistProgress();
    location.hash = nextRoute();
  }
}
window.addEventListener("online", () => {
  if (syncError) void syncCourse();
});
window.addEventListener("storage", (e) => {
  if (e.key !== progressKey || busy) return;
  const saved = readProgress();
  if (saved.completed <= finishedSteps() || saved.pending) return;
  if (trackingRequested) void syncCourse();
  else {
    courseProgress = saved;
    render();
  }
});
