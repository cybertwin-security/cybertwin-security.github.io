
"use strict";
const $=id=>document.getElementById(id);
const pages=['home','pre','k1','k2','k3','k4','post','sources','certificate'];
const state={};
let timer,route;
const button=(id,label)=>`<button id="${id}" type="button">${label}</button>`;
const go=(key,label,cls='btn')=>`<a class="${cls}" href="#${key}">${label}</a>`;
const frame=(view,inner,desc)=>`<svg role="img" aria-label="${desc}" viewBox="${view}">${inner}</svg>`;
const svgText=(x,y,t,size=13,fill='#ddede7')=>`<text x="${x}" y="${y}" fill="${fill}" font-family="system-ui" font-size="${size}">${t}</text>`;
function compass(heading){
 const rad=heading*Math.PI/180, dx=Math.sin(rad)*62,dy=-Math.cos(rad)*62;
 return frame("0 0 310 200",`<g fill="none" stroke="#507776"><circle cx="155" cy="95" r="68"/><circle cx="155" cy="95" r="48"/><path d="M70 95h170M155 15v160" stroke-dasharray="3 5"/></g>${svgText(150,15,'N')}${svgText(234,99,'E')}${svgText(150,180,'S')}${svgText(60,99,'W')}<g transform="translate(155 95) rotate(${heading})"><path fill="#a8e7cf" d="M0 -43 Q15 -24 12 24 L-12 24 Q-15 -24 0 -43"/><path d="M-5 -12h10v18H-5z" fill="#265450"/></g><circle cx="${155+dx}" cy="${95+dy}" r="4" fill="#f1bb70"/>${svgText(8,193,heading+'° reported',13)}`,'Compass showing heading '+heading+' degrees');
}
const sequence=['pre','k1','k2','k3','k4','post'];
const titles=['Before the modules','K1 · Spot an unusual reading','K2 · Interpret a possible attack','K3 · Trace the risk','K4 · Decide how to respond','After the modules'];
const briefs=['Inspect a ship’s instruments, mark a moment, and explain your first judgement.','Compare heading and turn rate on a docked ship.','Assess the AI’s explanation of a moving ship’s instrument readings.','Trace a disputed tank reading to the decisions that depend on it.','Choose a response and reconsider it when new evidence arrives.','Investigate a fresh case, explain your decision, and finish to receive your certificate.'];
function nextRoute(){return sequence[finishedSteps()]||'certificate'}
function resumeText(){
 const i=finishedSteps();
 if(i===6)return 'Open my certificate';
 return (i?'Resume step ':'Start step ')+(i+1)+' · '+titles[i];
}
function home(){
 const i=finishedSteps();
 const rows=titles.map((title,j)=>`<li><div><strong>${title}</strong><p>${briefs[j]}</p></div><small>${j<i?'Completed':j===i?'Available':'Locked'}</small></li>`).join('');
 return `<div class="hero"><div><p class="tag">Digital twin investigations</p><h1>Can you trust the instruments?</h1><p>Start with a short investigation, work through four modules, then finish with a second investigation and feedback. Allow up to 30 minutes.</p></div><figure><div id="dial">${compass(90)}</div><label for="heading">Try the compass · choose a heading</label><input id="heading" style="width:100%" type="range" min="45" max="150" value="90"><small>Heading measures the direction the front of a ship points, clockwise from north.</small></figure></div><section><h2>Your six steps</h2><p>A digital twin simulates a physical system and its instrument readings. Your place is saved when you finish each step.</p><ol class="course-outline">${rows}</ol><p><strong>${completedCount()} of 4 teaching modules complete</strong> · ${i} of 6 steps</p>${go(nextRoute(),resumeText()+' →','btn primary')} ${go('sources','Sources and digital twins')}</section><div id="syncStatus"></div>`;
}
const gh='https://github.com/veyselalevcan/';
const ship=gh+'GRAD-RL--Maritime-Digital-Twin-testbed-MaCySTe';
const factory=gh+'GRAD-RL-Autonomous-Cyber-Physical-Defense-for-ICS';
function sources(){
 const link=(url,title)=>`<a href="${url}">${title} ↗</a>`;
 return `<h1>Sources and digital twins</h1><p>The course replays small excerpts in your browser. Observations and model outputs are distinguished from authored teaching material below.</p><div class="grid"><article class="box links"><h2>Maritime twin</h2><p>K2 uses the combined-run telemetry and the decision log, joined by zero-based row number and matching run label. Rows 102–115 provide elapsed time, pump speed, flow, and classification. The archive does not specify a flow unit here.</p>${link(ship,'GRAD-RL maritime repository')}${link(ship+'/tree/a22c30360c2918d6eb55a55e6d5e34e59ce0fe1f/results','Exact recording and classifications')}${link('https://crack-mcr.github.io/MaCySTe/reference/autopilot.html','MaCySTe autopilot manual')}${link('https://doi.org/10.5281/zenodo.21130212','Maritime dataset')}</article><article class="box links"><h2>Chemical-plant twin</h2><p>K4 uses the live telemetry audit and incident record. At 00:16:43, the selected records agree on mismatch 0.543799 and severity 9.5. We show the first observation per second and the associated model proposal. The operator report is a teaching prompt.</p>${link(factory,'GRAD-RL industrial defence repository')}${link(factory+'/tree/f8560e079158a1c7256e7dcb7e6baff4fbe0c57d/results/grfics_live','Exact plant audit and incident records')}${link('https://github.com/Fortiphyd/GRFICSv3','GRFICSv3 process twin')}${link('https://doi.org/10.5281/zenodo.20433521','Plant dataset')}</article></div><section class="box"><h2>Authored cases</h2><p>The docked-ship exercise, reference traces, plant network exercise, compass, and independent tasks use illustrative values. K1’s example alert and K3’s example risk change demonstrate how to read these stages. Weather, maintenance, and watch entries supply exercise context. Model classifications in recorded examples are predictions; the experiment label describes the overall run.</p><p>Module progress is saved in this browser. In a connected pilot, anonymous module completion is also recorded. Written assessment answers stay in this tab. The certificate name is entered locally. The research survey is separate. GitHub Pages may log site visits for hosting security.</p></section>${go('home','Course home')}`;
}
function chart(c,s){
 const w=530,left=47,right=507, last=c.rows.at(-1)[0], xx=t=>left+t/last*(right-left);
 let out='';
 c.labels.forEach((label,j)=>{
 const y=50+j*104, bottom=y+48, vals=c.rows.concat(c.normal||[]).map(r=>r[j+1]);
 let lo=Math.min(...vals),hi=Math.max(...vals); if(hi===lo){lo-=1;hi+=1}
 const yy=v=>bottom-(v-lo)/(hi-lo)*48, path=rows=>rows.map((r,i)=>(i?'L':'M')+xx(r[0]).toFixed(2)+' '+yy(r[j+1]).toFixed(2)).join(' ');
 const color=j?'#efbf7e':'#9ce6ce';
 out+=svgText(left,y-15,label+'  ·  '+Number(c.rows[s.i][j+1].toFixed(3)),16,color);
 for(const v of [lo,hi])out+=`<path d="M${left} ${yy(v)} H${right}" stroke="#4a6868" stroke-dasharray="2 4"/>`+svgText(0,yy(v)+4,Number(v.toFixed(2)),11);
 if(s.compare&&c.normal)out+=`<path d="${path(c.normal)}" stroke="#cedbd5" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`;
 out+=`<path d="${path(c.rows.slice(0,s.i+1))}" stroke="${color}" stroke-width="3" fill="none"/><circle cx="${xx(c.rows[s.i][0])}" cy="${yy(c.rows[s.i][j+1])}" r="4" fill="${color}"/>`;
 });
 const x=xx(c.rows[s.i][0]);
 for(let t=0;t<=last;t+=2){
  const pos=xx(t);
  out+=`<path d="M${pos} 43V205" stroke="#9eb2ad" opacity=".25" stroke-dasharray="2 4"/><path d="M${pos} 205v5" stroke="#ddede7"/>`+svgText(pos-4,225,t,13);
 }
 out+=`<path d="M${left} 205H${right}" stroke="#ddede7"/><path d="M${x} 43V205" stroke="#b7caca" stroke-dasharray="3 4"/>`+svgText(146,247,'Time since replay started (s)',15)+svgText(left,15,'Cursor · '+c.rows[s.i][0]+' s',13);
 if(s.mark!==null)out+=`<path d="M${xx(c.rows[s.mark][0])} 43V207" stroke="#f7b56b" stroke-dasharray="7 4"/>`;
 return frame('0 0 530 255',out,'Time-aligned plots. '+c.labels.map((l,j)=>l+' '+c.rows[s.i][j+1]).join(', '));
}
function investigation(k){
 const c=cases[k],s=state[k]??={i:0,mark:null,ai:false,compare:false,answers:{},checked:{},asset:0,reason:'',decision:'',confidence:'',feedback:''};
 return `<p class="tag">Step ${sequence.indexOf(k)+1} of 6 · ${c.stage} · ${c.place} · ${c.minutes} min</p><h1>${c.title}</h1><p>${c.intro}</p>${lessons[k]?teach(k)+moduleChecklist():''}<div class="course-layout"><div class="instrument-column"><section class="scope"><h2>Instrument replay</h2><div id="plot"></div><label for="time">Shared time marker · <output id="timevalue"></output></label><input id="time" type="range" min="0" max="${c.rows.length-1}" value="${s.i}"><div class="controls">${button('back','← Step')}${button('play','Play')}${button('step','Step →')}${button('mark','Mark this moment')}</div>${c.normal?'<label><input id="ref" type="checkbox"> Compare with normal (dashed line)</label>':''}<small id="marked"></small></section><p class="mini">${c.source}</p></div><div class="work-column"><section class="box"><h2>Incident history</h2><p>${c.guide}</p><div class="board" id="board"></div>${c.assessment?'':button('reveal','Reveal AI output')}<div id="model"></div></section>${k==='k3'?network():''}<div class="mobile-review scope"><h3>Evidence for your answer</h3><div id="reviewPlot"></div><label>Review time · <output id="reviewValue"></output><input id="reviewTime" type="range" min="0" max="${c.rows.length-1}" value="${s.i}"></label>${button('reviewMark','Mark this moment')}</div>${c.assessment?form(c,s):checks(c,s)}</div></div><div id="syncStatus" aria-live="polite"></div><div class="footnav">${go('home','Course home')}${c.assessment?'':forwardControl(k)}</div>`;
}
function network(){return `<section class="box"><h2>Follow the level signal</h2><p>Select a component to inspect its dependency. Arrows show the direction of information.</p><div class="flow">${button('sensor','Level sensor')} → ${button('controller','Controller')} → ${button('display','Operator display')}</div><p class="note" id="asset"></p></section>`}
function checks(c,s){return `<section class="box"><h2>Self-check</h2>${c.checks.map((q,j)=>`<fieldset><legend>${j+1}. ${q.prompt}</legend>${q.options.map((o,i)=>`<label><input type="radio" name="q${j}" value="${i}" ${s.answers[j]===i?'checked':''}> ${o}</label>`).join('')}${button('check'+j,'Check answer')}<div aria-live="polite" id="result${j}"></div></fieldset>`).join('')}</section>`}
function form(c,s){return `<section class="box"><h2>Your judgement</h2><p>Practice edition · your entries stay in this tab. The research survey will be linked in a later edition.</p><label>Choose a response <select id="decision"><option value="">Choose…</option><option>Investigate further</option><option>Escalate for review</option><option>Challenge the current interpretation</option></select></label><p><label>Which two readings support your decision? How does the watch entry affect your reasoning?<textarea id="reason"></textarea></label></p><label>How confident are you? <select id="confidence"><option value="">Choose…</option>${['1 · Very unsure','2','3','4','5 · Very confident'].map(t=>`<option>${t}</option>`).join('')}</select></label>${route==='post'?'<p><label>Optional feedback · Which visual helped you decide? What was hard to interpret?<textarea id="feedback"></textarea></label></p>':''}
${route==='post'?'<aside class="enquiry"><h3>Digital twin training for your business</h3><p>Would you like a similar training module built around a digital twin of one of your own systems? Send an enquiry to <a href="https://www.linkedin.com/company/cybertwin-securities/" target="_blank" rel="noopener noreferrer">CyberTwin Securities on LinkedIn</a> to discuss what you would like your team to practise.</p></aside>':''}<div>${button('review',route==='post'?'Finish course and get certificate':'Complete starting task and continue to K1')}</div><div id="assessmentStatus" aria-live="polite"></div></section>`}
function stop(){clearTimeout(timer);timer=null;if($('play'))$('play').textContent='Play'}
function attach(k){
 const c=cases[k],s=state[k];
 function refresh(){
  if(!c.assessment){s.sawAI ||= s.ai && s.i>=c.aiAt;}
  const r=c.rows[s.i];$('time').value=s.i;$('plot').innerHTML=chart(c,s);$('timevalue').textContent=r[0]+' s';$('reviewPlot').innerHTML=$('plot').innerHTML;$('reviewTime').value=s.i;$('reviewValue').textContent=r[0]+' s';$('back').disabled=s.i===0;$('step').disabled=s.i===c.rows.length-1;
  $('marked').textContent=s.mark===null?'No moment marked.':'Your marker · '+c.rows[s.mark][0]+' s';
  const items=c.events.filter(e=>e.i<=s.i).map(e=>({...e,t:c.rows[e.i][0]}));
  if(s.ai&&s.i>=c.aiAt)items.push({i:c.aiAt,t:c.rows[c.aiAt][0],kind:'risk',label:c.stage.slice(0,2)+' output',detail:c.ai(c.rows[c.aiAt])});
  $('board').innerHTML=items.sort((a,b)=>a.i-b.i).map(e=>`<button data-index="${e.i}" class="${e.kind}"><b>${e.t} s · ${e.label}</b><br>${e.detail}</button>`).join('');
  $('board').querySelectorAll('button').forEach(b=>b.onclick=()=>move(+b.dataset.index));
  if(!c.assessment){
  let meter='';
  if(k==='k1'||k==='k3'||k==='k4'){
   const value=k==='k1'?(r[0]<8?0.1:0.8):k==='k3'?(r[0]<8?2:8):r[3];
   const max=k==='k1'?1:10;
   meter=`<label>${k==='k1'?'Example anomaly score':k==='k3'?'Example network risk':'Logged severity'} · ${value}/${max} <meter min="0" max="${max}" value="${value}"></meter></label>`;
  }
  $('model').innerHTML=s.ai?`<p class="note">${c.ai(r)}</p>${meter}${!s.sawAI?' <small>Keep the AI output open and move forward to see its finding.</small>':''}`:'';$('reveal').textContent=s.ai?'Hide AI output':'Reveal AI output'}
  if(!c.assessment)evaluateModule(k,s);
 }
 function move(i){stop();s.i=i;refresh()}
 $('time').oninput=e=>move(+e.target.value);$('back').onclick=()=>move(s.i-1);$('step').onclick=()=>move(s.i+1);$('mark').onclick=()=>{s.mark=s.i;refresh()};
 $('reviewTime').oninput=e=>move(+e.target.value);$('reviewMark').onclick=()=>$('mark').click();
 $('play').onclick=()=>{if(timer){stop();return}if(s.i===c.rows.length-1)s.i=0;refresh();$('play').textContent='Pause';function tick(){if(s.i===c.rows.length-1){stop();return}timer=setTimeout(()=>{s.i++;refresh();tick()},1000*(c.rows[s.i+1][0]-c.rows[s.i][0]))}tick()};
 if($('ref')){$('ref').checked=s.compare;$('ref').onchange=e=>{s.compare=e.target.checked;refresh()}}
 if($('reveal'))$('reveal').onclick=()=>{s.ai=!s.ai;refresh()};
 if(k==='k3'){const names=['sensor','controller','display'],info=['Level sensor · reports liquid level to the controller. A held value can still look plausible.','Controller · uses the reported level when deciding whether filling should continue.','Operator display · shows the value received through the controller. Seeing the same value here does not give a second independent measurement.'];function select(i){s.asset=i;$('asset').textContent=info[i];names.forEach((x,j)=>$(x).setAttribute('aria-pressed',i===j))}names.forEach((x,i)=>$(x).onclick=()=>select(i));select(s.asset)}
 if(!c.assessment)$('forward').onclick=()=>{if(Number(k.slice(1))<=completedCount())location.hash=k==='k4'?'post':'k'+(Number(k.slice(1))+1)};
 if(c.assessment){['decision','confidence','reason','feedback'].forEach(id=>{if($(id)){$(id).value=s[id];$(id).oninput=e=>s[id]=e.target.value}});$('review').onclick=()=>{if(s.mark===null||!s.decision||!s.reason.trim()||!s.confidence){
 $('assessmentStatus').textContent='Mark a moment, choose a response, explain your evidence, and select your confidence.';
 return;
 }
 $('assessmentStatus').textContent='Saving this step…';finishStep(sequence.indexOf(k)+1);
 }}
 else c.checks.forEach((q,j)=>{const result=$('result'+j);function show(){result.innerHTML=s.checked[j]?`<p class="feedback">${s.answers[j]===q.answer?'Correct. ':'Review the evidence. '}${q.why}</p>`:''}document.querySelectorAll(`[name="q${j}"]`).forEach(n=>n.onchange=()=>{s.answers[j]=+n.value;s.checked[j]=false;show();evaluateModule(k,s)});$('check'+j).onclick=()=>{if(s.answers[j]===undefined){result.textContent='Select an answer first.';return}s.checked[j]=true;show();evaluateModule(k,s)};show()});
 refresh();
}
function teach(k){
 const l=lessons[k];
 return `<section class="box lesson"><p class="tag">Learn first</p><h2>${l.heading}</h2><dl>${l.terms.map(([t,v])=>`<dt>${t}</dt><dd>${v}</dd>`).join('')}</dl><h3>Worked example</h3><p>${l.example}</p></section><h2 class="investigate">Try the investigation</h2>`;
}
function moduleChecklist(){
 return `<section class="module-checklist" aria-labelledby="checklist-heading"><h3 id="checklist-heading">To unlock the next step</h3><ul>
 <li><span class="tick" id="tickMark"></span><span><strong>Mark a moment.</strong> Choose a time on the replay and select <b>Mark this moment</b>.</span></li>
 <li><span class="tick" id="tickAI"></span><span><strong>View the AI finding.</strong> Select <b>Reveal AI output</b> and play or step forward to the incident.</span></li>
 <li><span class="tick" id="tickChecks"></span><span><strong>Complete both self-checks.</strong> Choose an answer and select <b>Check answer</b> for each question. <small id="checksDone"></small></span></li>
 </ul></section>`;
}
function forwardControl(k){
 const n=Number(k.slice(1));
 const label=n===4?'Continue to After the modules':'Continue to K'+(n+1);
 return `<span id="advance"><small aria-live="polite" id="requirementsDone"></small><button type="button" id="forward" class="btn primary" disabled>${label} →</button></span>`;
}
function requirements(k,s){
 const total=cases[k].checks.length;
 const checked=cases[k].checks.filter((_,j)=>s.checked[j]).length;
 const items=[s.mark!==null,Boolean(s.sawAI),checked===total];
 return {items,checked,total,count:items.filter(Boolean).length};
}
function evaluateModule(k,s){
 const n=Number(k.slice(1));
 if(!busy && !syncError && !courseProgress.pending && n===finishedSteps() && requirements(k,s).count===3){
  finishStep(n+1);
 }
 updateProgressUI();
}
function updateProgressUI(){
 const info=$('syncStatus');
 if(info){
  const error=syncError||(!storeAvailable?'Browser storage is unavailable. Progress may be lost when you leave.':'');
  info.textContent=error || (busy?'Saving progress…':(!trackingRequested?'Local practice · progress and certificates are saved on this device.':'Connected pilot · completed modules are recorded automatically.'));
  if(syncError){const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>void syncCourse();info.append(' ',retry)}
 }
 const advance=$('advance');
 if(advance && /^k[1-4]$/.test(route)){
  const n=Number(route.slice(1));
  const saved=n<=completedCount();
  const req=requirements(route,state[route]);
  ['tickMark','tickAI','tickChecks'].forEach((id,i)=>{
   const done=saved||req.items[i];
   $(id).textContent=done?'✓':'○';
   $(id).setAttribute('role','img');
   $(id).setAttribute('aria-label',done?'Complete':'Pending');
  });
  $('checksDone').textContent=(saved?req.total:req.checked)+' of '+req.total+' checked';
  const label=(saved?3:req.count)+' of 3 complete';
  if($('requirementsDone').textContent!==label)$('requirementsDone').textContent=label;
  $('forward').disabled=!saved;
 }
 if($('homeCount') && Number($('homeCount').dataset.count)!==finishedSteps())render();
 if($('locked') && !isLocked(route))render();
 if($('review') && !busy && sequence.indexOf(route)>=0 && finishedSteps()===sequence.indexOf(route)+1){
   location.replace('#'+nextRoute());
 }
 if($('review'))$('review').disabled=busy;
}
function isLocked(k){
 return (sequence.includes(k)||k==='certificate') && k!==nextRoute();
}
function locked(){
 return `<section id="locked" class="box"><p class="tag">Course sequence</p><h1>${finishedSteps()===6?'Course complete':'Continue from your current step'}</h1><p>${finishedSteps()} of 6 steps complete.</p>${go(nextRoute(),resumeText(),'btn primary')} ${go('home','Course home')}<div id="syncStatus"></div></section>`;
}
function certificate(){
 return `<section class="award"><p class="tag">Cyber Twin Lab</p><h1>Certificate of completion</h1><p>Awarded to</p><h2 id="recipient">Course participant</h2><p>for completing all four investigations in</p><h2>Can you trust the instruments?</h2><p>Anomaly detection · Attack classification<br>Network risk assessment · Response recommendation</p><p id="awardDate"></p></section><section class="box cert-tools"><label>Optional name for printing <input maxlength="90" id="certName" autocomplete="off"></label> ${button('printCert','Print / save as PDF')}<p>Your name stays on this device. Select “Save as PDF” in the print dialogue to download a copy.</p>${go('home','Course home')}</section>`;
}
function render(){
 stop();route=location.hash.slice(1);if(!pages.includes(route))route='home';
 const main=$('content');
 if(isLocked(route))main.innerHTML=locked(route);
 else if(route==='home'){
  main.innerHTML=home();
  const counter=document.createElement('span');counter.id='homeCount';counter.dataset.count=finishedSteps();main.append(counter);
  $('heading').oninput=e=>$('dial').innerHTML=compass(+e.target.value);
 }else if(route==='certificate'){
  main.innerHTML=certificate();
  $('awardDate').textContent='Completed '+courseProgress.date;
  $('certName').oninput=e=>$('recipient').textContent=e.target.value.trim()||'Course participant';
  $('printCert').onclick=()=>window.print();
 }else if(route==='sources')main.innerHTML=sources();
 else{main.innerHTML=investigation(route);attach(route)}
 updateProgressUI();
 document.title=(cases[route]?.title|| (route==='home'?'Can you trust the instruments?':route))+' · Cyber Twin Lab';
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
if(trackingRequested)void syncCourse();
