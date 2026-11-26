// Local previews use a separate storage key from the connected pilot.
const trackingRequested = Boolean(counterConfig.projectUrl || counterConfig.publishableKey);
const progressKey = ['cyber-twin',counterConfig.courseVersion,counterConfig.projectUrl || (trackingRequested?'unconfigured':'preview')].join(':');
let storeAvailable = true;
function readProgress() {
  try { return JSON.parse(localStorage.getItem(progressKey) || '{}') || {}; }
  catch { storeAvailable = false; return {}; }
}
let courseProgress = readProgress();
function persistProgress() {
  try { localStorage.setItem(progressKey,JSON.stringify(courseProgress)); }
  catch { storeAvailable = false; }
}
let tracker, busy = false, syncError = '';
function finishedSteps(){return Math.min(6,Math.max(0,Number(courseProgress.completed)||0))}
function completedCount(){return Math.min(4, Math.max(0,finishedSteps()-1))}
function trackerClient() {
  if (!/^https:\/\/[^/]+$/.test(counterConfig.projectUrl) || !counterConfig.publishableKey.startsWith('sb_publishable_'))
    throw Error('The course counter configuration needs attention.');
  return tracker ||= CyberTwinSDK.createClient(counterConfig.projectUrl,counterConfig.publishableKey);
}
async function requestProgress(step){
 const client=trackerClient();
 const {data:auth,error:authError}=await client.auth.getSession();
 if(authError)throw authError;
 if(!auth.session && step===0)return {completed:0,completion_date:null};
 if(!auth.session){
   const {error}=await client.auth.signInAnonymously();
   if(error)throw error;
 }
 const {data,error}=await client.rpc('course_step_v3',{course_version:counterConfig.courseVersion,step_number:step}).single();
 if(error)throw error;
 if(!Number.isInteger(data.completed)||data.completed<0||data.completed>6)throw Error('Invalid response');
 return data;
}
async function syncCourse(){
 if(busy||!trackingRequested)return;
 busy=true;syncError='';updateProgressUI();
 try{
   const result=await requestProgress(courseProgress.pending || 0);
   courseProgress.completed=result.completed;
   courseProgress.date=result.completion_date;
   if(courseProgress.pending<=result.completed)delete courseProgress.pending;
   persistProgress();
 }catch{syncError='Progress could not be confirmed. Your work is saved in this browser. Check your connection and retry.'}
 finally{busy=false;updateProgressUI();if(!syncError && /^k[1-4]$/.test(route) && state[route] && !isLocked(route))evaluateModule(route,state[route])}
}
function finishStep(n){
 if(n!==finishedSteps()+1||busy)return;
 if(trackingRequested){
   courseProgress.pending=n;persistProgress();void syncCourse();
 }else{
   courseProgress.completed=n;
   if(n===6)courseProgress.date=new Date().toLocaleDateString('en-CA');
   persistProgress();updateProgressUI();
 }
}
window.addEventListener('online',()=>{if(courseProgress.pending)void syncCourse()});
window.addEventListener('storage',e=>{if(e.key===progressKey){courseProgress=readProgress();render()}});
