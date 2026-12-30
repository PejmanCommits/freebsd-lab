const drills=[
[0,'Print the operating system name.',1],[1,'Print your current login name.',3],[2,'Show the command name of process 1 using ps.',3],[3,'Report root filesystem space in human-readable units.',3],
[4,'Print the working directory.',0],[5,'Read your day-one note with cat.',2],[6,'Count absolute paths listed in /etc/shells using grep and wc.',2],[7,'Check report.sh for syntax errors, then run it only on success.',3],
[8,'List your group names with id.',1],[9,'Give only the owner read and write access to private.txt using octal mode.',2],[10,'Refresh and check the package vulnerability database.',3],[11,'Check the live status of cron.',2],
[12,'List interface names only.',0],[13,'Show the numeric IPv4 route table with netstat.',0],[14,'List listening sockets on port 22 with sockstat.',3],[15,'Check the SSH daemon status.',0],
[16,'Display the disk partition layout.',1],[17,'Check ZFS pool health.',0],[18,'Capture zroot/lab in a snapshot named before.',1],[19,'Preview a verbose ZFS send of zroot/lab@before without sending data.',1],
[20,'Show installed kernel, running kernel and userland versions together.',0],[21,'Validate SSH daemon configuration without starting the service.',2],[22,'Parse lab.pf without loading rules.',3],[23,'Send a user.notice event with tag labtest and message ready.',0],
[24,'List running jails.',2],[25,'Stop the one-time web jail using service.',3],[26,'List interface names inside the router jail.',2],[27,'List running guest devices under /dev/vmm.',3],
[28,'Sample vmstat five times at one-second intervals.',2],[29,'Read the system-wide open file count.',0],[30,'List boot environments.',0],[31,'Look for listening IPv4 sockets on port 80.',1]
]
const projects=[
['First boot report',1,'A blank virtual disk, a supported FreeBSD ISO and a local VM console.',[
'Follow the installation lesson. Verify the ISO checksum and select only the new virtual disk. Set up learner in wheel and use a private virtual network.',
'Detach the ISO. Boot twice from disk and log in as learner. Confirm with whoami.',
'Run uname -m and freebsd-version -kru. Record the architecture and versions in a new file with vi.',
'Run df -h / and ifconfig -l. Add your root filesystem and network device to the report. Read it back with cat.'
]],
['Private inventory script',7,'A normal user account and a fresh directory in your home.',[
'Create a new directory with mkdir inventory, enter it with cd inventory and protect it with chmod 700 .',
'Create report.sh with vi. Start with #!/bin/sh on its own line. Add hostname, date, freebsd-version -u and df -h / on separate lines.',
'Check sh -n report.sh. Run chmod 700 report.sh and then ./report.sh > first.txt in this fresh directory.',
'Run ./report.sh > second.txt a minute later. Compare using diff first.txt second.txt. Explain the changed timestamp and any change in free space.'
]],
['Trace a local service',14,'Two consoles on the same disposable FreeBSD guest. Use normal accounts.',[
'Check sockstat -4l -p 8080. If occupied, choose a different unused high port throughout.',
'In console A run nc -l 127.0.0.1 8080. Leave the listener waiting.',
'In console B run sockstat -4l -p 8080. Confirm the local address shows loopback and the command is nc.',
'In B run nc 127.0.0.1 8080. Enter hello and verify it appears in A. End with Ctrl+C in both consoles and confirm the listener disappeared.'
]],
['Restore a single file',18,'Root in a disposable ZFS guest with pool zroot. Use a fresh dataset and mount point.',[
'Check zpool status and zfs list. Confirm /lab and zroot/lab are unused. Run zfs create -o mountpoint=/lab zroot/lab and check the mount.',
'Write echo one > /lab/note. Capture it with zfs snapshot zroot/lab@before and verify with zfs list -t snapshot.',
'Write echo two > /lab/note. Run cp -i /lab/.zfs/snapshot/before/note /lab/recovered.',
'Run cat /lab/recovered /lab/note. Confirm one and two in that order. Explain why this cannot recover from losing the pool.'
]],
['Verify a firewall policy',22,'A scratch file on a FreeBSD VM with PF available. Keep the console open and leave live rules untouched.',[
'Create a new lab.pf containing the two rules from the PF lesson in the order shown.',
'Parse with pfctl -nf lab.pf. Check echo $? immediately afterward for zero. Keep -n in every test.',
'Predict the decision for 192.0.2.5 to TCP ports 8080 and 80. For a new inbound connection only 8080 should pass.',
'Reverse the rules in a second scratch file and parse it. Explain why a later block now wins even though both files parse successfully.'
]],
['Run an isolated jail',25,'A disposable traditional FreeBSD release VM, console root and a matching verified base.txz archive.',[
'Check the jail lesson prerequisites. Create an unused /jails/web directory with mkdir -p /jails/web and extract the release userland there as described.',
'Add the sample web block to a fresh /etc/jail.conf. Start with service jail onestart web. Confirm the path in jls.',
'Compare hostname with jexec web hostname. Compare sysctl security.jail.jailed on the host and inside using jexec web sysctl security.jail.jailed.',
'Run service jail onestop web. Confirm the jail disappears from jls and /jails/web still contains its files.'
]],
['Capstone · Recover a web server',31,'A disposable private VM with pkg, network access, root console and an unused TCP port 80. Avoid public exposure.',[
'Install nginx with pkg install nginx. Check nginx -t. On a fresh guest confirm nginx is not enabled at startup. Run service nginx onestart.',
'Confirm sockstat -4l -p 80 and fetch -o - http://127.0.0.1/ both show a working service. Reboot this test guest from the console.',
'Repeat both tests. Record the failure. Compare service nginx onestatus and sysrc nginx_enable. Read /var/log/messages for startup errors.',
'Validate nginx -t again. Run sysrc nginx_enable=YES and service nginx start. Verify the HTTP response.',
'Reboot the guest once more and confirm the local request succeeds without manual intervention. Write an incident report with the initial symptom, evidence, cause and durable fix.'
]]
]
let drill=0
function extras(item){
const caption={Practice:'Type commands from the lessons in a guided simulator. Nothing runs on your machine.',Labs:'Work in a disposable FreeBSD virtual machine. Check off each result after you verify it.',Cheatsheets:'Look up a command and open its lesson for context, prerequisites and sample output.'}
main.innerHTML=`<section class="extra"><div class="row"><h1>${page}</h1><a href="#/path">Learning path ↗</a></div><p>${caption[page]}</p><div id="body"></div></section>`
if(page==='Practice'){
if(drills[item])drill=item
$('#body').innerHTML=`<div class="summary">${saved.done.length} of ${lessons.length} quizzes passed · <span id="score"></span></div><select aria-label="Select exercise" onchange="drill=+this.value;practice(true)">${drills.map(([id],i)=>`<option value="${i}">${pad(i+1)} · ${lessons[id].title}</option>`).join('')}</select><div id="practice"></div><h2>On-call simulations</h2><div class="review">${incidents.map(([t],i)=>`<a href="#/incident/${i+1}">${pad(i+1)} · ${t}</a>`).join('')}</div><h2>Review lessons</h2><div class="review">${lessons.map(x=>`<a href="${address(x.id,4)}">${saved.done.includes(x.id)?'✓':'○'} ${x.title}</a>`).join('')}</div><details class="reset"><summary>Reset course progress</summary><p>This clears saved quizzes, command scores, case scores and lab checklists in this browser.</p><button class="primary" onclick="resetCourse()">Clear progress and start over</button></details>`
practice()
}else if(page==='Labs'){
$('#body').innerHTML=projects.map(([title,id,prep,tasks],i)=>`<details id="lab-${i}" ${i===(projects[item]?item:0)?'open':''}><summary>${pad(i+1)}. ${title}</summary><p>${prep}</p><a href="${address(id)}">Open lesson ↗</a>${tasks.map((v,j)=>`<label><input type="checkbox" ${saved.tasks[i+'-'+j]?'checked':''} onchange="saved.tasks['${i}-${j}']=this.checked;save()">${esc(v)}</label>`).join('')}</details>`).join('')
if(projects[item])requestAnimationFrame(()=>$('[id="lab-'+item+'"]')?.scrollIntoView({block:'start'}))
}else{
$('#body').innerHTML='<div class="filter">'+icon('search')+'<input aria-label="Filter commands" placeholder="Filter by topic or command"></div><div id="commands"></div>'
let input=$('.filter input')
input.oninput=()=>{
let q=input.value.toLowerCase()
$('#commands').innerHTML=groups.map((g,i)=>{
let links=lessons.filter(x=>x.group===i).map(x=>x.steps.map((s,j)=>s[4]&&[g,x.title,s[1],s[4]].join(' ').replaceAll('¦','|').toLowerCase().includes(q)?`<a href="${address(x.id,j)}"><code>${esc(s[4])}</code><span>${s[1]} ↗</span></a>`:'').join('')).join('')
return links?'<h2>'+g+'</h2>'+links:''
}).join('')||'<p>No matching commands.</p>'
};input.oninput()
}
}
function practice(keepExample=false){
const showExample=keepExample && $('.solution')?.open
saved.drills??=[]
$('#score').textContent=saved.drills.length+' of '+drills.length+' exercises solved'
$('select').value=drill
let [id,task,j]=drills[drill],s=lessons[id].steps[j],cmd=s[4].replaceAll('¦','|')
$('#practice').innerHTML=`<h2>${task}</h2><form class="console"><div>SIMULATION · EXERCISE ${pad(drill+1)} / ${drills.length}</div><div class="prompt">❯ <input aria-label="Enter command" autocomplete="off" spellcheck="false" placeholder="Type a command"></div><pre role="status"></pre></form><div class="actions"><button id="hint">Hint</button><button id="run" class="primary">Check command ${icon('arrow')}</button></div><div id="help"></div><details class="solution" ${showExample?'open':''}><summary>Show command and sample output</summary>${demoTerminal({command:cmd,output:s[5]||'No output on success.',note:s[3]})}</details><a href="${address(id,j)}">Review lesson ↗</a>`
let input=$('form input'),solved=false
$('#hint').onclick=()=>$('#help').textContent=s[3]+' Start with '+cmd.split(' ')[0]+'.'
$('#run').onclick=()=>$('form').requestSubmit()
$('form').onsubmit=e=>{
e.preventDefault()
if(solved){drill=(drill+1)%drills.length;practice();$('form input').focus();return}
let correct=input.value.trim().replace(/\s+/g,' ')==cmd
$('form pre').textContent=correct?'✓ Correct. '+(s[5]?'Example output\n'+s[5]:'The command can finish silently.'):'Try the exact command from this lesson. Check flags, spaces and paths.'
if(correct){
if(!saved.drills.includes(drill))saved.drills.push(drill)
save();$('#score').textContent=saved.drills.length+' of '+drills.length+' exercises solved'
solved=true;input.readOnly=true;$('#run').textContent=drill===drills.length-1?'Start again':'Next exercise →';$('#run').focus()
}
}
}
function playground(){
if(step===4)return ''
if(demo)return demoControls(demo)
if(experiments[l.id])return experiment()
let widget=''
if(l.id===4)widget=`<b>Working directory</b><div class="versions"><output>/home/learner</output></div>${['cd /etc','cd ..','cd'].map(cmd=>'<button onclick="pathDemo(this)">'+cmd+'</button>').join('')}`
if(l.id===17)widget=`<b>Two-way mirror · toggle a disk failure</b><div class="versions"><button onclick="mirrorDemo(this)">Disk A</button><button onclick="mirrorDemo(this)">Disk B</button></div><output>ONLINE · two copies</output>`

if(l.id===9)widget=`<b>Try a mode</b><div class="bits">${['Owner','Group','Others'].map((g,i)=>`<div>${g}<div>${[4,2,1].map((v,j)=>`<button onclick="this.classList.toggle('set');modeBits(this)" class="${(i===0?j<2:step<2&&!j)?'set':''}" aria-label="${g} ${['read','write','execute'][j]}">${'rwx'[j]}</button>`).join('')}</div></div>`).join('')}</div><output>${step<2?'644 · rw-r--r--':'600 · rw-------'}</output>`
if(l.id===18)widget=`<b>Snapshot simulator</b><div class="versions"><span>Live file<br><em>one</em></span><span>@before<br><em>—</em></span><span>Recovered<br><em>—</em></span></div><button onclick="snapshot(this,1)">Capture</button><button disabled onclick="snapshot(this,2)">Edit</button><button disabled onclick="snapshot(this,3)">Restore copy</button><button aria-label="Reset snapshot" onclick="snapshot(this,0)">${icon('replay',13)}</button>`
if(l.id===11||l.id===31)widget=`<b>Service simulator</b><div class="versions"><span>Boot policy<br><em>Disabled</em></span><span>Process<br><em>Stopped</em></span></div><button onclick="serviceDemo(this,0)">Enable</button><button onclick="serviceDemo(this,1)">Start</button><button onclick="serviceDemo(this,2)">Reboot VM</button>`
return widget?'<div class="widget">'+widget+'</div>':''
}
function modeBits(el){
let root=el.closest('.widget'),buttons=[...root.querySelectorAll('button')]
let bits=buttons.map(b=>b.classList.contains('set')?1:0).join('')
root.querySelector('output').textContent=parseInt(bits,2).toString(8).padStart(3,'0')+' · '+buttons.map((b,i)=>+bits[i]?b.textContent:'-').join('')
}
function snapshot(el,n){
let root=el.closest('.widget')
root.querySelectorAll('em').forEach((a,i)=>a.textContent=[n>1?'two':'one',n?'one':'—',n===3?'one':'—'][i])
root.querySelectorAll('button').forEach((b,i)=>b.disabled=i<3&&i!==n)
}
function serviceDemo(el,n){
let [policy,state]=el.closest('.widget').querySelectorAll('em')
if(!n){policy.textContent=el.textContent+'d';el.textContent=el.textContent==='Enable'?'Disable':'Enable'}
else state.textContent=n===1||policy.textContent==='Enabled'?'Running':'Stopped'
}
function resetCourse(){
saved={dark:saved.dark};saved.done=[];saved.tasks={};drill=0;opened.clear();save();go(0)
}
function pathDemo(el){
let root=el.closest('.widget'),state=root.querySelector('output')
let next=el.textContent.slice(3)
state.textContent=next==='..'?state.textContent.split('/').slice(0,-1).join('/')||'/':next||'/home/learner'
}
function mirrorDemo(el){
el.classList.toggle('failed')
let root=el.closest('.widget')
root.querySelector('output').textContent=['ONLINE · two copies','DEGRADED · one copy','UNAVAILABLE · no readable copy'][root.querySelectorAll('.failed').length]
}

