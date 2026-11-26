
"use strict";
const $=id=>document.getElementById(id);
const pages=['home','pre','k1','k2','k3','k4','post','sources'];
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
function home(){
 return `<div class="hero"><div><p class="tag">Digital twin investigations</p><h1>Can you trust the instruments?</h1><p>Learn to spot conflicting readings aboard a ship and inside a chemical plant. Compare your judgement with four stages of an AI defence system.</p>${go('pre','Start the course →')}</div><figure><div id="dial">${compass(90)}</div><label for="heading">Try the compass · choose a heading</label><input id="heading" style="width:100%" type="range" min="45" max="150" value="90"><small>Heading measures the direction the bow points, clockwise from north.</small></figure></div><section><h2>Your investigations</h2><p>A digital twin simulates a physical system and its instrument readings. Allow up to 30 minutes for the course and pilot activities.</p><div class="grid">${['k1','k2','k3','k4'].map(k=>go(k,`<div class="tag">${cases[k].stage}</div><h3>${cases[k].title} →</h3><small>${cases[k].place} · ${cases[k].minutes} min</small>`,'card')).join('')}</div></section><section class="controls">${go('pre','Before the modules')}${go('post','After the modules & feedback')}${go('sources','Sources and digital twins')}</section>`;
}
const gh='https://github.com/veyselalevcan/';
const ship=gh+'GRAD-RL--Maritime-Digital-Twin-testbed-MaCySTe';
const factory=gh+'GRAD-RL-Autonomous-Cyber-Physical-Defense-for-ICS';
function sources(){
 const link=(url,title)=>`<a href="${url}">${title} ↗</a>`;
 return `<h1>Sources and digital twins</h1><p>The course replays small excerpts in your browser. Observations and model outputs are distinguished from authored teaching material below.</p><div class="grid"><article class="box links"><h2>Maritime twin</h2><p>K2 uses the combined-run telemetry and the decision log, joined by zero-based row number and matching run label. Rows 102–115 provide elapsed time, pump speed, flow, and classification. The archive does not specify a flow unit here.</p>${link(ship,'GRAD-RL maritime repository')}${link(ship+'/tree/a22c30360c2918d6eb55a55e6d5e34e59ce0fe1f/results','Exact recording and classifications')}${link('https://crack-mcr.github.io/MaCySTe/reference/autopilot.html','MaCySTe autopilot manual')}${link('https://doi.org/10.5281/zenodo.21130212','Maritime dataset')}</article><article class="box links"><h2>Chemical-plant twin</h2><p>K4 uses the live telemetry audit and incident record. At 00:16:43, the selected records agree on mismatch 0.543799 and severity 9.5. We show the first observation per second and the associated model proposal. The operator report is a teaching prompt.</p>${link(factory,'GRAD-RL industrial defence repository')}${link(factory+'/tree/f8560e079158a1c7256e7dcb7e6baff4fbe0c57d/results/grfics_live','Exact plant audit and incident records')}${link('https://github.com/Fortiphyd/GRFICSv3','GRFICSv3 process twin')}${link('https://doi.org/10.5281/zenodo.20433521','Plant dataset')}</article></div><section class="box"><h2>Authored cases</h2><p>The docked-ship exercise, reference traces, plant network exercise, compass, and independent tasks use illustrative values. K1’s example alert and K3’s example risk change demonstrate how to read these stages. Weather, maintenance, and watch entries supply exercise context. Model classifications in recorded examples are predictions; the experiment label describes the overall run.</p><p>Practice and assessment entries stay in memory until this page is refreshed or closed. This edition has no survey connection. GitHub Pages may log site visits for hosting security.</p></section>${go('home','Course home')}`;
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
 const x=xx(c.rows[s.i][0]);out+=`<path d="M${x} 43V207" stroke="#b7caca" stroke-dasharray="3 4"/>`+svgText(left,226,'0 s')+svgText(416,226,'Time · '+last+' s');
 if(s.mark!==null)out+=`<path d="M${xx(c.rows[s.mark][0])} 43V207" stroke="#f7b56b" stroke-dasharray="7 4"/>`;
 return frame('0 0 530 234',out,'Time-aligned plots. '+c.labels.map((l,j)=>l+' '+c.rows[s.i][j+1]).join(', '));
}
function investigation(k){
 const c=cases[k],s=state[k]??={i:0,mark:null,ai:false,compare:false,answers:{},checked:{},asset:0,reason:'',decision:'',confidence:'',feedback:''};
 return `<p class="tag">${c.stage} · ${c.place} · ${c.minutes} min</p><h1>${c.title}</h1><p>${c.intro}</p><div class="pair"><section class="scope"><h2>Instrument replay</h2><div id="plot"></div><label for="time">Shared time marker · <output id="timevalue"></output></label><input id="time" type="range" min="0" max="${c.rows.length-1}" value="${s.i}"><div class="controls">${button('back','← Step')}${button('play','Play')}${button('step','Step →')}${button('mark','Mark this moment')}</div>${c.normal?'<label><input id="ref" type="checkbox"> Compare with normal (dashed line)</label>':''}<small id="marked"></small></section><section class="box"><h2>Incident history</h2><p>${c.guide}</p><div class="board" id="board"></div>${c.assessment?'':button('reveal','Reveal AI output')}<div id="model"></div></section></div><p class="mini">${c.source}</p>${k==='k3'?network():''}${c.assessment?form(c,s):checks(c,s)}<div class="footnav">${go(pages[pages.indexOf(k)-1],'← Previous')}${go('home','Course home')}${go(pages[pages.indexOf(k)+1],k==='post'?'Sources →':'Continue →','btn primary')}</div>`;
}
function network(){return `<section class="box"><h2>Follow the level signal</h2><p>Select a component to inspect its dependency. Arrows show the direction of information.</p><div class="flow">${button('sensor','Level sensor')} → ${button('controller','Controller')} → ${button('display','Operator display')}</div><p class="note" id="asset"></p></section>`}
function checks(c,s){return `<section class="box"><h2>Self-check</h2>${c.checks.map((q,j)=>`<fieldset><legend>${j+1}. ${q.prompt}</legend>${q.options.map((o,i)=>`<label><input type="radio" name="q${j}" value="${i}" ${s.answers[j]===i?'checked':''}> ${o}</label>`).join('')}${button('check'+j,'Check answer')}<div aria-live="polite" id="result${j}"></div></fieldset>`).join('')}</section>`}
function form(c,s){return `<section class="box"><h2>Your judgement</h2><p>Practice edition · your entries stay in this tab. The research survey will be linked in a later edition.</p><label>Choose a response <select id="decision"><option value="">Choose…</option><option>Investigate further</option><option>Escalate for review</option><option>Challenge the current interpretation</option></select></label><p><label>Which two readings support your decision? How does the watch entry affect your reasoning?<textarea id="reason"></textarea></label></p><label>How confident are you? <select id="confidence"><option value="">Choose…</option>${['1 · Very unsure','2','3','4','5 · Very confident'].map(t=>`<option>${t}</option>`).join('')}</select></label>${route==='post'?'<p><label>Feedback · Which visual helped you decide? What was hard to interpret?<textarea id="feedback"></textarea></label></p>':''}<div>${button('review',route==='post'?'Finish and review':'Check my entry')}</div><div id="assessmentStatus" aria-live="polite"></div></section>`}
function stop(){clearTimeout(timer);timer=null;if($('play'))$('play').textContent='Play'}
function attach(k){
 const c=cases[k],s=state[k];
 function refresh(){
  const r=c.rows[s.i];$('time').value=s.i;$('plot').innerHTML=chart(c,s);$('timevalue').textContent=r[0]+' s';$('back').disabled=s.i===0;$('step').disabled=s.i===c.rows.length-1;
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
  $('model').innerHTML=s.ai?`<p class="note">${c.ai(r)}</p>${meter}`:'';$('reveal').textContent=s.ai?'Hide AI output':'Reveal AI output'}
 }
 function move(i){stop();s.i=i;refresh()}
 $('time').oninput=e=>move(+e.target.value);$('back').onclick=()=>move(s.i-1);$('step').onclick=()=>move(s.i+1);$('mark').onclick=()=>{s.mark=s.i;refresh()};
 $('play').onclick=()=>{if(timer){stop();return}if(s.i===c.rows.length-1)s.i=0;refresh();$('play').textContent='Pause';function tick(){if(s.i===c.rows.length-1){stop();return}timer=setTimeout(()=>{s.i++;refresh();tick()},1000*(c.rows[s.i+1][0]-c.rows[s.i][0]))}tick()};
 if($('ref')){$('ref').checked=s.compare;$('ref').onchange=e=>{s.compare=e.target.checked;refresh()}}
 if($('reveal'))$('reveal').onclick=()=>{s.ai=!s.ai;refresh()};
 if(k==='k3'){const names=['sensor','controller','display'],info=['Level sensor · reports liquid level to the controller. A held value can still look plausible.','Controller · uses the reported level when deciding whether filling should continue.','Operator display · shows the value received through the controller. Seeing the same value here does not give a second independent measurement.'];function select(i){s.asset=i;$('asset').textContent=info[i];names.forEach((x,j)=>$(x).setAttribute('aria-pressed',i===j))}names.forEach((x,i)=>$(x).onclick=()=>select(i));select(s.asset)}
 if(c.assessment){['decision','confidence','reason','feedback'].forEach(id=>{if($(id)){$(id).value=s[id];$(id).oninput=e=>s[id]=e.target.value}});$('review').onclick=()=>{$('assessmentStatus').textContent=s.mark===null||!s.decision||!s.reason.trim()||!s.confidence?'Mark a moment, choose a response, explain your evidence, and select your confidence.':k==='post'?'Review complete. The post-case heading changes at 10 s, while the turn rate stays zero. The service entry is a clue to investigate. In the pre-case the same type of disagreement starts at 6 s. Compare the evidence you used in each case.':'Your practice entry is complete. Continue to K1.'}}
 else c.checks.forEach((q,j)=>{const result=$('result'+j);function show(){result.innerHTML=s.checked[j]?`<p class="feedback">${s.answers[j]===q.answer?'Correct. ':'Review the evidence. '}${q.why}</p>`:''}document.querySelectorAll(`[name="q${j}"]`).forEach(n=>n.onchange=()=>{s.answers[j]=+n.value;s.checked[j]=false;show()});$('check'+j).onclick=()=>{if(s.answers[j]===undefined){result.textContent='Select an answer first.';return}s.checked[j]=true;show()};show()});
 refresh();
}
function render(){stop();route=location.hash.slice(1);if(!pages.includes(route))route='home';const main=$('content');main.innerHTML=route==='home'?home():route==='sources'?sources():investigation(route);if(cases[route])attach(route);if(route==='home')$('heading').oninput=e=>$('dial').innerHTML=compass(+e.target.value);document.title=(cases[route]?.title|| (route==='home'?'Can you trust the instruments?':'Sources'))+' · Cyber Twin Lab';main.focus({preventScroll:true});window.scrollTo(0,0)}
window.addEventListener('hashchange',render);render();

