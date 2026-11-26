// Each row holds elapsed seconds followed by the two displayed quantities.
// Illustrative cases are authored for teaching. Raw source extracts live in records.js.
const series = fn => Array.from({length:17},(_,t)=>[t,...fn(t)]);
const event = (i,kind,label,detail) => ({i,kind,label,detail});
const quiz = (prompt,options,answer,why) => ({prompt,options,answer,why});
const cases = {
k1:{
 title:'What changed?',stage:'K1 · Anomaly detection',place:'Docked ship',minutes:4,
 intro:'A ship is tied alongside the quay. Heading is the direction its bow points. Rate of turn tells you how quickly that direction changes. Watch both instruments as the replay unfolds.',
 guide:'Pause at the first instant the readings disagree. Mark that moment, then reveal K1 to compare your timing.',
 source:'Illustrative docked-ship replay and K1 output.',labels:['Reported heading (°)','Rate of turn (°/s)'], rows:series(t=>[t<7?90:112,0]), normal:series(()=>[90,0]),
 events:[event(0,'obs','Bridge watch','Mooring lines are secured. The bow points east.'),event(10,'context','Weather note','A passing gust was recorded. The turn-rate trace stays at zero throughout the gust.')],
 aiAt:8,ai:r=>r[0]<8?'K1 · Below the illustrative alert threshold.':'K1 · Unusual sensor relationship. The example score crosses 0.6 at 8 s.',
 checks:[quiz('When does the heading first change?',['At 0 s','At 7 s','At 10 s'],1,'At 7 s the heading jumps from 90° to 112°. The turn-rate reading stays at zero.'),quiz('What can you conclude from the alert?',['A cyberattack is certain.','The wind explains both readings.','The readings disagree. Check an independent heading observation.'],2,'Both a faulty sensor and false reporting could produce this disagreement. The weather note alone cannot explain the flat turn-rate trace.')]},
k2:{
 title:'Which explanation fits?',stage:'K2 · Attack classification',place:'Moving ship',minutes:4,
 intro:'The ship reports about 4.64 knots. Watch the pump reading and the flow reading. Pump speed tells you how fast the pump turns. Flow tells you how much fluid passes the measuring point.',
 guide:'Mark a change in pump speed. Look for a simultaneous change in flow, then compare your interpretation with K2.',
 source:'MaCySTe recording · 25 June 2026 · combined run, rows 102–115. The watch note is authored.',labels:['Pump speed (revolutions/min)','Flow (recorded units)'],rows:maritime,
 events:[event(0,'obs','Navigation reading','Recorded ship speed is 4.63924 knots at the start of the excerpt.'),event(5,'context','Watch note','The engineer asks whether the pump reading and flow reading update together. Their timing has yet to be checked.')],
 aiAt:6,ai:r=>'K2 · '+(r[3]==='Normal'?'Normal class.':'T0814 · denial of service (a service becomes unavailable).'),
 checks:[quiz('What happens at about 2.4 s?',['Both values double.','Pump speed reads zero while flow remains near 8.5.','Flow falls to zero.'],1,'The two readings behave differently. Fluid inertia, measurement timing, or a reporting problem deserve investigation.'),quiz('K2 suggests denial of service around 6.5 s. How strong is the evidence?',['The displayed traces establish the attack technique.','K2 has proved the pump stopped.','The class is a hypothesis. Look for independent service-status evidence.'],2,'K2 classifies these observations as T0814. The archived run label describes T0831 and T0856. A run label covers a whole experiment and gives limited evidence about an individual instant.')]},
k3:{
 title:'Who relies on this reading?',stage:'K3 · Network risk assessment',place:'Chemical plant',minutes:4,
 intro:'During this filling phase, level and pressure usually rise together. Inspect the two traces and switch on the reference run. Then select parts of the network to see who uses the disputed level reading.',
 guide:'Look for a change in the relationship between the traces. Decide which downstream decision depends on the level sensor.',
 source:'Illustrative plant scenario adapted from the GRAD-RL architecture’s fixed-level example. Network, scores, and maintenance note are authored.',labels:['Tank level (%)','Tank pressure (kPa)'],rows:series(t=>[44+Math.min(t,6),100+t*2]),normal:series(t=>[44+t,100+t*2]),
 events:[event(0,'obs','Filling begins','The inlet is open. The reference run shows the expected trend for this operating state.'),event(10,'context','Maintenance record','A level-transmitter check was scheduled. The log has no completion entry.')],
 aiAt:8,ai:r=>r[0]<8?'K3 · Illustrative risk 2/10.':'K3 · Illustrative risk 8/10. Both the controller and the operator display depend on the disputed signal.',
 checks:[quiz('Why does the flat level trace deserve attention?',['Every constant reading indicates an attack.','It departs from the filling baseline while pressure continues to rise.','A higher pressure always means a cyberattack.'],1,'The relationship breaks down during this particular filling phase. A maintenance hold or false reporting could produce that pattern.'),quiz('The risk rises to 8/10. What does it express?',['The potential consequence of trusting this signal.','An 80% probability of an attack.','Eight compromised devices.'],0,'A controller could continue filling on the strength of a stale level reading. The risk score describes potential impact. Verify the maintenance record to assess the cause.')]},
k4:{
 title:'What would you do next?',stage:'K4 · Response recommendation',place:'Chemical plant',minutes:5,
 intro:'You are reviewing a recorded pressure incident. Compare the pressure trend with the detector’s mismatch score. A larger score means the model found the readings harder to reconstruct from its learned patterns.',
 guide:'Choose an initial response using the evidence up to 8 s. Reveal the AI recommendation, then advance to the later operator report and reconsider.',
 source:'GRFICSv3 live audit · 17 May 2026 · 00:16:35–00:16:51, first observation per recorded second. Operator report authored.',labels:['Reactor pressure (psi)','Detector mismatch score'],rows:plant,
 events:[event(0,'obs','Audit begins','The replay starts at 00:16:35 on the source clock.'),event(8,'risk','Risk assessment','The recorded severity changes from 0 to 9.5/10. Higher severity signals greater potential consequences.'),event(12,'context','Operator report','An independent pressure reading has been requested. It has yet to arrive.')],
 aiAt:8,ai:r=>r[0]<8?'K4 · Log records no action.':'K4 · At 8 s the model proposed opening a safety valve. The logged final action required human approval. K2 reported a combined control/setting-change class with 52% confidence.',
 checks:[quiz('Which initial response is best supported?',['Authorise the valve action solely from the score.','Escalate for human review and request independent pressure evidence.','Close the incident because pressure changes gradually.'],1,'At 8 s the mismatch passes 0.5 and logged severity rises to 9.5. The logged decision requests human approval. The proposed physical action requires an independent assessment.'),quiz('After the operator report, what supports your decision?',['The report confirms a cyberattack.','A requested reading is sufficient confirmation.','Keep the escalation open and challenge immediate action pending corroboration.'],2,'The pressure trace is rising, while the model’s logged diagnosis calls the pressure low. A trend describes change over time. Its absolute significance requires operating context and corroboration.')]}}
function assessment(post){
 const i=post?10:6;
 return {title:post?'After the modules':'Before the modules',stage:'Independent investigation',place:'Moving ship',minutes:post?5:3,assessment:true,
 intro:'The ship is holding a steady heading. Compare its reported direction with its turn-rate instrument. Review the watch entry before choosing a response.',
 guide:'Mark the earliest suspicious moment, consider the watch entry, then record your decision and confidence below.',
 source:'Authored assessment case. Responses stay in this tab. Survey collection will be configured separately.',
 labels:['Reported heading (°)','Rate of turn (°/s)'],rows:series(t=>[post?(t<i?140:120):(t<i?60:80),0]),
 events:[event(0,'obs','Watch begins','Heading control is active.'),event(i+2,'context','Watch entry',post?'No course change was requested. A heading-sensor service visit was logged yesterday.':'The bridge reports no turn order. A brief gust was recorded during the watch.')]};
}
cases.pre=assessment(false);cases.post=assessment(true);
