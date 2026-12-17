const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)],map=(a,f)=>a.map(f).join(''),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),move=(e,x,y,z=1,r=0)=>e.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+z+') rotate('+r+'deg)';
const paths=['M2 11L12 2 22 11M5 9V21H10V14H14V21H19V9','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21Q3 14 12 14T21 21Z','M2 7H22V21H2ZM8 7V3H16V7M2 12H22M12 10V15','M2 7L12 2 22 7 12 12ZM2 12L12 17 22 12M2 17L12 22 22 17','M12 2L21 7V17L12 22 3 17V7ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M6 3H18V9Q18 16 12 16T6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 16V21M7 21H17','M2 5H22V19H2ZM2 5L12 13 22 5','M8 6L2 12 8 18M16 6L22 12 16 18M14 3L10 21','M2 5H22V19H2ZM2 10H22M6 15H11','M3 6C3 1 21 1 21 6S3 11 3 6V18C3 23 21 23 21 18V6M3 12C3 17 21 17 21 12','M2 21H22M5 17V12M12 17V3M19 17V8','M12 2L21 6Q21 18 12 22Q3 18 3 6ZM8 11L11 14 16 8'];
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>',sections=all('section');
$('nav').innerHTML=map(sections,({id},i)=>'<a href="#'+id+'">'+icon(i)+id+'</a>');
$('#menu').onclick=()=>$('nav').classList.toggle('show');
function clock(){let t=new Date(),opt={timeZone:'Asia/Kolkata'};$('time').innerHTML=t.toLocaleDateString('en-GB',{...opt,day:'numeric',month:'short',year:'numeric'})+'<br>'+t.toLocaleTimeString('en-GB',{...opt,hour:'2-digit',minute:'2-digit'})+' IST'}clock();setInterval(clock,30000);
const nodes=[['Users','Customers',1,65,9,1],['API','REST / SOAP',7,52,17,1],['Gateway','Payments',8,78,17,1],['webMethods','Middleware',3,46,32,0],['Enterprise','Systems',2,84,33,0],['Database','Oracle',9,46,52,4],['Security','SSL / TLS',11,83,53,1],['Monitoring','Logs & alerts',10,53,68,5],['Messaging','UM',6,78,68,3]];
$('.nodes').innerHTML=map(nodes,([n,s,i,x,y,t],j)=>'<a href="#skills" data-tool="'+t+'" class="node" style="left:'+x+'%;top:'+y+'%;animation-delay:-'+j+'s">'+icon(i)+'<b>'+n+'<small>'+s+'</small></b></a>');
const projects=[
['Refund Inquiry Portal','Under 2 min','Refund checks took 1–2 business days.','I built a self-service portal that calls the gateway directly. Support teams can see Captured or Refunded status and the retrieval reference number (RRN) without contacting three external teams.','webMethods Flow · REST APIs · Bash',193,592],
['Refund Statistics Dashboard','~85–90% less time','Hourly tracking for successful, failed and pending refunds.','I grouped failures by gateway response and compared counts across hours. The team could spot stuck schedulers and delayed batch jobs before escalation, cutting refund turnaround time by about 85–90%.','Python · pandas · NumPy · Matplotlib · Oracle SQL',640,592],
['Multi-server Log Monitoring','~2 min per cycle','Centralized alerts and automated incident response.','I set up checks every five minutes across servers. A review that took 50–60 minutes now takes about two. I also automated more than ten workflows, cutting recurring manual effort by 60–70%.','Bash · cron · webMethods Flow · Dynamic Server Pages',1066,592],
['Oracle Transaction AI Dashboard','Real-time analytics','Natural-language questions about Oracle transactions.','I built a parser that turns questions into SQL and visualized transaction value, volume and failure reasons by channel, service and payment method. I tested the dashboard in a production-like environment with a 1,000-row limit and a ten-minute query timeout.','Python · Streamlit · Oracle · pandas · Plotly',640,592]];
const skillGroups=[
 ['webMethods Integration Server','I build Flow services on Software AG webMethods 9.x and 10.x for payment capture, refunds and reconciliation. I debug pipelines, trace failed service calls and check queues and topics in Universal Messaging.','My webMethods Server (MWS) · Deployer · Optimize · Insight · EAI/ESB'],
 ['REST APIs & JSON','I connect payment services over HTTPS and trace requests using transaction IDs, HTTP status codes and JSON responses. My refund portal retrieves the gateway status and retrieval reference number (RRN) in under two minutes.','HTTP/HTTPS · JSON · SSL/TLS certificates'],
 ['SOAP APIs & XML','I use WSDL definitions to map XML requests and responses in webMethods. When a payment call fails, I check the SOAP fault and compare the payload with the service logs to find where it failed.','WSDL · XML · SOAP envelopes and faults'],
 ['Messaging & secure transfers','I monitor scheduled file transfers and investigate delayed jobs and messages.','SFTP · FTP/FTPS · SMTP · File polling · Universal Messaging'],
 ['Data & automation','Oracle SQL, PL/SQL, Python, pandas, NumPy, Matplotlib, Streamlit, Plotly, Linux/Unix, Bash, cron, JavaScript and Java fundamentals.'],
 ['Production & releases','P1/P2 incident response, root cause analysis, disaster recovery, integration and smoke testing, CI/CD fundamentals, Jira, ServiceNow and BMC Remedy.']
];
$('.tools').innerHTML=map(skillGroups,([n,d,t],i)=>'<details name="toolkit" '+(!i?'open':'')+'><summary>'+n+'</summary><p>'+d+'</p>'+(t?'<small>'+t+'</small>':'')+'</details>');
const media=['media/p0.jpg','media/p1.jpg','media/p2.jpg','media/p3.jpg','media/p4.jpg','media/p5.jpg','media/p6.jpg','media/p7.jpg','media/p8.jpg'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,dialog=$('dialog'),pages=sections.map(e=>e.id),names=['Home','About','Career','Projects','Skills','Awards','Contact'];
const actors=all('.actor'),buttons=all('.gesture button'),animated=[
 ['joy',[0,1,2,2,3,3,3,3,2,2,2,1,0]],
 ['joy',[4,5,5,5,5,5,6,6,7,7,7,7,7,6,5,4]],
 ['joy',[8,9,8,10,10,10,11,11,10,10,8]],
 ['poses',[0,8,9,10,10,9,8,0,11]],
 ['poses',[0,1,2,3,2,3,2,3,2,1,0]]
];
function sprite(el,name,f,rows=3){
 const tag=name+f;
 if(el.dataset.frame===tag)return;
 el.dataset.frame=tag;el.dataset.sheet=name;
 el.style.backgroundPosition=(f%4*100/3)+'% '+Math.floor(f/4)*100/(rows-1)+'%';
}
const reactions=[];
function react(i,k){
 reactions[i]={index:k,when:performance.now()};
 const [sheet,seq]=animated[k];
 sprite(actors[i],sheet,reduced?[2,7,10,11,3][k]:seq[0]);
 if(i)buttons.forEach((b,j)=>b.classList.toggle('lit',j===k))
}
actors.forEach((el,i)=>react(i,i));
buttons.forEach((el,i)=>el.onclick=()=>react(1,i));
actors[1].onclick=()=>react(1,(reactions[1].index+1)%animated.length);
function animateActors(t){
 const i=current==='about'?1:0,a=reactions[i],dt=t-a.when;
 if(dt>5100)return react(i,(a.index+1)%animated.length);
 const [name,seq]=animated[a.index];
 sprite(actors[i],name,seq[Math.min(seq.length-1,Math.max(0,Math.floor(dt/158)))])
}
const milestones=[
['2021','Coimbatore','Engineering degree','I completed my B.E. in Electronics and Communication Engineering at Park College of Engineering and Technology.'],
['Feb 2022','Bengaluru','Joined TCS','I joined Tata Consultancy Services on 10 February 2022. My work brought together enterprise integration, Oracle SQL and production support.'],
['2022–present','STC · ePayments','Payment integration','I build webMethods Flow services and REST and SOAP integrations for capture, refunds and reconciliation. I trace failed payments across the gateway and enterprise systems.'],
['2023–2025','Bengaluru → Riyadh','12 months onsite','Jul 2023 – Jan 2024  ·  Aug 2024 – Jan 2025. I coordinated releases and incident recovery at STC headquarters. Payments ran without interruption during the 2024 iPhone launch.'],
['2025+','Delivery & reliability','Leading incident response','I coordinate P1 and P2 recovery, manage release checks and automate recurring tasks. More than ten workflows now take under three minutes each, down from 30–45 minutes.']];
const career=$('#career'),sky=$('.sky'),walker=$('.walk:not(.climber)'),jet=$('.jet');
const marks=[
 '<svg viewBox="0 0 40 40"><path d="M3 16 20 7l17 9-17 9zM10 21v8q10 7 20 0v-8M36 17v12"/></svg>',
 '<b class="tcs">tcs</b>',
 '<b class="stc">stc</b>',
 '<svg viewBox="0 0 40 40"><path d="M7 35h26M12 34 8 5h24l-4 29M10 9c6 23 14 23 20 0Z"/></svg>',
 '<svg viewBox="0 0 40 40"><path d="M20 3 35 9v10q-1 11-15 18Q6 30 5 19V9zM11 20l6 6 12-13"/></svg>'
];
$('.stops').innerHTML=map(milestones,([date],i)=>'<button data-index="'+i+'"><span class="mark">'+marks[i]+'</span>'+date+'</button>');
let stage=-1,current='',auto=false,arrived=0,lastPos=0,reverse=false;
const standing=$('.standing');
function distance(){return Math.max(1,career.offsetHeight-sky.offsetHeight)}
let travelTo=null;
function advance(t){
 const {from,to,start,duration}=travelTo;
 const q=clamp((t-start)/duration);
 scrollTo({top:from+(to-from)*(q*.65+ease(q)*.35),behavior:'instant'});
 if(q===1)travelTo=null
}
function seek(i){travelTo=null;if(i>=5)return openPage('projects');if(i<0)return openPage('about');const to=anchor(career)+i*distance()/4;
 if(reduced)return jump(to);
 travelTo={from:scrollY,to,start:performance.now(),duration:Math.min(4200,Math.max(600,Math.abs(to-scrollY)*4/distance()*2550))}
}
all('.stops button').forEach((b,i)=>b.onclick=()=>seek(i));
$('#back').onclick=()=>seek(stage-1);$('#next').onclick=()=>seek(stage+1);
const plates=all('.plate'),steps=$('.steps'),climber=$('.climber'),business=$('.business');
let lastCareer=0;
function journey(t){
 const raw=clamp((scrollY-anchor(career))/distance())*4;
 const j=Math.floor(raw),target=j+ease((raw-j-.13)/.74);
 const dt=Math.min(50,t-lastCareer);
 let p=reduced||t-lastCareer>250?target:lastPos+(target-lastPos)*(1-Math.exp(-dt/90));
 if(Math.abs(p-target)<.00035)p=target;
 lastCareer=t;
 const i=Math.round(p);
 if(i!==stage){
 stage=i;arrived=t;let [d,l,n,copy]=milestones[i];
 $('#milestone').innerHTML='<div><strong>'+d+'　 /　'+l+'</strong><h2>'+n+'</h2><p>'+copy+'</p></div>';
 all('.stops button').forEach((b,k)=>b.classList.toggle('selected',k===i));
 $('#next').textContent=i===4?'Projects →':'Next →';$('#back').textContent=i?'← Previous':'← About';
 }
 if(Math.abs(p-lastPos)>.0001)reverse=p<lastPos;
 lastPos=p;
 const fade=(a,b)=>ease((p-a)/(b-a)),pos=10+20*p;
 plates.forEach((e,k)=>{
 e.style.opacity=k?fade(k-.83,k-.17):1;
 e.style.transform='scale('+(1.06-.045*Math.max(-1,Math.min(1,p-k)))+')'
 });
 $('.line').style.width=20*p+'%';
 const elapsed=reduced?1200:Math.max(0,t-arrived-250);
 const hold=(seq,speed=170)=>seq[Math.min(seq.length-1,Math.floor(elapsed/speed))];
 const narrow=sky.clientWidth<740,base=narrow?56:70,run=(90-base)/4;
 const climb=clamp((p-3.12)/.81)*4,step=Math.floor(climb),part=climb-step;
 const rise=narrow?2.3:3.25,x=base+climb*run;
 const ground=(el,l,o,h=0)=>{
 el.style.left=l+'%';const desired=o>=.5?1:0;
 const previous=Number(el.style.opacity||0);
 el.style.opacity=reduced||Math.abs(previous-desired)<.008?desired:previous+(desired-previous)*(1-Math.exp(-dt/55));el.style.bottom=(24+h)+'%'
 };
 const suit=fade(.055,.16)*(1-fade(1.08,1.21)),travel=fade(1.08,1.21)*(1-fade(1.83,1.96));
 ground(business,pos,suit);
 sprite(business,'roles',p>.93&&p<1.12?7:[4,5,6,5][Math.floor(p*12)%4]);
 business.style.transform=reverse&&Math.abs(p-1)>.1?'scaleX(-1)':'';
 ground(walker,pos,travel);
 sprite(walker,'walk',Math.floor(p*16)%8,2);
 walker.style.transform=reverse?'scaleX(-1)':'';
 if(p<1){
 ground(standing,pos,1-fade(.055,.16));
 sprite(standing,'roles',p>.025?1:hold([0,0,1,1,2,2,3,3,3,2]));
 }else if(p<3){
 ground(standing,pos,fade(1.83,1.96)*(1-fade(2.02,2.16)));
 const typing=[8,9,8,9,8,8,9,9,8,10,10,11,11,11,11,10,10,10,10,10];
 sprite(standing,'roles',reduced?10:typing[Math.floor(elapsed/215)%typing.length]);
 }else{
 ground(standing,90,fade(3.93,4),4*rise);
 if(p<3.97)arrived=t;
 sprite(standing,'joy',hold([8,8,9,8,10,10,11,11,10,10,10,8]));
 }
 const f=clamp((p-2.03)/.97);
 ground(jet,50+20*f,fade(2.02,2.16)*(1-fade(3.02,3.14)),2+Math.sin(f*Math.PI)*(narrow?4:9));
 jet.style.transform='translateX(-50%) rotate('+(-12*Math.sin(2*Math.PI*f))+'deg) scale('+(.52+.48*ease(f*2))+')';
 steps.style.opacity=fade(3,3.15);steps.style.setProperty('--stride',run/(run*5+3)*100+'%');
 steps.style.left=(base-run*.49-1.1)+'%';steps.style.width=(run*5+3)+'%';
 steps.style.setProperty('--rise',rise+'%');
 ground(climber,x,fade(3.02,3.14)*(1-fade(3.93,4)),(step+ease((part-.34)/.66))*rise);
 sprite(climber,'stairs',Math.floor(climb*4)%8,2)
}
const more=[
['A support agent needed three external teams to confirm a single refund. The wait could stretch to two business days.','I connected a self-service search to the payment gateway through a webMethods Flow service and Bash. The response shows whether the payment was captured or refunded and returns the RRN when available.','Switch between two sample inquiries to compare the gateway response.',['Refunded','Captured']],
['Delayed jobs were hard to distinguish from ordinary changes in refund volume across MPGS and CyberSource.','I grouped gateway responses by hour and separated successful, failed and pending refunds. Comparing the two gateways helps the team spot a stalled scheduler, check the batch and decide when intervention is needed.','Switch gateways to compare twelve hourly samples.',['MPGS','CyberSource']],
['A manual review of separate application servers took 50–60 minutes per cycle.','Bash jobs summarize error counts and latest timestamps every five minutes. A webMethods service reads the shared reports and presents them in a single DSP dashboard with a controlled refresh option.','Select a server to drill into the sample errors.',['All servers','Node 01','Node 02']],
['Operators needed to compare transaction volumes, values and failures across channels without writing a query for every question.','I built a natural-language-to-SQL parser and interactive Streamlit charts. Filters cover dates, status, service, channel and payment method. I added user sessions, a 1,000-row result limit and a ten-minute query timeout, then tested in a production-like environment.','Compare sample payment channels or open the supplied design.',['All channels','Mobile','Web']]];
function preview(i,v=0){
let row=(a,b)=>'<div class="row"><span>'+a+'</span><strong>'+b+'</strong></div>',bar=a=>'<div class="bars">'+map(a,(n,j)=>'<i title="Hour '+(j+1)+' · '+n+'" style="height:'+n+'%"></i>')+'</div>';
let data=i===0?row('Transaction','DEMO-00'+(v+1))+row('Gateway status',v?'Captured':'Refunded')+row('Reference (RRN)',v?'Pending':'DEMO-781204'):
i===1?bar(v?[55,64,79,48,66,84,76,67,44,9,8,6]:[34,29,46,43,63,58,65,81,69,77,84,93])+row(v?'Pending spike':'Last hour · refunded',v?'Check scheduler':'93'):
i===2?row('API timeout',[14,9,5][v])+row('Invalid payload',[6,4,2][v])+row('Connection reset',[3,0,3][v]):
bar([[22,31,52,38,45,74,62,78,86,82,68,93],[12,16,28,20,27,44,42,50,51,52,41,56],[10,15,24,18,18,30,20,28,35,30,27,37]][v])+row('Transactions',[731,439,292][v]);
return '<div class="sample"><small>●　Sample data　 /　'+more[i][3][v]+'</small>'+data+'</div>'}
$('.cases').innerHTML=map(projects,([n,m,s],i)=>'<button class="case" data-case="'+i+'">'+preview(i)+'<div><b>'+m+'</b><h3>'+n+'</h3><p>'+s+'</p><small>View more　↗</small></div></button>');
function modal(content){$('article').innerHTML=content;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function study(i){
let [n,m,s,d,tech]=projects[i],[problem,method,hint,opts]=more[i];
modal('<label>Project 0'+(i+1)+'</label><h2>'+n+'</h2><strong>'+m+'</strong><p>'+problem+'</p><h3>What I built</h3><p>'+method+'</p><small>'+tech+'</small><p>'+hint+'</p><div class="choices">'+map(opts,(a,k)=>'<button>'+a+'</button>')+'</div><div id="demo"></div>'+(i===3?'<button id="original">View Oracle dashboard design　↗</button>':'')+'<button id="another">Next project　→</button>');
const options=all('.choices button');options.forEach((b,k)=>b.onclick=()=>{options.forEach(o=>o.classList.toggle('selected',o===b));$('#demo').innerHTML=preview(i,k);let note=[['A refund is confirmed. The agent can share the reference with the customer.','Capture is confirmed. No refund reference has been issued for this sample.'],['The latest hour shows 93 successful refunds. The failure review groups issuer timeouts separately from declined requests.','Successful refunds dropped to six in the last hour. Check the last scheduler run and the pending queue before retrying.'],['The two nodes reported 23 errors in this sample. Filter by node to isolate the source.','Nine timeouts, four invalid payloads and three connection resets. Start with the timeout logs.','Five timeouts and two invalid payloads. Compare request timestamps with Node 01.'],['The 12 periods include 439 mobile and 292 web transactions.','Mobile accounts for 60% of the sample.','Web accounts for 40% of the sample.']][i][k];$('#demo').insertAdjacentHTML('beforeend','<p>'+note+'</p>')});options[0].click();
if(i===3)$('#original').onclick=()=>{modal('<img class="large" src="'+media[8]+'" alt="Oracle transaction command center"><button id="return">← Back to project</button>');$('#return').onclick=()=>study(3)};
$('#another').onclick=()=>study((i+1)%4)}
all('.case').forEach((a,i)=>a.onclick=()=>study(i));$('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const honors=[
['Apple Products Launch 2024','STC · Applications Operations','The General Manager recognized my contribution to the launch. I checked integration readiness and monitored payment traffic with STC teams in Riyadh.'],
['Service and Commitment','TCS · 10 February 2025','Three years of service at Tata Consultancy Services, from my first day in February 2022 through two assignments in Saudi Arabia.'],
['Go-One Operations','TCS · 19 April 2024','Certificate of Appreciation for dedicated and exceptional performance on the Go-One Operations project.'],
['Star of the Month','TCS Gems · 20 June 2022','The first of my two Star of the Month awards, recognizing my contribution to the organization.'],
['Star of the Month','TCS Gems · 26 September 2022','A second Star of the Month award for my contribution, dedication and commitment.'],
['Special Initiative','TCS Gems · 27 June 2024','Recognition for taking initiative and contributing to the organization.'],
['On the Spot','TCS Gems · 26 August 2022','Recognition from TCS for outstanding contribution and dedication.'],
['Claude Certified Associate – Foundations','Anthropic · 15 December 2026','Issued to Aravinth Kumar M. Valid through 15 December 2027.']];
let award=0;
$('.film').innerHTML=map(honors,([n,date],i)=>'<button aria-label="'+n+' '+date+'"><img src="'+media[i]+'" alt=""></button>');
function selectAward(i){
award=(i+8)%8;let [n,date,detail]=honors[award],im=$('#cert');
im.src=media[award];im.alt=n+' · '+date;
if(!reduced)im.animate([{opacity:0,transform:'perspective(950px) rotateY(-26deg) scale(.84)'},{opacity:1,transform:'none'}],{duration:600,easing:'cubic-bezier(.22,.9,.31,1)'});
$('.caption').innerHTML='<label>0'+(award+1)+' / 08</label><h3>'+n+'</h3><strong>'+date+'</strong><p>'+detail+'</p><div class="actions"><button aria-label="Previous award">←</button><button id="view">View certificate</button><button aria-label="Next award">→</button></div>';
let b=all('.caption button');b[0].onclick=()=>selectAward(award-1);b[1].onclick=()=>$('#enlarge').click();b[2].onclick=()=>selectAward(award+1);
all('.film button').forEach((b,k)=>b.classList.toggle('selected',k===award))}
all('.film button').forEach((b,i)=>b.onclick=()=>selectAward(i));$('#enlarge').onclick=()=>modal('<img class="large" src="'+media[award]+'" alt="'+honors[award][0]+'">');selectAward(0);
const badges=[
 ['webMethods','webmethods',0,'media/webmethods.svg'],
 ['REST APIs','rest',1,'media/rest.svg'],
 ['SOAP APIs','soap',2,'media/soap.svg'],
 ['Python','python',4,'media/python.svg'],['Oracle','oracle',4],['JavaScript','javascript',4,'media/javascript.svg'],['Linux','linux',4],['Bash','bash',4],['Java','java',4,'media/java.svg'],['pandas','pandas',4],['NumPy','numpy',4],['Streamlit','streamlit',4],['Plotly','plotly',4],['Jira','jira',5],['JSON','json',1]];
$('.logos').innerHTML=map(badges,([name,id,t],i)=>'<button data-tool="'+t+'" style="--i:'+i+'"><span><img alt=""></span>'+name+'</button>');
all('.logos img').forEach((im,i)=>{let [,id,,local]=badges[i];im.onerror=()=>{im.onerror=null;if(local)im.src=local;else im.parentElement.innerHTML=icon(i%3+7)};im.src=local||'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'+id+'/'+id+'-original.svg'});
const skillPanels=all('.tools details');
function highlightSkills(){
 const selected=skillPanels.findIndex(d=>d.open);
 all('.logos button').forEach(b=>b.classList.toggle('chosen',Number(b.dataset.tool)===selected));
}
skillPanels.forEach(d=>d.addEventListener('toggle',highlightSkills));
highlightSkills();
function tool(k){all('.tools details').forEach((d,i)=>d.open=i===k)}
all('[data-tool]').forEach(e=>e.onclick=()=>{tool(+e.dataset.tool);if(current==='skills')$('.tools details[open]').scrollIntoView({block:'nearest'})});
const header=$('header'),links=all('nav a'),rider=$('.rider'),cable=$('.cable');
const anchor=e=>Math.max(0,e.offsetTop-header.offsetHeight);
function jump(y){scrollTo({top:y,behavior:reduced?'instant':'smooth'})}
function openPage(id,save=true){travelTo=null;
 if(!pages.includes(id))id='home';
 $('nav').classList.remove('show');
 if(save&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
 jump(anchor($('#'+id)));
}
function mark(id){
 if(current===id)return;
 let index=pages.indexOf(id);
 current=id;
 links.forEach((a,k)=>{a.classList.toggle('active',k===index);if(k===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 document.title=names[index]+' · Aravinth Kumar M';
 if(id==='home'||id==='about')react(id==='home'?0:1,0);
 if(id==='awards')selectAward(award)
}
history.scrollRestoration='manual';
onpopstate=()=>{stopStory();openPage(location.hash.slice(1),false)};
function stopStory(){auto=false;$('#stop').hidden=true}
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();stopStory();openPage(a.hash.slice(1))}));
$('#stop').onclick=stopStory;
let startTime=0;
$('#play').onclick=()=>{auto=true;$('#stop').hidden=false;startTime=performance.now()};
for(let event of ['pointerdown','wheel','touchstart','keydown'])addEventListener(event,()=>{travelTo=null;if(auto)stopStory()},{passive:true});
addEventListener('keydown',e=>{if(dialog.open)return;let d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();if(current==='awards')selectAward(award+d);else if(current==='career')seek(stage+d);else openPage(pages[(pages.indexOf(current)+d+7)%7])});
function tour(t){
 let sec=(t-startTime)/1000;
 let [h,a,c,p,s,w,z]=sections.map(anchor),end=c+distance();
 let keys=[[0,h],[2,h],[3.5,a],[7,a],[9,c],[12,c],[39,end],[42,end],[44,p],[49,p],[51,s],[55,s],[57,w],[63,w],[65,z]];
 let k=keys.findIndex(([ts])=>ts>sec);
 if(k<1){stopStory();scrollTo(0,z);return}
 let [t0,y0]=keys[k-1],[t1,y1]=keys[k],f=(sec-t0)/(t1-t0);
 scrollTo(0,y0+(y1-y0)*(k===6?f:ease(f)))
}
let ride=0,ropeTime=0,phase=0,descending=true;
function rope(t,progress){
 const dt=Math.min(50,t-ropeTime);ropeTime=t;
 const size=rider.offsetHeight,target=progress*Math.max(0,cable.clientHeight-size);
 const d=(target-ride)*(1-Math.exp(-dt/145));
 if(Math.abs(d)>.006){
 if(descending!==(d>0)){phase=0;descending=d>0}
 ride+=d;
 phase+=Math.min(dt*.013,Math.abs(d)*14/size+dt*.004);
 }else if(phase%4>.01){
 phase=Math.min(Math.ceil(phase/4)*4,phase+dt*.009);
 }
 const f=Math.floor(phase)%8;
 sprite(rider,descending?'down':'up',f,2);
 const grip=descending?[66,66,65,65,66,66,65,65]:[64,64,65,64,64,64,65,64];
 rider.style.transform='translate3d(-'+grip[f]+'%,'+ride+'px,0)';
}
function scrollFrame(t){
 const y=scrollY,H=innerHeight,max=Math.max(1,document.documentElement.scrollHeight-H),progress=clamp(y/max);
 const id=y>=max-2?'contact':sections.reduce((s,e)=>anchor(e)<=y+H*.37?e.id:s,'home');
 mark(id);
 $('#progress').style.width=progress*100+'%';
 if(current==='career'||(y>anchor(career)-H&&y<anchor(career)+career.offsetHeight))journey(t);
 if(!reduced)rope(t,progress);
}
const world=$('.world'),cv=$('canvas'),ctx=cv.getContext('2d'),sparks=Array.from({length:90},()=>[Math.random(),Math.random(),Math.random()]);
function frame(t){
 if(travelTo)advance(t);else if(auto)tour(t);
 scrollFrame(t);
 if(!reduced)animateActors(t);
 if(!reduced&&current==='home'){
 move(world,Math.sin(t*.0005)*4,Math.cos(t*.0004)*3,1.015);
if(cv.width!==world.offsetWidth||cv.height!==world.offsetHeight){cv.width=world.offsetWidth;cv.height=world.offsetHeight}
ctx.clearRect(0,0,cv.width,cv.height);ctx.shadowBlur=7;ctx.shadowColor='#29cfff';
for(let [a,b,c] of sparks){let theta=a*6.28+t*.00017*(.4+c);ctx.fillStyle='rgba(218,245,255,'+(.5+.5*Math.sin(t*.002+a*143))+')';ctx.beginPath();ctx.arc(cv.width*(.66+(.11+b*.11)*Math.cos(theta)),cv.height*(.4+(.22+b*.16)*Math.sin(theta)),1+c*1.2,0,7);ctx.fill()}}
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
