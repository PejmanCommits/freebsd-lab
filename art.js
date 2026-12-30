const paths={
book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
terminal:'M3 5H21V19H3Z M6 9L9 12L6 15M12 15H17',
lab:'M9 3H15M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
sheet:'M5 3H15L20 8V21H5ZM14 3V9H20M9 13H16M9 17H14',
search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15L21 21',
moon:'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',
sun:'M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5',
down:'M6 9L12 15L18 9',right:'M9 6L15 12L9 18',arrow:'M3 12H21M14 5L21 12L14 19',back:'M21 12H3M10 5L3 12L10 19',
clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 7V12L15 14',
level:'M4 20V16H7V20ZM11 20V11H14V20ZM18 20V5H21V20Z',
steps:'M9 6H21M9 12H21M9 18H21M3 6H4M3 12H4M3 18H4',
replay:'M4 4V10H10M4 10A8.3 8.3 0 1 1 5 17',
pause:'M8 5V19M16 5V19',play:'M6 4L19 12L6 20Z',expand:'M9 4H4V9M15 4H20V9M4 15V20H9M15 20H20V15',
bulb:'M9 17C9 13 5 13 5 9A7 7 0 0 1 19 9C19 13 15 13 15 17ZM10 21H14',
check:'M4 12L10 18L21 6',close:'M5 5L19 19M19 5L5 19',menu:'M3 6H21M3 12H21M3 18H21',
target:'M21 12a9 9 0 1 1-9-9M16 12a4 4 0 1 1-4-4M12 12L21 3M17 3V7H21',
keyboard:'M2 5H22V19H2ZM6 9H6.5M10 9H10.5M14 9H14.5M18 9H18.5M6 12H6.5M10 12H10.5M14 12H14.5M18 12H18.5M9 15H15',
panel:'M3 4H21V20H3ZM9 4V20',link:'M14 4H20V10M20 4L10 14M10 5H4V20H19V14',
copy:'M9 9H20V21H9ZM5 15H3V3H15V5'
}
function icon(n,w=16){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='pause'?3:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const beast=`<path fill="#381e23" d="M1 0h3v1h2v1h2v2h8V2h2V1h2V0h3v7h-1v3h1v7h-1v2h-2v2h-2v1h-2v1H8v-1H6v-1H4v-2H2v-2H1v-7h1V7H1Z"/>
<path fill="#b01b27" d="M2 1h2v1h2v1h1v2h10V3h2V2h2V1h1v6h-1v3h1v7h-2v2h-2v2h-3v1H9v-1H6v-2H4v-2H2v-7h1V7H2Z"/>
<path fill="#f33831" d="M2 1h1v1h2v1h1v2h2v1h7v1h2V4h2V3h2V2h1v4h-1v2h-2v2h1v5h-1v2h-2v2H8v-1H5v-2H3v-6h1V8h1V7H3V5H2Z"/>
<path fill="#ff7461" d="M4 12V9h2V7h3V6h5v1h2v2h-5v1H7v2ZM18 6V4h2v2Z"/>
<path fill="#fff6e3" d="M4 12V9h2V7h3v2H7v2H6v1ZM10 7V6h3v1ZM17 8V6h1V4h2V3h1V2h1v2h-1v1h-2v2h-1v1ZM3 3h1v2H3Z"/>`
const logo=`<svg width="32" height="32" viewBox="0 0 24 24" shape-rendering="crispEdges">${beast}</svg>`
function folder(c){return `<svg width="18" height="16" viewBox="0 0 18 16" shape-rendering="crispEdges"><path fill="${c}" stroke="#443932" d="M1 2h6l2 2h8v10H1Z"/><path stroke="#443932" d="M1 6H17"/><path stroke="white" opacity=".55" d="M2 7h14"/></svg>`}
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const star=(x,y,s,c)=>`<path class="spark" transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M4 0h2v3h1v1h3v2H7v1H6v3H4V7H3V6H0V4h3V3h1Z"/>`
function computer(screen){
return `<svg class="computer" viewBox="0 0 240 166" shape-rendering="crispEdges" aria-label="Pixel art FreeBSD workstation" role="img">
${star(26,54,1.3,'#ec6444')+star(46,27,.7,'#e3ac37')+star(194,37,1.2,'#e7a535')+star(205,81,.7,'#ea583d')+star(32,106,.65,'#efaa32')}
<path fill="#927050" opacity=".17" d="M42 130h141v4h12v5h12v11h-8v4h-45v4H31v-5H22v-8h8v-9h12Z"/>
<path fill="none" stroke="#382f31" stroke-width="2.5" d="M164 121h17v-5h12v3h4v8h-4v3h-9v8M58 123H39v-4h-8v3h-3v7h5v3h17"/>
<path fill="#30282a" d="M63 11h101v2h6v3h5v4h4v70h-3v4h-6v4h-7v6h12v3h5v4h4v17h-4v3h-7v3H47v-3h-3v-24h3v-3h18v-6h-8v-3h-3V17h3v-4h6Z"/>
<path fill="#ab9382" d="M154 14h10v2h5v3h4v3h3v66h-3v4h-7v3h-12Z"/>
${repeat(5,i=>rect(163+i*2,30,1,18,'#685750'))}
<path fill="#efdcc0" d="M59 16h4v-2h90v2h5v3h2v73h-3v3H60v-2h-3V19h2Z"/>
<path fill="#fff4db" d="M59 16h96v2H61v3h-2v69h-2V19h2Z"/>
<path fill="#c5ae97" d="M60 92h96V19h4v73h-3v3H60Z"/>
<path fill="#988371" d="M66 21h82v2h3v3h2v51h-3v3H66v-2h-3V24h3Z"/>
<path fill="#fff4d8" d="M64 77h85V24h4v54h-3v3H66v-2h-2Z"/>
<path fill="#282629" d="M69 24h76v2h4v3h2v44h-3v4H68v-2h-3V28h4Z"/>
<path fill="#39383a" d="M71 28h73v2h3v42h-3v2H71v-2h-3V31h3Z"/>
<path fill="#4a4745" d="M70 31h3v-2h35v2H95v2H84v3H74v7h-4Z"/>
${screen||`<g class="float"><g transform="translate(89 32) scale(1.55)">${beast}</g></g>`}
${repeat(23,i=>rect(68,29+i*2,79,.45,'#12121519'))}
${rect(64,85,12,4,'#887565')+rect(65,86,10,2,'#fff4d8')+rect(140,85,10,4,'#493b34')+rect(142,86,6,2,'#75cc75')}
<path fill="#af9582" d="M68 98h90v6H68Z"/>${rect(68,101,80,3,'#e6ceb2')}
<path fill="#a28b7e" d="M49 107h124v3h5v3h3v13h-4v3h-9v2H49Z"/>
${rect(47,108,117,22,'#ebd7b8')+rect(48,108,115,3,'#fff4d8')+rect(48,127,116,4,'#c2a88f')+rect(53,115,12,9,'#59483d')+rect(55,116,8,6,'#a8927d')+rect(69,118,5,3,'#56855a')+repeat(8,i=>rect(80+i*3,115,1.5,9,'#766255'))+rect(111,113,46,12,'#ba9e87')+rect(113,115,42,8,'#dbc2a8')+rect(116,117,35,3,'#332c29')+rect(143,121,7,2,'#776654')}
<path fill="#30282a" d="M42 132h114v4h3v4h3v4h3v10h-3v2H30v-2h-3v-9h3v-3h3v-3h3v-3h6Z"/>
<path fill="#f6e5c7" d="M43 134h111v4h3v4h3v4h2v7H30v-6h3v-4h4v-4h4v-3h2Z"/>
${rect(30,149,132,4,'#c4a790')+repeat(3,j=>repeat(16,i=>rect(44+i*7-j*3,136+j*4,5,3,'#796659')+rect(44+i*7-j*3,136+j*4,5,1.5,'#c3ac96')))+rect(72,144,36,3,'#847062')+rect(72,144,36,1.5,'#d7c3a9')}
<path fill="#332b2a" d="M177 133h14v3h4v4h3v10h-3v2h-22v-3h-2v-10h3v-4h3Z"/><path fill="#ecd7bb" d="M179 135h10v3h4v4h2v7h-21v-9h3v-3h2Z"/>
${rect(174,146,21,3,'#b29983')+rect(183,135,2,7,'#705e53')+rect(176,141,17,1,'#705e53')}
</svg>`
}
const sprites={
chip:['..#.#.#.#.#..','.###########.','##ggggggggg##','.#g#######g#.','##g#vvvvv#g##','.#g#vwwwv#g#.','##g#vwwvv#g##','.#g#vvvvv#g#.','##g#######g##','.#ggggggggg#.','#############','..#.#.#.#.#..'],
file:['..#######....','..#wwwww##...','..#wwwww#b#..','..#wwwww####.','..#wwwwwwww#.','..#wbbbbbb w#.','..#wwwwwwww#.','..#wbbbbwww#.','..#wwwwwwww#.','..#wbbbbbww#.','..#wwwwwwww#.','..##########.'],
disk:['..#########..','..#wwwwwww#..','. #wwwwwwwww#.','.###########.','#ccccccccccc#','#c#####ccggc#','#############','#wwwwwwwwwww#','#############','#ccccccccccc#','#c#####ccggc#','#############'],
host:['.###########.','.#wwwwwwwww#.','.#w#######w#.','.#w#ggvvv#w#.','.#w#vvggv#w#.','.#w#vvvvv#w#.','.#w#######w#.','.#ccccccggc#.','.###########.','.....#c#.....','...#######...','..#wwwwwww#..'],
folder:['.............','#####........','#yyyy#.......','#yyyy#######.','#yyyyyyyyyy#.','#############','#wwwwwwwwwww#','#yyyyyyyyyyy#','#yyyyyyyyyyy#','#yyyyyyyyyyy#','#ooooooooooo#','#############'],
network:['.....###.....','....#bbb#....','....#bwb#....','....#bbb#....','.....###.....','......#......','..#########..','..#.......#..','.###.....###.','#ggg#...#ggg#','#gwg#...#gwg#','.###.....###.'],
shield:['......#......','....##g##....','..##ggggg##..','.#ggggggggg#.','.#gggggggwg#.','.#ggggggwwg#.','.#gwwggwwgg#.','.#ggwwwwggg#.','..#ggwwggg#..','...#ggggg#...','....##g##....','......#......']
}
function sprite(name){
let rows=sprites[name],colors={'#':'#392f30',w:'#fff5dd',c:'#d6c3a9',g:'#82c898',v:'#585163',y:'#ffce69',o:'#ed9948',b:'#85bdf2'}
return '<svg viewBox="0 0 13 12" shape-rendering="crispEdges">'+rows.map((r,y)=>[...r.replaceAll(' ','')].map((c,x)=>colors[c]?rect(x,y,1,1,colors[c]):'').join('')).join('')+'</svg>'
}
function symbol(label,i){
if(/kernel|cpu|vmm|firmware|vdev|module/i.test(label))return 'chip'
if(/policy|test|verify|audit|key|limit|boundary|state|recovery/i.test(label))return 'shield'
if(/disk|pool|backup|dataset|storage|root|snapshot|source|server|target/i.test(label))return 'disk'
if(/path|directory|home|base|apps|applications|repository|userland/i.test(label))return 'folder'
if(/network|gateway|pair|route|client|link|address|port|bridge|stack|resolver|adapter/i.test(label))return 'network'
if(/file|script|report|config|rc|conf|image|iso|note/i.test(label))return 'file'
return ['host','folder','chip','host'][i]
}
