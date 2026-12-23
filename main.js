const $=s=>document.querySelector(s);
const rows=[
['Sayuu','Business systems','Milk collection app','Sayuu helps milk collectors record each delivery against the right farmer. At settlement time, they can check daily quantities, review totals and print a clear PDF statement. Farmers can trace each total back to the deliveries behind it.'],
['Wi-Fi management','Automation','Hotspot management concept','We’re designing tools for Tanzanian Wi-Fi business owners to set prices, manage hourly and daily hotspot packages, and track subscriptions across access points. Comparing package sales helps owners spot demand, adjust their offers and make better use of their network capacity.'],
['ShopWA','Web','Storefront project','A mobile storefront that gives shoppers a direct route from browsing a product to starting a WhatsApp order.'],
['WhatsApp sales assistant','Automation','Concept','A sales inbox for clothing and cosmetics sellers. The proposed workflow checks stock and prices, drafts replies in Swahili or English and flags questions for the owner.'],
['MenuAR','Business systems','Prototype','A digital dining experience exploring how restaurants and hotels can present dishes and help guests choose from a menu.'],
['Smart Classroom','Business systems','Browser prototype','Teachers open a timed session and students check in with a temporary code or QR code. The project explores proximity checks for attendance.'],
['Branch inventory & POS','Business systems','Prototype','A beverage business workflow for moving stock between production and supply branches, recording sales and reviewing stock movements.'],
['SME manager','Business systems','Prototype','A PHP and MySQL application for managing business records, user profiles and staff access.'],
['Logistics intelligence','Research','Concept','A dashboard concept for comparing route costs, market conditions and transport trends.'],
];
const services=[['Websites & online stores','I build responsive sites for tour operators, restaurants and retailers, with product catalogs, enquiry forms and content management.'],['Workflow automation','I connect forms, inboxes and spreadsheets through APIs and scheduled jobs. I can automate a daily sales report, generate PDFs or route a new enquiry to your team.'],['Mobile apps & business systems','I turn paper records into mobile workflows for stock transfers, field collection, attendance and customer management.'],['Data analysis & dashboards','I clean spreadsheet exports, match payments to orders and build reports that highlight gaps for review.'],['Linux servers & IT support','I deploy applications, set up business email, monitor uptime and test backups so teams can recover their files.'],['SEO & website performance','I review page speed, search visibility and enquiry paths, then prioritize fixes and measure how visitors respond.']];
function item(title,body,label=''){return '<details'+(['Sayuu','Wi-Fi management'].includes(title)?' open':'')+'><summary><strong>'+title+'</strong>'+(label?'<small>'+label+'</small>':'')+'</summary>'+(title==='Wi-Fi management'?'<div class="wifi"><img loading="lazy" src="network.png" alt="Wireless router, access point and Ethernet cable"><p>'+body+'</p></div>':'<p>'+body+'</p>')+'</details>'}
$('#offers').innerHTML=services.map(([t,b])=>item(t,b)).join('');
let all=false;function render(){const f=$('#filter').value;let list=rows.filter(r=>f==='All categories'||r[1]===f);$('#projects').innerHTML=list.slice(0,all?list.length:5).map(([t,c,s,b])=>item(t,b,s)).join('');$('#more').hidden=list.length<=5;$('#more').style.display=list.length<=5?'none':'inline-flex';$('#more').textContent=all?'Show fewer projects':'Show all '+list.length+' projects'}
$('#more').onclick=()=>{all=!all;render();if(!all) $('.sectionhead').scrollIntoView()};$('#filter').onchange=()=>{all=false;render()};render();
const strip='<div>'+['Web Development','Automation','Mobile Apps','Data Analytics','IT Support','Business Systems'].map(t=>t+'<b><i></i><i></i><i></i><i></i></b>').join('')+'</div>';$('#track').innerHTML=strip+strip;$('#track').lastChild.setAttribute('aria-hidden','true');
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'Close':'Menu'}$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});document.onkeydown=e=>{if(e.key==='Escape')menu(false)};

const revealObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  entry.target.classList.add('arrived');
  revealObserver.unobserve(entry.target);
 }
},{rootMargin:'0px 0px -4% 0px'});
function revealSections(){
 document.querySelectorAll('.big,.featured,.sectionhead,#offers details,#projects details,#about p,#about small,.invitation>div,.signature').forEach(el=>{
  if(el.classList.contains('arrival'))return;
  if(el.matches('details,.invitation>div'))el.style.setProperty('--delay',Array.from(el.parentElement.children).indexOf(el)%4*55+'ms');
  el.classList.add('arrival');revealObserver.observe(el);
 });
}
revealSections();
new MutationObserver(revealSections).observe($('#projects'),{childList:true});
$('#year').textContent=new Date().getFullYear();

onscroll=()=>{let links=[...document.querySelectorAll('nav a')],a=links.filter(l=>$(l.hash).getBoundingClientRect().top<innerHeight*.42).pop();links.forEach(l=>l.classList.toggle('active',l===a))};

document.querySelectorAll('.showcase').forEach(box=>{
 const frame=box.querySelector('iframe'),btn=box.querySelector('.play'),scene=box.querySelector('.scene');
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,animation;
 function update(){btn.textContent=paused?'Play preview':'Pause preview';btn.setAttribute('aria-pressed',String(!paused));if(animation)paused||!visible?animation.pause():animation.play()}
 function init(){const doc=frame.contentDocument;if(!doc||!doc.body||!doc.querySelector('section'))return;
 const distance=Math.max(0,doc.body.scrollHeight-760);
 animation?.cancel();animation=doc.body.animate([{transform:'translateY(0)',offset:0},{transform:'translateY(0)',offset:.2},{transform:'translateY(-'+distance+'px)',offset:.83},{transform:'translateY(-'+distance+'px)',offset:1}],{duration:11500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});update()}
 frame.addEventListener('load',init);init();update();
 new ResizeObserver(()=>frame.style.transform='scale('+scene.clientWidth/1200+')').observe(scene);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(scene);
 btn.onclick=()=>{paused=!paused;update()};
});

// Fixed examples. No server requests or user data.
{
 const answer=document.querySelector('#ai-result');
 const choices=document.querySelectorAll('.ai-choices button');
 const samples=[
  [...answer.children].map(node=>node.textContent),
  ['Mkusanyaji akifanya kosa la lita, nani anaidhinisha marekebisho?', 'Msimamizi anaidhinisha marekebisho. Hifadhi rekodi ya awali na sababu ya mabadiliko.', 'Mwongozo wa ukusanyaji · Sehemu ya 4'],
  ['What is our travel allowance for Zanzibar?', 'The current policy only lists mainland trips. Ask finance to confirm the allowance before issuing a quote.', 'Travel policy · No Zanzibar rate listed']
 ];
 choices.forEach((button,i)=>button.addEventListener('click',()=>{
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  answer.lang=i===1?'sw':'en';
  [...answer.children].forEach((node,j)=>node.textContent=samples[i][j]);
 }));
}
