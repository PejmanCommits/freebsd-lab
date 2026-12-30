const stages=[
 ['First steps',0,8,'Install a guest, navigate the shell and write a small report.',[0,1]],
 ['Administrator',8,24,'Manage access, packages, network services, storage and recovery.',[2,3,4]],
 ['Advanced operator',24,32,'Operate jails and virtual machines and recover a failed service.',[5,6]],
 ['Production operations',32,44,'Diagnose live processes, storage pressure and network failures.',[7,8,9]],
 ['Professional practice',44,56,'Ship changes, measure service quality and lead a recovery exercise.',[10,11,12]]
]
const incidents=[
['The missing report',34,'The nightly report is stale. Cron is enabled. The last three runs returned nonzero within a second.',[
['service cron status','cron is running as pid 812.'],
['tail -3 job.log','02:00 lockf: report.lock: already locked\n02:15 lockf: report.lock: already locked\n02:30 lockf: report.lock: already locked'],
['ps -p 817 -o pid,etime,command','817 03:42:11 lockf report.lock ./generate'],
['df -h /reports','tank/reports 40G 3G 37G 8% /reports']],
[['Which failure explains the fast exits?','An earlier run still holds the lock','The scheduler never started','The output filesystem is full','A live lock holder and repeated lockf diagnostics agree.'],
['How do you mitigate safely?','Inspect the stuck child, stop it through its documented procedure and run once','Unlink the live lock and launch a second writer','Restart cron without investigating the job','Protect the shared output from concurrent writes. The controlled rerun now exits zero.'],
['What closes the case?','A current, valid report and a successful next scheduled run','The existence of a lock file','A new PID for cron','Verify both the business output and the schedule. Add a last-success alert.']]],
['Free pool, failed writes',36,'Builds fail with a quota error. The pool dashboard shows ample capacity.',[
['zpool list tank','tank  500G  100G  400G … ONLINE'],
['zfs list -o space tank/build','AVAIL  USED  USEDSNAP  USEDDS  USEDREFRESERV  USEDCHILD\n0B     20G   8G        12G     0B             0B'],
['zfs get quota,refquota tank/build','quota 20G local\nrefquota none default'],
['zpool status -x','all pools are healthy']],
[['Where is the binding limit?','The dataset quota includes snapshots','The pool has lost a vdev','A 12 GiB refquota','Live data plus retained snapshots consume the full quota.'],
['What is the least disruptive immediate response?','Confirm headroom and obtain approval for a bounded quota increase','Delete every snapshot immediately','Replace a disk','The owner approves a temporary increase to 24 GiB. Retention stays intact.'],
['What confirms the response?','Verify available space and a successful build, then schedule a retention review','Only check the pool is ONLINE','Only check that a snapshot exists','Test the original write path and address recurring growth.']]],
['Only half the clients connect',41,'A dual-stack service has a working IPv4 endpoint. IPv6 clients get connection refused.',[
['sockstat -4l -p 443','www nginx 401 6 tcp4 *:443'],
['sockstat -6l -p 443','USER COMMAND PID FD PROTO LOCAL ADDRESS'],
['netstat -rn -f inet6','default fe80::1%em0 UGS em0'],
['ifconfig em0 inet6','inet6 2001:db8::10 prefixlen 64']],
[['Which local evidence best explains this?','No IPv6 listener on port 443','A missing IPv6 default route','The IPv4 socket has no owner','The IPv6 listener query returned only a header.'],
['Choose the targeted change.','Stage an IPv6 listener alongside IPv4, validate and reload','Disable PF across the host','Replace the IPv6 gateway','The validated configuration now listens on both address families.'],
['How do you verify it?','Use fresh clients over both families and check the response body','Reuse a single existing IPv4 connection','Check only for an AAAA record','Verify service behavior and preserve the previously working path.']]],
['Unexpected package removal',45,'A planned patch will run on 25 hosts. The canary previews an unexpected removal.',[
['pkg upgrade -n','Packages to be REMOVED: internal-agent\nPackages to be UPGRADED: …'],
['pkg -vv','Enabled repositories: FreeBSD\nInternal: disabled'],
['pkg info internal-agent','Name: internal-agent\nRepository: Internal'],
['service internal_agent status','internal_agent is running as pid 610.']],
[['What requires investigation?','The expected repository is disabled and the transaction removes its agent','The agent has already stopped','The preview already modified production','A preview describes planned changes. The agent still runs.'],
['What is your release decision?','Pause, reconcile approved repositories and rerun the preview','Proceed because the service currently runs','Deploy directly to all remaining hosts','After catalog correction the new preview retains the agent.'],
['What evidence allows wider deployment?','A patched canary reporting fresh telemetry through the observation window','A zero exit code from the preview alone','A successful DNS lookup','Compare behavior and package inventory against the baseline.']]],
['One tenant is failing',49,'Only the web jail reports allocation failures. Neighboring services are healthy.',[
['vmstat 1 3','pi po id\n0 0 70\n0 0 68\n0 0 71'],
['rctl -u jail:web','memoryuse=2147483648'],
['rctl jail:web','jail:web:memoryuse:deny=2147483648'],
['swapinfo -h','Total 4G Used 128M Available 3.9G']],
[['Which hypothesis fits?','The jail reached its memory limit','All host swap is exhausted','The CPU is saturated','The observed usage matches a deny threshold exactly.'],
['What protects neighboring tenants?','Reduce worker concurrency within the jail and inspect growth','Remove all tenant limits','Reboot the whole host','The worker reduction lowers demand. The host retains its isolation policy.'],
['What do you measure next?','Allocation errors, tenant usage and request latency under comparable load','Only the host uptime','Only the worker count','A smaller worker pool may trade memory pressure for slower responses.']]],
['The recovery deadline',53,'At 10:00 UTC a primary fails. The business requires RPO 15 minutes and RTO 30 minutes. The primary is fenced.',[
['zfs list -t snapshot -r vault/docs','vault/docs@0915\nvault/docs@0938'],
['tail -2 replica.log','09:38 verified application-consistent copy\n09:53 transfer failed'],
['zpool status -x vault','pool vault is healthy'],
['date -u','10:04 UTC']],
[['What can you report now?','The verified recovery point is 22 minutes old and misses RPO','The attempted 09:53 transfer meets RPO','The 30-minute RTO is already missed','A failed transfer supplies no verified recovery point.'],
['What is the right recovery action?','Declare the gap, obtain business approval and validate an isolated recovery copy','Silently claim the latest transfer worked','Allow both sites to accept writes immediately','The owner accepts the gap. A verified client read succeeds at 10:24 UTC.'],
['How should the drill be recorded?','RTO passed, RPO missed, with a follow-up on replication alerts','Both objectives passed','Only RPO passed','Recovery took 24 minutes. The restored data was 22 minutes old at failure.']]]
]
function labDone(i){return projects[i][3].every((_,j)=>saved.tasks[i+'-'+j])}
function roadmap(){
 const solved=saved.drills||[],cases=saved.cases||{}
 const totals=[['Quizzes',saved.done.length,lessons.length],['Commands',solved.length,drills.length],['VM labs',projects.filter((_,i)=>labDone(i)).length,projects.length],['Incidents',Object.keys(cases).length,incidents.length]]
 main.innerHTML=`<section class="extra roadmap"><h1>Zero to professional</h1>
 <p>Start with a disposable virtual machine (VM), a computer running inside your computer. Each stage pairs lessons with commands and a practical test. VM results are self-reported.</p>
 <div class="metrics">${totals.map(([title,n,m])=>`<div>${title}<b>${n} / ${m}</b><progress value="${n}" max="${m}"></progress></div>`).join('')}</div>
 ${starter()}<h2>Learning path</h2>${stages.map(([title,a,b,goal,labs],i)=>{
 const range=lessons.slice(a,b),next=range.find(x=>!saved.done.includes(x.id))
 const drillId=range.find(x=>!solved.includes(x.id))?.id??a
 return `<article><strong>Stage ${i+1} · ${range.filter(x=>saved.done.includes(x.id)).length}/${b-a} quizzes</strong><h3>${title}</h3>${goal}
 <div class="links"><a href="${address(next?.id??a)}">${next?'Learn':'Review'} · ${(next||range[0]).title} →</a><a href="#/practice/${drillId+1}">Practice commands</a></div>
 ${labs.map(j=>`<a class="labLink" href="#/labs/${j+1}">${labDone(j)?'✓':'○'} Lab ${j+1} · ${projects[j][0]}</a>`).join('')}</article>`
 }).join('')}
 <h2 id="cases">On-call simulations</h2><p>Gather evidence, diagnose the fault, choose a mitigation and verify recovery. Each case records your best first-try score across three decisions.</p>
 <div class="review">${incidents.map(([t],i)=>`<a href="#/incident/${i+1}">${pad(i+1)} · ${t}<br><small>${i in cases?'Best '+cases[i]+'/3 · Retry':'Start case →'}</small></a>`).join('')}</div>
 <h2>Final review</h2><p>Use the final VM assessment to demonstrate recovery. Keep your evidence, timing, rollback plan and follow-up checks with the report. Course completion alone does not establish professional competence.</p>
 <button class="primary" onclick="exportReport()">Download progress report ↓</button></section>`
}
function exportReport(){
 let lines=['FreeBSD Lab • '+new Date().toISOString(),'','Quizzes and command exercises']
 for(let x of lessons)lines.push(x.title+' — quiz '+(saved.done.includes(x.id)?'passed':'pending')+', drill '+(saved.drills?.includes(x.id)?'solved':'pending'))
 lines.push('','Simulated incidents • best first-try decisions')
 incidents.forEach(([t],i)=>lines.push(t+' — '+(i in (saved.cases||{})?saved.cases[i]+'/3':'pending')))
 lines.push('','VM labs • self-reported')
 projects.forEach(([title,,,tasks],i)=>{lines.push(title);tasks.forEach((v,j)=>lines.push((saved.tasks[i+'-'+j]?'[x] ':'[ ] ')+v.replaceAll('¦','|')))})
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'}));a.download='FreeBSD-progress.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
let run
function startCase(i){
 if(!incidents[i])return roadmap()
 run={i,seen:[],stage:0,misses:new Set(),feedback:''}
 showCase()
}
function inspectCase(j){
 if(!run.seen.includes(j))run.seen.push(j)
 showCase()
}
function decide(j){
 const {i,stage}=run
 if(j!==1){run.misses.add(stage);run.feedback='Review the evidence and try again. Your first choice counts toward the score.';showCase();return}
 run.feedback=''
 run.stage++
 if(run.stage===3){
 saved.cases??={}
 saved.cases[i]=Math.max(saved.cases[i]||0,3-run.misses.size);save()
 }
 showCase()
}
function showCase(){
 const {i,stage,seen}=run,[title,id,brief,checks,questions]=incidents[i]
 const q=questions[stage],order=[1,2,3],shift=(stage+i+1)%3
 order.push(...order.splice(0,shift))
 main.innerHTML=`<section class="extra incident"><a href="#/path">← Learning path</a><h2>Incident ${pad(i+1)} · ${title}</h2><p>${brief}</p>
 <strong>Simulated evidence · ${seen.length} / ${checks.length}</strong><p>Choose at least two checks. Commands show preset observations.</p>
 <div class="review">${checks.map(([cmd],j)=>`<button class="choice" onclick="inspectCase(${j})">${seen.includes(j)?'✓ ':''}${esc(cmd)}</button>`).join('')}</div>
 ${seen.length?`<div class="console">${seen.map(j=>`<code>$ ${esc(checks[j][0])}</code><pre>${esc(checks[j][1])}</pre>`).join('')}</div>`:''}
 <div aria-live="polite">${questions.slice(0,stage).map(a=>`<div class="idea">✓ ${a[4]}</div>`).join('')}
 ${seen.length<2?'':q?`<h2>${['Diagnose','Mitigate','Verify'][stage]} · ${q[0]}</h2>${order.map(j=>`<button class="choice" onclick="decide(${j})">${q[j]}</button>`).join('')}<p role="status">${run.feedback}</p>`:`<h2>Case resolved · ${3-run.misses.size}/3 first choices correct</h2><a href="${i===incidents.length-1?'#/labs/'+projects.length:'#/incident/'+(i+2)}">${i===incidents.length-1?'Final VM assessment':'Next incident'} →</a>`}</div>
 <p><a href="${address(id)}">Study ${lessons[id].title} ↗</a></p></section>`
}

const experiments={
 34:['Job overlap',[['Interval (min)',15,1,60],['Runtime (min)',23,1,90]],(a,b)=>b>a?'Next run encounters the lock':b===a?'No margin for delays':'Idle margin · '+(a-b)+' min'],
 36:['20 GiB quota · no child datasets',[['Live GiB',12,0,20],['History GiB',8,0,20]],(a,b)=>a+b>20?'Request exceeds quota by '+(a+b-20)+' GiB':(20-a-b)+' GiB available'],
 40:['Single tagged link',[['Switch VLAN',20,10,40],['Guest VLAN',30,10,40]],(a,b)=>a===b?'Tags match · check carrier and addresses':'Tag mismatch · no shared segment'],
 43:['Failover rehearsal',[['Takeover (s)',3,1,30],['Service ready (s)',8,1,30]],(a,b)=>'Earliest recovery · '+Math.max(a,b)+' s with parallel startup'],
 48:['Runnable demand · simplified',[['Logical CPUs',4,1,16],['Runnable threads',9,1,24]],(a,b)=>b>a?(b-a)+' waiting if all are CPU-bound':'No queue required at this instant'],
 51:['99.9% objective · 10,000 requests',[['Bad requests',30,0,100]],a=>(100-a/100).toFixed(2)+'% good · '+(a<=10?(10-a)+' failures left':(a-10)+' over budget')],
 52:['Capacity · 240 GiB available',[['Reserve GiB',60,0,240],['GiB per day',12,1,60]],(a,b)=>((240-a)/b).toFixed(1)+' days of runway'],
 53:['RPO 15 min · RTO 30 min',[['Data age (min)',22,0,60],['Restore (min)',24,0,60]],(a,b)=>'RPO '+(a<=15?'met':'missed')+' · RTO '+(b<=30?'met':'missed')],
 54:['Stop above 1% failures',[['Failures',18,0,50],['Requests',1000,100,3000]],(a,b)=>(100*a/b).toFixed(2)+'% · '+(a*100>b?'pause rollout':'within threshold')]
}
function experiment(){
 const [title,inputs,compute]=experiments[l.id]
 return `<div class="widget experiment"><b>${title}</b>${inputs.map(([name,value,min,max])=>`<label>${name}<input type="range" min="${min}" max="${max}" value="${value}" oninput="calculate(this)"><b>${value}</b></label>`).join('')}<output>${compute(...inputs.map(x=>x[1]))}</output></div>`
}
function calculate(input){
 const root=input.closest('.widget')
 input.nextElementSibling.textContent=input.value
 root.querySelector('output').textContent=experiments[l.id][2](...[...root.querySelectorAll('input')].map(e=>Number(e.value)))
}
function starter(){
 return `<details class="starter"><summary>New to Unix? Start here</summary>
 <p>The first lesson and every simulator work in this browser. You can learn the concepts before installing anything. For the VM labs, use a separate guest computer you can safely rebuild.</p>
 <ol><li>Open <a href="${address(0)}">What is FreeBSD?</a> and select Next step. The dark box shows an example command and the kind of reply you might see.</li>
 <li>Open <a href="#/practice/1">your first drill</a>. Type <code>uname -s</code> and press Enter. The space separates the command from its option. The dash is part of the option. Capitalization matters.</li>
 <li>For real practice, <a href="${address(1)}">install a guest</a>. Sign in as learner at the text console. Type commands after the prompt and press Enter. Use Ctrl+C to interrupt most foreground commands or q to leave a manual page.</li>
 <li>Complete <a href="#/labs/1">your first boot report</a>. If you get “command not found”, check spelling and PATH. For “permission denied”, check your identity and ownership before changing permissions.</li></ol>
 <p><b>Terminal</b> — the window or console that carries text. <b>Shell</b> — the program interpreting your command. <b>Root</b> — the privileged administrator account. <b>Path</b> — the location of a file or directory. <b>Daemon</b> — a process that provides a background service.</p></details>`
}
