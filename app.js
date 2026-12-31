'use strict';
const CONTACT = {
  instagram:'https://www.instagram.com/haveniel_events/',
  email:'havenielconcepts@gmail.com',
  whatsapp:'2348100600110' // International number, digits only.
};
const $ = (s, parent=document) => parent.querySelector(s);
const $$ = (s, parent=document) => Array.from(parent.querySelectorAll(s));
const icon=(p,w=24)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${p}</svg>`;
const icons={
  grid:icon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',18),
  pen:icon('<path d="m3 21 4-14 9-3 4 4-3 9zM3 21l7-7M15 5l3-3 4 4-3 3"/><circle cx="12" cy="12" r="2.4"/>',19),
  heart:icon('<path d="M12 21C10 19 2 14 2 8.5a5.5 5.5 0 0 1 10-3.1 5.5 5.5 0 0 1 10 3.1C22 14 14 19 12 21Z"/>',20),
  close:icon('<path d="M5 5l14 14M19 5 5 19"/>'),
  check:icon('<path d="m4 13 5 5L20 6"/>',18),
  menu:icon('<path d="M2 8h20M6 16h16"/>'),
  previous:icon('<path d="m15 5-7 7 7 7"/>',20),
  next:icon('<path d="m9 5 7 7-7 7"/>',20),
  calendar:icon('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h2m4 0h2"/>',18),
  insta:icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.25" cy="6.8" r=".62" fill="currentColor"/>',22),
  wa:icon('<path d="M3.6 17.3A10 10 0 1 1 7 20.6L2 22z"/><path stroke="none" fill="currentColor" d="M8.3 6.6c-.8 0-1.9 1.2-1.9 2.6 0 1.2.8 2.7 2.5 4.6 1.9 2.2 4.6 3.6 6.6 3.6 1 0 2.7-.8 2.7-2.6 0-.3-.1-.4-.6-.7l-2.3-1.1c-.3-.2-.6-.2-.8.1l-1.1 1.3c-.2.3-.5.3-.9.1-1.1-.5-2.5-1.7-3.1-2.8-.2-.3-.1-.5.1-.7l.8-1c.2-.2.3-.5.1-.9L9.5 7c-.2-.4-.4-.4-1.2-.4"/>',30)
};
const styles=[
 ['Velvet','Cinematic weddings','velvet','#501928','#fff6e8','The Ligature'],
 ['Maison','Contemporary navy','royal','#0a233c','#e6eeff','The Portal'],
 ['Evergreen','Garden romance','garden','#344939','#fbf8ed','The Arbor'],
 ['Lumina','Candlelit receptions','feast','#241a12','#ecc389','The Fan'],
 ['Confetti','Colourful celebrations','birthday','#801039','#ffd6e2','The Bloom'],
 ['Edition','Monochrome editorial','mono','#161616','#f7f7f5','The Grid']
];
const photos={
 velvet:['Coral vows','A couple in burgundy wedding attire and coral beads','Weddings','Carry the red of the coral beads into the evening with wine velvet, dark foliage and amber light.',['#671628','#d35739','#6d653d']],
 royal:['Royal blue','A woman in a sculptural blue gele and gold jewellery','Weddings','Pair an entrance in royal blue with touches of gold. Leave a quiet corner near the reception for family portraits.',['#092988','#b88d46','#11203c']],
 garden:['Under the trees','A sunny garden wedding aisle with ivory flowers','Weddings','Let the trees frame the ceremony. Use light fabric overhead and keep the flowers low along the aisle so every guest can see.',['#525c35','#bdab7c','#f7f1dc']],
 feast:['A thousand lights','A reception table under chandeliers and suspended ivory flowers','Receptions','Suspend the flowers overhead to keep the table open for conversation. Let the light fall softly across each place setting.',['#70411e','#ca9545','#f2dfbd']],
 birthday:['Make a wish','A birthday dinner with sparklers and pink flowers','Parties','Bring the cake out just as the lights dip. Leave a clear path for friends to gather around the birthday guest.',['#c20465','#ff8046','#661629']],
 mono:['Just us','A newly married couple laughing on the steps','Weddings','Reserve a few minutes after the ceremony for the two of you. A staircase, a long veil and natural light do the rest.',['#151515','#9c9d9e','#efeeed']],
 family:['A new name','A mother holding a baby at a naming celebration','Family','Start with a family blessing in soft morning light. Set aside a quiet room nearby for feeding and breaks.',['#dcc499','#f3ece2','#ad8145']],
 flower:['Rio in bloom','Pink orchids and orange anthuriums on a red table','Parties','Choose one bold flower and repeat its colour in the glassware. A single long table brings everyone together.',['#df264d','#e86520','#f09ec3']],
 porcelain:['Blue hour','A blue and gold place setting with white orchids','Receptions','Bring a hint of the bridal blue to each place setting. Finish dark linen with a single white orchid and a fine gold rim.',['#141d44','#9daecd','#ecba69']],
 bride:['Ivory silk','A bride in a satin dress with calla lilies','Weddings','Allow time for a quiet bridal portrait before the guests arrive. A loose veil and a simple bouquet keep the focus on her expression.',['#e4c8a2','#9d956a','#fff9e8']],
 sketch:['The first sketch','Planning a reception around a hand-drawn seating plan and fabric swatches','Planning','Start with the people who need to sit together. Leave room for the entrances, the dance floor and a clear route to each table.',['#762431','#e1cbb2','#694a33']]
};
const archive=['A traditional wedding in red','The bride’s coral beads','A bridal portrait with a horse','A celebration in blue and gold','A royal blue gele','A family naming ceremony'];
const offerings=[
 ['Wedding planning','From the family introduction to the last dance, we map out the ceremonies, entrances and outfit changes with both families in mind.','velvet','Wedding'],
 ['Event styling','We bring fabric, flowers and light together in a colour story, then sketch a floor plan around the way your guests will move.','sketch','Event styling'],
 ['Birthdays & private parties','An intimate dinner or a room full of friends starts with the guest of honour. We plan the arrival, the toasts and the surprise.','birthday','Birthday'],
 ['Family celebrations','For naming ceremonies, showers and anniversaries, we plan around family traditions, little ones and the people travelling to be there.','family','Family celebration']
];
const slugs=styles.map(s=>s[0].toLowerCase());
const format=n=>String(n).padStart(2,'0');
const params=new URLSearchParams(location.search);
const pick=(n,max=6)=>Number.isInteger(+n)&&+n>0&&+n<=max?+n-1:null;
let design=Math.max(0,slugs.indexOf(params.get('design')));
let logo=pick(params.get('logo'))??design;
let slide=0, filter='All',galleryIds=[],choice='',draft={},saved=[],lastFocus,toastTimeout,observer;
let look=loadLook();
const editor=$('#editor');
const framed=window!==window.top&&params.get('compare')==='1';
try {saved=JSON.parse(localStorage.getItem('haveniel:saved')||'[]').filter(readKey)}catch{saved=[]}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const modal=$('#modal'),inside=$('#inside');
const instagram=(content=icons.insta)=>`<a class="instagram" target="_blank" rel="noopener noreferrer" aria-label="Haveniel Events on Instagram" href="${CONTACT.instagram}">${content}</a>`;
const btn=(act,txt,cls='')=>`<button type="button" class="${cls}" data-action="${act}">${txt}</button>`;
const nav=(id,title,cls='')=>`<a href="#${id}" data-to="${id}" class="${cls}">${title}</a>`;
const asset=path=>window.havenielMedia?.[path]||path;
const image=(id,cls='',load='lazy')=>`<img class="pic pic-${id} ${cls}" src="${asset('media/'+id+'.webp')}" alt="${photos[id][1]} · Concept image" loading="${load}" decoding="async">`;
const brand=(n=logo)=>`<img src="${asset('logos/'+(n+1)+'.svg')}" width="200" height="48" alt="Haveniel Events" class="wordmark">`;
const eyebrow=t=>`<div class="eyebrow">${t}</div>`;
const star=`<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/></svg>`;
const links=()=>[ ['home','Home'],['about','About'],['services','Services'],['gallery','Gallery'] ].map(([id,label])=>nav(id,label)).join('');
const head=()=>`<header>${nav('home',brand(),'brand')}<nav aria-label="Main navigation">${links()}</nav><div class="head-actions">${instagram()}${btn('plan','Enquire now','outline')}<button class="burger" data-action="menu" aria-label="Open menu">${icons.menu}</button></div></header>`;
const shift=(kind,idx,len)=>`<div class="steps"><button data-${kind}="-1" aria-label="Previous image">${icons.previous}</button><button data-${kind}="1" aria-label="Next image">${icons.next}</button><span class="count" aria-live="polite">${format(idx+1)}<i style="--pos:${(idx+1)/len*100}%"></i>${format(len)}</span></div>`;
const introSlides=['velvet','feast','mono'];
function hero(){
  switch(design){
    case 0:return `<section class="cover cinema" id="main" aria-label="Featured celebrations">
     <div class="scenes">${introSlides.map((s,i)=>image(s,i===slide?'front':'','eager')).join('')}</div>
     <div class="lead">
      ${eyebrow('<i></i><span>Luxury event planning &nbsp;·&nbsp; Abuja<small>, Nigeria</small></span>')}
      <h1>Unforgettable<br><em>by design.</em></h1>
      <p>From traditional weddings to intimate celebrations, we plan every detail around you.</p>
      <div class="actions">${btn('plan',icons.calendar+'Plan your event','solid')}${nav('gallery','Explore gallery','under')}</div>
     </div>
     <div class="pager">${shift('slide',slide,3)}</div>
    </section>`;
    case 1:return `<section class="cover maison" id="main">
     <div class="tailor"><div class="tiny">Abuja &nbsp; / &nbsp; Event design studio</div><h1>Made to<br><em>measure.</em></h1>
     <p>From your bridal look to the table linen, we plan with a designer’s eye.</p>
     ${nav('services','Explore our services','solid')}</div>
     <div class="fabric">${image('royal','','eager')}<button data-photo="porcelain" aria-label="Explore the blue hour table setting">${image('porcelain','','eager')}</button></div>
     <div class="swatchBar"><span>Colour story</span>${['royal','bride','birthday'].map((id,i)=>`<button data-fabric="${id}" aria-label="${photos[id][0]}" aria-pressed="${i===0}" style="--dot:${photos[id][4][0]}"></button>`).join('')} <b>Royal blue</b></div>
    </section>`;
    case 2:return `<section class="cover grove" id="main"><div class="arch">${image('garden','','eager')}</div>
    <div class="invitation">${sprig()}${eyebrow('Haveniel Events · Abuja')}<h1>A day to<br><em>call your own</em></h1><p>Garden weddings, family blessings and long lunches under the trees.</p>
    ${btn('invite','Preview your invitation','solid')}</div><div class="oval">${image('bride','','eager')}</div></section>`;
    case 3:return `<section class="cover lumi" id="main">${image('feast','','eager')}<div class="lead">${eyebrow('Abuja &nbsp; / &nbsp; Private events')}<h1>An evening<br><em>in gold</em></h1><p>A seat for everyone you love.</p>${btn('seating','Plan your tables','solid')}</div>
    <label class="dimmer">Candlelight <input type="range" min="35" max="100" value="84" aria-label="Reception brightness"> Champagne</label></section>`;
    case 4:return `<section class="cover fun" id="main"><div class="party-text">${eyebrow('Private parties · Abuja, Nigeria')}<h1>Make it<br><em>a party!</em></h1><p>Birthdays, anniversaries and every good reason to get your favourite people together.</p>
     ${btn('theme','Choose your party style','solid')}</div><div class="snapshots"><button data-photo="flower" aria-label="Explore Rio in bloom">${image('flower','','eager')}</button><button data-photo="birthday" aria-label="Explore birthday dinners">${image('birthday','','eager')}</button><div class="sticker">${star} Make<br>a wish!</div></div></section>`;
    case 5:return `<section class="cover edition" id="main"><div class="plate"><h1>The event edit</h1><div>Haveniel Events<br>Abuja, Nigeria</div></div>
     <div class="print">${image('mono','','eager')}<button class="solid" data-action="colour">View in colour</button></div>
     <div class="paperline"><strong>Weddings</strong><span>Two people, one guest list.</span>${nav('gallery','Browse the index','under')}</div></section>`;
  }
}
function sprig(){return `<svg class="sprig" viewBox="0 0 120 86" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M59 86C47 63 58 37 78 14M57 51Q46 48 39 35M55 69Q73 67 80 54M54 62Q39 56 20 60M67 30Q60 14 68 3Q75 13 67 30M77 15Q90 0 103 5Q93 18 77 15M65 34Q78 24 95 29Q87 42 65 34M51 49Q33 46 30 23Q48 26 51 49M70 63Q74 42 99 44Q89 61 70 63M44 58Q24 43 9 62Q27 68 44 58Z"/></svg>`}