// The same model feeds the compact result and the simulated terminal.
// All input values are selected from fixed lists, never run in a shell.
const demoFields = {
  6: [['Pipeline stage', ['1 · Input','2 · grep "^/"','3 · wc -l','4 · Save & read']]],
  13: [['Destination', ['127.0.0.1','10.0.2.35','192.0.2.1']]],
  22: [['Source', ['192.0.2.5','192.0.2.6']], ['Port', ['8080','80']]],
  30: [['Default boot environment', ['default','before-test']]]
}
function initialDemo(id, index){
  if (!demoFields[id] || index === 4) return null
  return {id, choices:demoFields[id].map(()=>id===6 ? index : id===13 && index===1 ? 2 : 0), running:'default', action:''}
}
function exampleFor(model){
  const {id, choices, running, action}=model
  const [a,b]=choices.map((choice,i)=>demoFields[id][i][1][choice])
  if(id===6){
    const stage=choices[0]
    const [,,,note,command,result]=lessons[id].steps[stage]
    const lines=lessons[id].steps[0][5].split('\n')
    const paths=lines.filter(line=>line.startsWith('/'))
    return {
      summary:['Raw input','Only absolute paths','Count matching lines','Read the saved count'][stage],
      command:command.replaceAll('¦','|')+(stage===3?' && cat count.txt':''),
      output:[result,paths.join('\n'),String(paths.length),String(paths.length)][stage],
      note, changesState:stage===3
    }
  }
  if(id===13){
    const local=a.startsWith('127.'), direct=a.startsWith('10.0.2.')
    const iface=local?'lo0':'vtnet0'
    return {
      summary:local?'lo0 · loopback':direct?'vtnet0 · direct':'via 10.0.2.2 · default',
      command:'route -n get '+a,
      output:'route to: '+a+'\n'+(local||direct?'':'gateway: 10.0.2.2\n')+'interface: '+iface,
      note:local?'The destination is this machine. Traffic stays on loopback.':direct?'The destination shares the local /24. No router is needed.':'No local prefix matches. The default gateway handles this address.'
    }
  }
  if(id===22){
    const allowed=a==='192.0.2.5' && b==='8080'
    const verdict=allowed?'PASS':'BLOCK'
    const why=allowed?'The later pass rule matches both fields.':a!=='192.0.2.5'&&b!=='8080'?'Neither source nor port matches the exception.':a!=='192.0.2.5'?'The source is outside the exception.':'The exception only permits port 8080.'
    return {
      summary:verdict,
      command:`awk -v src="${a}" -v port=${b} 'BEGIN {
  print src, port, (src == "192.0.2.5" && port == 8080 ? "PASS" : "BLOCK")
}'`,
      output:a+' '+b+' '+verdict,
      note:why+' This models both inbound TCP rules in awk without loading PF.'
    }
  }
  const flags=name=>((name===running?'N':'')+(name===a?'R':''))||'-'
  const rows=demoFields[30][0][1].map(name=>name.padEnd(14)+flags(name).padEnd(8)+(name===running?'/':'-'))
  const change=action==='select'
  return {
    summary:'Now · '+running+'   /   Next · '+a,
    command:change?'bectl activate '+a+' && bectl list':'bectl list',
    output:['BE            Active  Mountpoint',...rows].join('\n'),
    note:change?'Activation changes the next boot (R). The running root (N) stays put until reboot.':action==='trial'?'The loader selected before-test for this boot only. Normal reboot uses R.':action==='reboot'?'Normal reboot started the configured default.':'Both environments exist in this simulation. Choose a default, then try a reboot.',
    changesState:change
  }
}
function demoTerminal(example){
  const {command,output,note,changesState}=example
  return `<div class="console live-terminal" aria-live="polite" aria-atomic="true">
    <div>SIMULATED · ${changesState?'CHANGES STATE IF RUN':'EXAMPLE'}<button aria-label="Copy example" onclick="copyCode(this)">${icon('copy')}</button></div>
    <code>${esc(command)}</code><pre>${esc(output)}</pre><small>${esc(note)}</small></div>`
}
function demoControls(model){
  const fields=demoFields[model.id].map(([label,choices],i)=>
    `<label>${label}<select aria-label="${label}" onchange="changeDemo('select',${i},this.selectedIndex)">${choices.map((option,j)=>`<option ${model.choices[i]===j?'selected':''}>${esc(option)}</option>`).join('')}</select></label>`
  ).join('')
  const titles={6:'Inspect the pipeline',13:'Route lookup · 10.0.2.15/24',22:'New inbound TCP to this host',30:'Trial boot into before-test'}
  return `<div class="widget live-controls"><b>${titles[model.id]}</b><div class="versions">${fields}
    <output>${esc(exampleFor(model).summary)}</output></div>
    ${model.id===30?`<button onclick="changeDemo('trial')">Boot once</button><button onclick="changeDemo('reboot')">Normal reboot</button>`:''}</div>`
}
function changeDemo(action,field,value){
  demo.action=action
  if(action==='select') demo.choices[field]=value
  if(action==='trial') demo.running='before-test'
  if(action==='reboot') demo.running=demoFields[30][0][1][demo.choices[0]]
  const example=exampleFor(demo)
  document.querySelectorAll('.live-controls').forEach(root=>{
    root.querySelectorAll('select').forEach((el,i)=>el.selectedIndex=demo.choices[i])
    root.querySelector('output').textContent=example.summary
    root.parentElement.querySelector('.live-terminal').outerHTML=demoTerminal(example)
  })
}
