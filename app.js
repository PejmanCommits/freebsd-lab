const $=q=>document.querySelector(q), main=$('main'), side=$('aside')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('¦','|')
const pad=n=>String(n).padStart(2,'0')
const colors=['#ffc761','#86c5f9','#ab92ed','#7bcca3','#fc9764','#f38391','#68c9ce','#c4ce6f']
const pages=['Learn','Practice','Labs','Cheatsheets']
let saved={}
try{saved=JSON.parse(localStorage.freebsdLab||'{}')}catch{}
saved.done??=[]
saved.tasks??={}
function save(){try{localStorage.freebsdLab=JSON.stringify(saved)}catch{}}
let l,step,page,demo,opened=new Set(),paused=false,answer=null
const address=(id,s=0)=>'#/learn/'+(id+1)+'/'+(s+1)
const go=(id,s=0)=>{location.hash=address(id,s)}
function header(){
document.documentElement.classList.toggle('dark',!!saved.dark)
$('header').innerHTML=`<button class="mobile" onclick="toggleSide()" aria-label="Course menu">${icon('menu',22)}</button><a class="brand" href="#/learn/1/1">${logo}FreeBSD<span>Lab</span></a>
<nav>${pages.map((p,i)=>`<a href="${i?'#/'+p.toLowerCase():address(l.id,step)}" class="${p===page?'active':''}">${icon(['book','terminal','lab','sheet'][i],17)}${p}</a>`).join('')}</nav>
<button class="search" onclick="searchCourse()" aria-label="Search course">${icon('search')}<span>Search course...</span><kbd>Ctrl K</kbd></button>
<button aria-label="Toggle theme" class="theme" onclick="saved.dark=!saved.dark;save();header()">${icon(saved.dark?'sun':'moon',19)}</button>
<a class="linkedin" href="https://www.linkedin.com/in/pejmanrezaei/" target="_blank" rel="noopener noreferrer" aria-label="Pejman Rezaei on LinkedIn (opens in a new tab)" title="Pejman Rezaei on LinkedIn">
<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="white">
<rect width="24" height="24" rx="3" fill="#0a66c2"/>
<circle cx="5.4" cy="5.4" r="2.1"/>
<path d="M3.6 9h3.6v11.5H3.6zM9.5 9H13v1.6h.05c.49-.93 1.67-1.91 3.43-1.91 3.66 0 4.34 2.4 4.34 5.53v6.28h-3.63v-5.56c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.65H9.5z"/>
</svg></a>`
}
function centerLesson(){
 const active=$('.current'),list=$('.chapters')
 if(active&&list.clientHeight)list.scrollTop+=active.getBoundingClientRect().top-list.getBoundingClientRect().top-list.clientHeight/2
}
function toggleSide(){document.body.classList.toggle('menuOpen');centerLesson()}
function sidebar(){
side.innerHTML=`<div class="sidehead"><b>Course</b><span>${lessons.length} lessons</span></div><a class="road" href="#/path">${icon("target",17)} Learning path ${icon("right",15)}</a><div class="chapters">${groups.map((g,i)=>{
let list=lessons.filter(x=>x.group===i),open=opened.has(i)
return `<button class="group" onclick="toggleGroup(${i})" aria-expanded="${open}">${icon(open?'down':'right',14)}${folder(colors[i%colors.length])}${pad(i+1)}. ${g}<small>${list.filter(x=>saved.done.includes(x.id)).length}/4</small></button>${open?`<div class="tree">${list.map(x=>`<a href="${address(x.id)}" class="${x===l&&page==='Learn'?'current':''}">${icon(saved.done.includes(x.id)?'check':'sheet',14)}${x.title}</a>`).join('')}</div>`:''}`
}).join('')}</div>
<div class="progress"><div><b>Course progress</b><span>${saved.done.length} / ${lessons.length}</span></div><progress max="${lessons.length}" value="${saved.done.length}"></progress></div>`
}
function toggleGroup(i){opened.has(i)?opened.delete(i):opened.add(i);let y=$('.chapters').scrollTop;sidebar();$('.chapters').scrollTop=y}
function route(){
let [,mode,id,s]=location.hash.split('/')
page=['path','incident'].includes(mode)?'Learning path':pages.find(p=>p.toLowerCase()===mode)||'Learn'
const item=Number(id)-1
if(page!=='Learn')id=s=undefined
l=lessons[(id||saved.id+1)-1]||lessons[0]
step=[1,2,3,4,5].includes(+s)?+s-1:id?0:saved.step||0
demo=initialDemo(l.id,step)
saved.id=l.id;saved.step=step;save()
answer=null;paused=false
opened.add(l.group)
document.body.classList.remove('menuOpen','paused')
$('dialog[open]')?.close()
header();sidebar()
document.title=(page==='Learn'?l.title:page)+' · FreeBSD Lab'
if(mode==='path')roadmap()
else if(mode==='incident')startCase(item)
else if(page==='Learn') learn()
else extras(item)
centerLesson()
window.scrollTo(0,0);main.scrollTop=0
}
function diagram(){
if(!l.id&&!step)return computer()
return `<div class="flow">${l.flow.map((label,i)=>`<button onclick="go(${l.id},${i})" class="node ${i===step?'live':i<step?'past':''}"><span>${sprite(symbol(label,i))}</span><b>${label}</b></button>`).join('')}</div>`
}
function scene(){
let cmd=l.steps[step]?.[4]
return `<div class="stage"><div class="tools"><button title="Replay animation (R)" onclick="replay()">${icon('replay')} Replay</button><button class="pause" aria-label="${paused?'Play':'Pause'} animation" onclick="pauseScene()">${icon(paused?'play':'pause')}</button><button aria-label="${$('#zoom').open?'Close':'Expand'} diagram" onclick="zoomScene()">${icon($('#zoom').open?'close':'expand')}</button></div>
<div class="visual">${diagram()}${playground()}${demo?demoTerminal(exampleFor(demo)):cmd?`<div class="console"><div>EXAMPLE · ${l.id===22&&[1,2].includes(step)?'lab.pf':'FreeBSD'}<button aria-label="Copy example" onclick="copyCode(this)">${icon('copy')}</button></div><code>${esc(cmd)}</code><pre>${esc(l.steps[step][5])}</pre></div>`:''}</div>
<div class="fig">FIG. ${pad(l.id+1)}.${step+1} &nbsp; / &nbsp; ${step===4?'Recap':l.flow[step]}</div></div>`
}
async function copyCode(el){
const code=el.closest('.console').querySelector('code')
try{await navigator.clipboard.writeText(code.textContent);el.innerHTML=icon('check')}catch{window.getSelection().selectAllChildren(code)}
}
function replay(){demo=initialDemo(l.id,step);paused=false;document.body.classList.remove('paused');document.querySelectorAll('.stage').forEach(el=>el.outerHTML=scene())}
function pauseScene(){paused=!paused;document.body.classList.toggle('paused',paused);document.querySelectorAll('.pause').forEach(b=>{b.innerHTML=icon(paused?'play':'pause');b.ariaLabel=(paused?'Play':'Pause')+' animation'})}
function zoomScene(){const z=$('#zoom');if(z.open){z.close();return}z.showModal();z.innerHTML=scene()}
function learn(){
const level=['Beginner','Beginner','Beginner','Intermediate','Intermediate','Intermediate','Advanced','Advanced'][l.group]||'Professional'
const names=[...l.steps.map(s=>s[0]),'Quiz']
main.innerHTML=`<section class="lesson"><div class="intro"><div class="crumb">${pad(l.group+1)}. ${groups[l.group]} ${icon('right',13)} Lesson ${l.id%4+1} of 4</div>
<div class="headline"><h1>${l.title}</h1><div class="badges"><span>${icon('clock',14)} ${[5,15,7,5][l.id]||[6,8,10,15][['Beginner','Intermediate','Advanced','Professional'].indexOf(level)]} min</span><span>${icon('level',14)} ${level}</span><span>${icon('steps',14)} 5 steps</span></div></div>
<p>${l.desc}</p></div>
${scene()}
<section class="timeline"><div class="row"><strong>In this lesson</strong><span>Step ${step+1} of 5</span></div><div class="track">${names.map((n,i)=>`<button onclick="go(${l.id},${i})" class="${step===i?'now':step>i?'before':''}"><b>${step>i?icon('check',15):i+1}</b>${n}</button>`).join('')}</div></section></section>
<div class="rail"><section class="guide"></section><section class="goals"><strong>${icon('target',18)} You’ll learn</strong>${(l.id?l.steps.slice(1).map(s=>s[1]):['What an operating system does','How the kernel works','What’s in the base system','Where applications live']).map((n,i)=>`<div class="${step>i+(l.id?1:0)||saved.done.includes(l.id)?'met':''}"><i>${icon('check',12)}</i>${n}</div>`).join('')}${l.id>=32?`<a href="#/incident/${Math.floor((l.id-32)/4)+1}">Try an on-call simulation →</a>`:''}<a target="_blank" rel="noopener" href="https://docs.freebsd.org/en/books/handbook/${l.book}/">FreeBSD Handbook ${icon('link',14)}</a></section></div>`
guide()
}
function guide(){
const s=l.steps[step],quiz=step===4,passed=answer===l.correct
$('.guide').innerHTML=`<div class="row"><strong>Step ${pad(step+1)} / 05</strong><label>${['Intro','Explore','Explore','Apply','Quiz'][step]}</label></div>
<div class="reading">${quiz?`<h2>${l.question}</h2>${l.answers.map((a,i)=>`<button class="choice ${a===answer?passed?'yes':'no':''}" onclick="choose(${i})">${esc(a)}</button>`).join('')}${answer?`<p role="status">${passed?'Correct! '+l.why:'Try again. Review the diagram or go back a step.'}</p>`:''}`:`<h2>${s[1]}</h2>${s[2].split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('')}<div class="idea"><strong>${icon('bulb',18)} Key idea</strong>${esc(s[3])}</div>${demo?`<details class="reference"><summary>${l.id===22&&[1,2].includes(step)?'Original lab.pf rule':'Original lesson example'}</summary><div class="console"><div>REFERENCE<button aria-label="Copy reference" onclick="copyCode(this)">${icon('copy')}</button></div><code>${esc(s[4])}</code><pre>${esc(s[5])}</pre></div></details>`:''}${l.id===1&&!step?'<a target="_blank" rel="noopener" href="https://www.freebsd.org/where/">Download FreeBSD ↗</a>':''}`}</div>
<div class="actions"><button onclick="move(-1)" ${step===0&&!l.id?'disabled':''}>${icon('back')} Back</button><button class="primary" onclick="move(1)" ${quiz&&!passed&&!saved.done.includes(l.id)?'disabled':''}>${quiz?l.id===lessons.length-1?'Review progress':'Next lesson':'Next step'} ${icon('arrow')}</button></div><div class="hint">${icon('keyboard',15)} <kbd>←</kbd><kbd>→</kbd> step <kbd>R</kbd> replay <kbd>Space</kbd> pause</div>`
}
function choose(i){answer=l.answers[i];if(answer===l.correct&&!saved.done.includes(l.id)){saved.done.push(l.id);save();sidebar();centerLesson();learn()}else guide()}
function move(delta){
if(step+delta<0){if(l.id)go(l.id-1,4)}
else if(step+delta<5)go(l.id,step+delta)
else if(saved.done.includes(l.id)){if(l.id<lessons.length-1)go(l.id+1);else location.hash='#/path'}
}
function searchCourse(){
let d=$('#searchBox')
d.innerHTML=`<div class="row">${icon('search',20)}<input placeholder="Search lessons and commands" aria-label="Search lessons and commands"><button onclick="this.closest('dialog').close()" aria-label="Close">${icon('close')}</button></div><div id="results"></div>`
d.showModal()
let input=d.querySelector('input');input.focus()
input.oninput=()=>{
const q=input.value.trim().toLowerCase()
$('#results').innerHTML=lessons.map(x=>{
let j=x.steps.findIndex(s=>s.join(' ').replaceAll('¦','|').toLowerCase().includes(q))
if(![x.title,x.desc,groups[x.group]].join(' ').toLowerCase().includes(q)&&j<0)return ''
if(x.title.toLowerCase().includes(q)||j<0)j=0
return `<a href="${address(x.id,j)}" onclick="this.closest('dialog').close()">${x.title}<small>${groups[x.group]} · ${x.steps[j][1]}</small></a>`
}).join('')||'<p>No matching lessons.</p>'
};input.oninput()
input.onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click()}
}
window.onhashchange=route
document.addEventListener('click',e=>{if(e.target.closest('.tree a, header a, .road')||e.target.closest('main'))document.body.classList.remove('menuOpen');if(e.target=== $('#searchBox'))e.target.close()})
document.addEventListener('keydown',e=>{
if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('dialog[open]'))searchCourse();return}
if(e.key==='Escape')document.body.classList.remove('menuOpen')
if(page!=='Learn'||$('#searchBox').open||e.altKey||e.ctrlKey||e.metaKey)return
if(e.target.closest('select, input'))return
if(e.key==='ArrowRight')move(1)
if(e.key==='ArrowLeft')move(-1)
if(e.key.toLowerCase()==='r')replay()
if(e.key===' '&&!e.target.closest('button')){e.preventDefault();pauseScene()}
})
route()