const galleries=[
 ['velvet','feast','family','royal','birthday','garden'],
 ['royal','porcelain','bride','family','birthday','feast'],
 ['garden','bride','family','flower','velvet','feast'],
 ['feast','porcelain','velvet','birthday','family','royal'],
 ['birthday','flower','family','feast','royal','bride'],
 ['mono','royal','velvet','family','birthday','feast']
];
function gallery(){
 const group=galleries[design];
 const cats=['All',...new Set(group.map(id=>photos[id][2]))];
 return `<section class="band gallery" id="gallery">
  <div class="sectiontop"><div>${eyebrow('Inspiration gallery')}<h2>${['The art of <em>celebrating</em>','The lookbook','In full <em>bloom</em>','Evening studies','Party picks','The index'][design]}</h2></div>
  <div class="filters">${cats.map(c=>`<button data-filter="${c}" aria-pressed="${filter===c}">${c}</button>`).join('')}</div></div>
  <div class="tiles"></div><p class="note">AI-generated inspiration for future events. ${nav('archive','See Haveniel’s Instagram photos','under')}</p>
 </section>`;
}
function filterGallery(){
 galleryIds=galleries[design].filter(id=>filter==='All'||photos[id][2]===filter);
 $('.tiles').innerHTML=galleryIds.map(id=>`<button class="tile" data-photo="${id}"><div class="frame">${image(id)}<span class="expand">${icon('<path d="M4 9V4h5M15 4h5v5m0 6v5h-5m-6 0H4v-5"/>',19)}</span></div><div class="tilelabel"><span>${photos[id][0]}</span><small>${photos[id][2]}</small>${design===5?'<span class="browse">View story</span>':''}</div></button>`).join('');
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
}
function services(){
 const order=[[0,1,2,3],[1,0,3,2],[0,3,1,2],[1,2,0,3],[2,3,0,1],[0,1,3,2]][design];
 return `<section class="band services" id="services">
 <div class="servicepic">${image(offerings[order[0]][2])}</div><div class="servicecopy">
 ${eyebrow('Our services')}<h2>${['What we <em>plan</em>','The studio menu','For your <em>occasion</em>','At your service','The line-up','Planning services'][design]}</h2>
 ${order.map((idx,i)=>`<details name="service" data-service="${idx}" ${i===0?'open':''}><summary>${offerings[idx][0]}</summary><div><p>${offerings[idx][1]}</p><button data-offer="${idx}" class="under">Enquire about this service</button></div></details>`).join('')}</div></section>`;
}
function about(){
 return `<section class="band about" id="about"><div class="sketch">${image('sketch')}<figure><span class="founderPhoto"><img src="${asset('media/ojoma.webp')}" loading="lazy" alt="Ojoma Abu, founder of Haveniel Events"></span><figcaption>Ojoma Abu</figcaption></figure></div>
 <div class="biog">${eyebrow('Meet the founder')}<h2>Ojoma Abu</h2><p>Ojoma brings two disciplines to Haveniel Events in Abuja. As a head designer, she works with colour, proportion and texture. As a project management consultant, she knows how to get people, places and timings to line up.</p><p>That combination shapes the way we plan, from a first sketch of your reception to the moment your family walks in.</p>${btn('process','Our planning process','under')}</div></section>`;
}
const post=i=>`<span class="post" style="background-position:${i%3*50}% ${i<3?0:100}%" role="img" aria-label="${archive[i]}"></span>`;
function instagramRow(){return `<section class="band archive" id="archive"><div class="sectiontop"><h2>On Instagram</h2>${instagram(icons.insta+' @haveniel_events')}</div>
 <div class="galleryrow">${archive.map((s,i)=>`<button data-archive="${i}" aria-label="View ${s}">${post(i)}</button>`).join('')}</div></section>`}
function contact(){return `<footer id="contact"><div class="end">${eyebrow('Haveniel Events · Abuja, Nigeria')}<h2>${['Tell us your <em>vision.</em>','Let’s make a plan.','Let’s set <em>a date.</em>','Join us at the table.','Let’s celebrate!','Start a conversation.'][design]}</h2>
 ${btn('plan','Plan your event','solid')}<div class="footContacts"><a href="${whatsappURL(hello)}" target="_blank" rel="noopener noreferrer">WhatsApp &nbsp;${phoneLabel}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div></div>
 <div class="credits">${nav('home',brand(),'brand')}<div>${instagram('@haveniel_events')}${btn('credits','About this preview') }${nav('home','Back to top')}</div></div>
 </footer>`}
function signature(){return `<section class="signature">${star}<h2>Where vision meets <em>impeccable execution.</em></h2>${star}</section>`}
function partyStrip(){return `<div class="partyStrip" aria-hidden="true">${['Birthdays','Bridal showers','Anniversaries','Private dinners','Naming ceremonies'].map(s=>star+'<span>'+s+'</span>').join('')}${star}</div>`}
function processStrip(){return `<section class="band process">${eyebrow('How we work')}<div class="how">${method.map(m=>`<article><h3>${m[0]}</h3><p>${m[1]}</p></article>`).join('')}</div></section>`}
const method=[
 ['A conversation','Tell us who is coming, what you’re celebrating and which traditions belong in the day. We’ll talk through a date, guest count and budget.'],
 ['A working plan','We sketch the room, choose colours and map out the timings. Everyone involved has a clear part to play.'],
 ['The celebration','On the day, we coordinate arrivals, cues and changes of plan so you can stay at the table with your guests.']
];
function dock(){
 $('#dock').innerHTML=`<button data-action="designs" aria-label="Designs, ${design+1} of 6">${icons.grid}<b>Designs</b><span>${design+1}/6</span></button><i></i><button data-action="logos">${icons.pen}<b>Logos</b></button><i></i><button data-action="personalise" class="tune" aria-controls="editor">${icons.tune}Personalise</button><i></i><button data-action="saved" class="shortlist" aria-label="Saved designs">${icons.heart}${saved.length?`<sup>${saved.length}</sup>`:''}</button>`;
 $('#whatsapp').innerHTML=icons.wa;
 $('#whatsapp').href=whatsappURL(hello);
 $('#whatsapp').title='WhatsApp · '+phoneLabel;
 $('#whatsapp').setAttribute('aria-label','Contact Haveniel on WhatsApp at '+phoneLabel);
}
function replaceURL(){
 remember();
 if(window.havenielMedia)return;
 try{history.replaceState(null,'',lookLink(design,logo,look,location.href))}catch{}
}
function render(){
 observer?.disconnect();
 document.body.className='d'+design+(framed?' inFrame':'');
 paint();
 document.title=styles[design][0]+' · Haveniel Events, Abuja';
 const seq=[[gallery,services,about],[services,signature,gallery,about],[about,gallery,services],[processStrip,services,gallery,about],[partyStrip,gallery,services,about],[gallery,about,services]][design];
 $('#page').innerHTML=`<main id="home">${head()}${hero()}${seq.map(f=>f()).join('')}${instagramRow()}</main>${contact()}`;
 filterGallery();dock();
 $$('.services details').forEach(d=>d.addEventListener('toggle',()=>{
  if(d.open){const pic=$('.servicepic');pic.innerHTML=image(offerings[d.dataset.service][2],'appear','eager')}
 }));
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 40px 0px'});
  $$('.band').forEach(s=>{s.classList.add('reveal');observer.observe(s)});
 }
 const cover=$('.cover');
 if(design===0){
  swipe(cover,delta=>changeSlide(delta));
  $$('.scenes img').forEach((img,i)=>img.setAttribute('aria-hidden',i!==slide));
 }
 if(design===3) $('.dimmer input').oninput=e=>$('.lumi').style.setProperty('--light',e.target.value/100);
 updateNav();
}
let previousY=0;
function updateNav(){
 const h=$('header');if(!h)return;
 h.classList.toggle('scrolled',scrollY>36);
 if(!modal.open){
   if(scrollY<40 || scrollY<previousY-3)$('#dock').classList.remove('quiet');
   else if(scrollY>previousY+3)$('#dock').classList.add('quiet');
   previousY=scrollY;
 }
 let key='home',position=-Infinity;
 for(const el of $$('main>section[id]')){
  const y=el.getBoundingClientRect().top;
  if(['about','services','gallery'].includes(el.id)&&y<innerHeight*.38&&y>position){position=y;key=el.id}
 }
 $$('header nav a').forEach(a=>a.classList.toggle('active',a.dataset.to===key));
}
let ticking=false;
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{updateNav();ticking=false})}},{passive:true});
function go(where){
 close();
 const target=document.getElementById(where);
 target?.scrollIntoView({behavior:reduced.matches||look.motion==='reduced'?'instant':'smooth'});
}
function swipe(el,action){
 let x,y;
 el.addEventListener('touchstart',e=>{[x,y]=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
 el.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-y)*1.5)action(dx>0?-1:1)},{passive:true});
}
function changeSlide(by){
 slide=(slide+by+3)%3;
 $$('.scenes img').forEach((img,i)=>{img.classList.toggle('front',i===slide);img.setAttribute('aria-hidden',slide!==i)});
 $('.pager .count').innerHTML=`${format(slide+1)}<i style="--pos:${(slide+1)/3*100}%"></i>03`;
}
function toast(text){
 const el=$('#status');el.textContent=text;el.classList.add('on');
 clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>el.classList.remove('on'),2800);
}
function show(kind,title,html){
 if(!editor.hidden)endEdit(false);
 if(!modal.open)lastFocus=document.activeElement;
 modal.className=kind;
 modal.setAttribute('aria-label',title);
 inside.innerHTML=html;
 if(!modal.open)modal.showModal();
 document.body.classList.add('locked');
 modal.scrollTop=0;
 $('.close').focus({preventScroll:true});
}
function close(){if(modal.open)modal.close()}
modal.addEventListener('close',()=>{document.body.classList.remove('locked');lastFocus?.isConnected&&lastFocus.focus({preventScroll:true})});
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
$('.close').innerHTML=icons.close;
const title=(cap,txt)=>`${eyebrow(cap)}<h2 id="modalTitle">${txt}</h2>`;
const current=()=>keyOf(design,logo,look);
function setDesign(d,l=d,appearance=look){
 look=appearance;oldScroll=0;
 close();$('#dock').classList.remove('quiet');design=d;logo=l;slide=0;filter='All';replaceURL();
 window.scrollTo({top:0,behavior:'instant'});render();
}
function review(tab){
 const tabs=['designs','logos','saved'];
 const headings=['Choose a design','Pair a logo','Your shortlist'];
 const chosen=styles[design];
 const tabsUI=`<div class="reviewtabs">${tabs.map((t,i)=>`<button data-action="${t}" aria-pressed="${tab===t}">${['Designs','Logos','Saved ('+saved.length+')'][i]}</button>`).join('')}<button data-action="personalise">${icons.tune}Personalise</button></div>`;
 let view='';
 if(tab==='designs') view=`<div class="picks">${styles.map((s,i)=>`<button class="pick" data-design="${i}" aria-pressed="${design===i}"><div class="pict">${image(s[2],'','eager')}<div class="mini m${i}">${s[0]}</div>${design===i?`<span>${icons.check}</span>`:''}</div><b>${format(i+1)} &nbsp; ${s[1]}</b></button>`).join('')}</div>`;
 if(tab==='logos') view=`<div class="picks">${styles.map((s,i)=>`<button data-logo="${i}" class="pick" aria-pressed="${logo===i}"><div class="logobox" style="background:${chosen[3]}">${brand(i)}${logo===i?`<span>${icons.check}</span>`:''}</div><b>${format(i+1)} &nbsp; ${s[5]}</b></button>`).join('')}</div>
 <div class="logoActions"><a download="Haveniel-${styles[logo][5].replaceAll(' ','-')}.svg" href="${asset('logos/'+(logo+1)+'.svg')}" class="under">Download selected logo (SVG)</a>${btn('resetLogo','Use matching logo','under')}</div>`;
 if(tab==='saved') view=`${saved.length>1&&!window.havenielMedia&&!framed?btn('compareLooks',icons.grid+'Compare looks','under compareAction'):''}<div class="savedList">${saved.length?saved.map(k=>{const [d,l,settings]=readKey(k);return `<div class="savedRow"><button data-restore="${k}">${image(styles[d][2],'','eager')}<span>${format(d+1)} · ${styles[d][0]}<small>Logo ${l+1} · ${styles[l][5]}</small><small>${describeLook(d,settings)}</small></span></button><button class="under" data-copy="${k}">Copy pick</button><button data-remove="${k}" aria-label="Remove ${styles[d][0]} with logo ${l+1}">${icons.close}</button></div>`}).join(''):'<p>Personalise a design and save it here to compare your favourite looks.</p>'}</div><p class="note">Saved on this device. Copy a pick to share its settings and a link to the full preview.</p>`;
 show('studio','Design preview',`${title('Haveniel Events · Design studio',headings[tabs.indexOf(tab)])}${tabsUI}${view}<div class="reviewfoot"><div><small>Current look</small><b>${chosen[0]} &nbsp; + &nbsp; ${styles[logo][5]}</b></div>${btn('save',saved.includes(current())?icons.check+'Unsave':icons.heart+'Save look','solid')}${btn('close','View site','outline')}</div>
 <div class="feedback" role="status"></div>`);
}
function setLogo(i){
 logo=i;replaceURL();
 $$('#page .wordmark').forEach(el=>el.src=asset('logos/'+(logo+1)+'.svg'));
 close();toast(styles[design][0]+'  +  '+styles[logo][5]);
}
function toggleSave(key,editing=false){
 if(saved.includes(key))saved=saved.filter(v=>v!==key);
 else saved.unshift(key);
 let persisted=true;
 try{localStorage.setItem('haveniel:saved',JSON.stringify(saved))}catch{persisted=false}
 dock();if(editing)return persisted;
 review('saved');
 if(!persisted)$('.feedback').textContent='Storage is unavailable. Your picks will last until you leave this page.';
}
async function copyText(text){
 const fb=$('.feedback',inside);
 try{await navigator.clipboard.writeText(text);fb.textContent='Copied. Paste it into your message.'}
 catch{fb.innerHTML='<label>Copy this message<textarea readonly rows="4"></textarea></label>';const a=$('textarea',fb);a.value=text;a.focus();a.select()}
}

let lightbox=null;
function viewPhoto(id,source){
 const list=source?archive.map((_,i)=>i):galleryIds.includes(id)?galleryIds:Object.keys(photos).filter(k=>k!=='sketch');
 lightbox={list,id,source};
 const p=photos[id], name=source?archive[id]:p[0];
 const text=source?`${title('Haveniel on Instagram',name)}${instagram('View @haveniel_events')}`:`${title('AI-generated inspiration · '+p[2],name)}<div class="palette">${p[4].map(c=>`<i style="background:${c}"></i>`).join('')}</div><p>${p[3]}</p>${btn('inspired','Plan something similar','solid')}`;
 show('viewer'+(source?' fromIG':''),name,`<div class="display">${source?post(id):image(id,'','eager')}</div><div class="caption">${text}${list.length>1?shift('photochange',list.indexOf(id),list.length):''}</div>`);
 swipe($('.display'),movePhoto);
}
function movePhoto(delta){
 const {list,id,source}=lightbox;
 viewPhoto(list[(list.indexOf(id)+list.length+delta)%list.length],source)
}
const types=['Wedding','Birthday','Family celebration','Private dinner','Event styling','Other'];
let brief='';
const whatsappURL=msg=>'https://wa.me/'+CONTACT.whatsapp+'?text='+encodeURIComponent(msg);
const hello='Hello Haveniel Events, I’d like to discuss an upcoming event. Could you tell me how to get started?';
const phoneLabel='+'+CONTACT.whatsapp.replace(/^(\d{3})(\d{3})(\d{3})(\d{4})$/,'$1 $2 $3 $4');
function plan(type){
 if(type)draft.type=type;
 show('enquiry','Plan your event',`${title('Enquiries · Abuja, Nigeria','Tell us about your event')}
 <form id="brief">
 <div class="fields">
 <label>Your name<input name="name" autocomplete="name" maxlength="64" placeholder="Full name" required></label>
 <label>Occasion<select name="type" required><option value="">Select</option>${types.map(t=>`<option>${t}</option>`).join('')}</select></label>
 <label>Preferred date<input name="date" type="date"></label>
 <label>Guests<input name="guests" type="number" min="1" max="100000" placeholder="e.g. 120"></label>
 <label class="wide">Location<input name="location" maxlength="95" placeholder="City or venue, if known"></label>
 <label class="wide">Your ideas<textarea name="notes" rows="3" maxlength="600" placeholder="A tradition, a colour, a budget or anything you have in mind."></textarea></label>
 </div><p class="note">Only your name and occasion are required. Review your message before opening WhatsApp or email.</p>
 <button class="solid" type="submit">Review enquiry</button></form>`);
 const form=$('#brief');
 form.elements.date.min=today();
 Object.entries(draft).forEach(([k,v])=>form.elements[k].value=v);
 if(choice&&!form.elements.notes.value.includes(choice)) form.elements.notes.value=(form.elements.notes.value+' '+choice).trim();choice='';
 const read=()=>draft=Object.fromEntries(new FormData(form));
 form.oninput=read;read();
 form.onsubmit=e=>{
  e.preventDefault();read();const d=draft;
  if(!d.name.trim()){form.elements.name.value='';form.reportValidity();return}
  brief=['Hello Haveniel Events,','',`My name is ${d.name.trim()}. I’d like to enquire about planning an event.`,'','Occasion — '+d.type,d.date?'Date — '+new Date(d.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'Date — Flexible',d.guests?'Guests — '+d.guests:null,d.location?'Location — '+d.location:null,d.notes?'\n'+d.notes:null,'','Could you let me know your availability and the next steps?'].filter(x=>x!==null).join('\n');
  show('enquiry','Review enquiry',`${title('Haveniel Events · Abuja','Your enquiry')}<div class="message"></div><p class="note">Nothing has been sent. Continue in WhatsApp at ${phoneLabel} or email ${CONTACT.email}.</p><div class="actions"><a class="solid" href="${whatsappURL(brief)}" target="_blank" rel="noopener noreferrer">${icons.wa} WhatsApp</a><a class="outline" href="mailto:${CONTACT.email}?subject=${encodeURIComponent('Event enquiry · '+d.type)}&body=${encodeURIComponent(brief)}">Open email app</a>${btn('copyEnquiry','Copy text','under') }${btn('plan','Edit','under')}</div><div class="feedback" role="status"></div>`);
  $('.message').textContent=brief;
 }
}
function today(){const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());return now.toISOString().slice(0,10)}
function invite(){
 show('feature','Invitation preview',`${title('Garden stationery','Your invitation')}<div class="fields"><label>Names<input id="names" maxlength="40" placeholder="Dami & Tobi"></label><label>Date<input id="when" type="date" min="${today()}"></label></div><div class="cardpreview">${sprig()}<span>You are invited to celebrate</span><h3 id="couple">Dami &amp; Tobi</h3><div id="weddingDate">Save the date</div><small>Abuja, Nigeria</small></div>
 ${btn('useInvite','Discuss this invitation','solid')}`);
 $('#names').oninput=e=>$('#couple').textContent=e.target.value||'Dami & Tobi';
 $('#when').oninput=e=>$('#weddingDate').textContent=e.target.value?new Date(e.target.value+'T12:00:00').toLocaleDateString('en-GB',{dateStyle:'long'}):'Save the date';
}
function seating(){
 show('feature','Table planner',`${title('Reception planner','Seats at the table')}<div class="fields"><label>Guests<input type="number" min="1" max="3000" step="1" id="guests" value="120"></label><label>Seats per table<select id="capacity"><option>6</option><option>8</option><option selected>10</option><option>12</option></select></label></div><div class="layout" aria-live="polite"></div><p class="note">An estimate for guest seating. Final spacing depends on the venue, dance floor and service routes.</p>${btn('useTables','Add to enquiry','solid')}`);
 const compute=()=>{
  const n=+$('#guests').value,c=+$('#capacity').value,t=Math.ceil(n/c),valid=Number.isInteger(n)&&n>=1&&n<=3000;
  $('[data-action="useTables"]').disabled=!valid;
  $('.layout').innerHTML=valid?`<h3>${t} table${t===1?'':'s'}</h3><p>${t*c} seats · ${t*c-n} spare</p><div class="tableMap">${Array.from({length:Math.min(24,t)},(_,i)=>`<span>${i+1}</span>`).join('')}</div>${t>24?`<small>+ ${t-24} additional tables</small>`:''}`:'Enter a whole number between 1 and 3,000.';
 };compute();$('#guests').oninput=compute;$('#capacity').onchange=compute;
}
function theme(){
 show('feature','Party style',`${title('Your party palette','Pick a mood')}<div class="moods">${['flower','porcelain','feast'].map((id,i)=>`<button data-theme="${id}" aria-pressed="${i===0}">${image(id,'','eager')}${photos[id][0]}</button>`).join('')}</div><p id="tip">${photos.flower[3]}</p>${btn('useTheme','Plan with these colours','solid')}`);
}
const actions={
 close,compareLooks,personalise:editLook,plan:()=>plan(),designs:()=>review('designs'),logos:()=>review('logos'),saved:()=>review('saved'),save:()=>toggleSave(current()),resetLogo:()=>setLogo(design),
 menu:()=>show('menu','Navigation',`${brand()}<nav>${links()}</nav>${btn('plan','Enquire now','solid')}${instagram(icons.insta+' Instagram')}`),
 process:()=>show('feature','Our process',`${title('From idea to celebration','How we plan')}${method.map(m=>`<h3>${m[0]}</h3><p>${m[1]}</p>`).join('')}${btn('plan','Start a conversation','solid')}`),
 credits:()=>show('feature','Preview information',`${title('Six design concepts','About this preview')}<p>Haveniel Events is an Abuja event planning business founded by Ojoma Abu. The Instagram strip and founder portrait are from the supplied profile screenshots.</p><p>The large images are AI-generated style studies. The service descriptions, planning tools and design options are proposals for review. Confirm details with the studio before booking.</p><p>Selections stay on this device. The enquiry form prepares a message for WhatsApp or your email app. You choose when to send it.</p>${instagram('@haveniel_events')}`),
 inspired:()=>{const p=photos[lightbox.id];choice='I’m interested in the “'+p[0]+'” styling concept.';plan(({Weddings:'Wedding',Family:'Family celebration',Parties:'Birthday',Receptions:'Private dinner'})[p[2]])},
 copyEnquiry:()=>copyText(brief),invite,seating,theme,
 useInvite:()=>{if(!$('#when').reportValidity())return;choice='I like the garden invitation'+($('#names').value?' for '+$('#names').value:'')+'.';if($('#when').value)draft.date=$('#when').value;plan('Wedding')},
 useTables:()=>{draft.guests=$('#guests').value;choice=`I’m considering ${$('.layout h3').textContent} of ${$('#capacity').value} seats.`;plan()},
 useTheme:()=>{choice='I like the “'+photos[$('button[data-theme][aria-pressed="true"]').dataset.theme][0]+'” palette.';plan('Birthday')},
 colour:()=>{const coloured=$('.print').classList.toggle('coloured');$('.print img').outerHTML=image(coloured?'velvet':'mono','appear','eager');$('.print button').textContent=coloured?'View in monochrome':'View in colour';$('.paperline span').textContent=coloured?'Coral and wine, in the garden.':'Two people, one guest list.'}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.to){e.preventDefault();go(d.to)}
 else if(d.action)actions[d.action]?.();
 else if(d.design!=null)setDesign(+d.design);
 else if(d.logo!=null)setLogo(+d.logo);
 else if(d.restore)setDesign(...readKey(d.restore));
 else if(d.copy)copyText(reviewText(...readKey(d.copy)));
 else if(d.remove)toggleSave(d.remove);
 else if(d.slide)changeSlide(+d.slide);
 else if(d.filter){filter=d.filter;filterGallery()}
 else if(d.photo)viewPhoto(d.photo,false);
 else if(d.archive!=null)viewPhoto(+d.archive,true);
 else if(d.photochange)movePhoto(+d.photochange);
 else if(d.offer!=null)plan(offerings[+d.offer][3]);
 else if(d.theme){$$('button[data-theme]').forEach(t=>t.setAttribute('aria-pressed',t===b));$('#tip').textContent=photos[d.theme][3]}
 else if(d.fabric){
  const sec={royal:'porcelain',bride:'garden',birthday:'flower'}[d.fabric];
  $('.fabric').innerHTML=`${image(d.fabric,'appear','eager')}<button data-photo="${sec}" aria-label="Explore ${photos[sec][0]}">${image(sec,'appear','eager')}</button>`;
  $$('.swatchBar button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('.swatchBar b').textContent=photos[d.fabric][0];
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
 const delta=e.key==='ArrowLeft'?-1:1;
 if(modal.open&&modal.classList.contains('viewer'))movePhoto(delta);
 else if(!modal.open&&editor.hidden&&design===0&&scrollY<innerHeight*.6)changeSlide(delta)
 }
});
initEditor();
render();

// Give visitors to the gallery a choice first. Direct design links open straight into the site.
if (!params.has('design') && !params.has('logo') && !fields.some(k=>params.has(k)) && !location.hash) review('designs');
