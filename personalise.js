'use strict';

// Each family has a deep shade, a paper, and two complementary accents for contrast.
const families = {
  garnet:['Garnet','#34121e','#fff6ef','#8e2541','#ffb3a1'],
  harbour:['Harbour','#091f39','#f2f7ff','#154e92','#98ceff'],
  sage:['Sage','#173c32','#f4f6e9','#376846','#b4dfad'],
  honey:['Honey','#2b1c11','#fff7e4','#905017','#ffd188'],
  hibiscus:['Hibiscus','#490d32','#fff1f5','#b60d51','#ff98b9'],
  ink:['Ink','#111214','#faf9f5','#262528','#e2e1db'],
  iris:['Iris','#281943','#f6f2ff','#6841a2','#cfb3ff'],
  lagoon:['Lagoon','#012f38','#effaf6','#006b71','#75e6d0']
};
const baseFamilies=['garnet','harbour','sage','honey','hibiscus','ink'];
const displayFonts={
  original:['Original','inherit'],cormorant:['Cormorant','Corm, Georgia, serif'],
  bodoni:['Bodoni','Bodoni, Georgia, serif'],fraunces:['Fraunces','Fraunces, Georgia, serif'],
  space:['Space Grotesk','Space, Arial, sans-serif'],bebas:['Bebas Neue','Bebas, Impact, sans-serif'],
  dm:['DM Sans','DM, Arial, sans-serif']
};
const bodyFonts={dm:['DM Sans','DM, Arial, sans-serif'],space:['Space Grotesk','Space, Arial, sans-serif'],serif:['Serif','Georgia, serif']};
const choices={
  palette:['original',...Object.keys(families)],mode:['original','light','dark','auto'],
  font:Object.keys(displayFonts),body:Object.keys(bodyFonts),size:['regular','small','large'],
  buttons:['original','square','soft','pill'],photos:['natural','warm','vivid','mono'],
  motion:['full','reduced'],accent:['none']
};
const fields=Object.keys(choices);
function cleanLook(value={}){
  return Object.fromEntries(fields.map(k=>{
    const v=value[k];
    return [k,choices[k].includes(v)||(k==='accent'&&/^[a-f0-9]{6}$/.test(v))?v:choices[k][0]];
  }));
}
function keyOf(d,l,look){
  const values=fields.map(k=>look[k]);
  while(values.length&&values.at(-1)===choices[fields[values.length-1]][0])values.pop();
  return [d,l,...values].join('-');
}
function readKey(key){
  if(typeof key!=='string'||key.length>150||!/^[0-5]-[0-5](-[a-z0-9]+)*$/.test(key))return null;
  const [d,l,...parts]=key.split('-');
  const look=cleanLook(Object.fromEntries(fields.map((k,i)=>[k,parts[i]])));
  return keyOf(d,l,look)===key?[+d,+l,look]:null;
}
function loadLook(){
  if(!params.has('design')&&!params.has('logo')&&!fields.some(k=>params.has(k))){
    try{
      const previous=readKey(localStorage.getItem('haveniel:look'));
      if(previous){[design,logo]=previous;return previous[2]}
    }catch{}
  }
  return cleanLook(Object.fromEntries(params));
}
function remember(){
  try{localStorage.setItem('haveniel:look',current())}catch{}
}
function lookLink(d,l,look,base='https://johnbarsisa.github.io/haveniel-events/'){
  const url=new URL(base);
  url.search='';url.hash='';
  url.searchParams.set('design',slugs[d]);url.searchParams.set('logo',l+1);
  for(const k of fields)if(look[k]!==choices[k][0])url.searchParams.set(k,look[k]);
  return url.href;
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function describeLook(d,look){
  return [
    (families[look.palette]||families[baseFamilies[d]])[0],
    look.mode==='original'?'Original lighting':cap(look.mode)+' mode',
    look.font==='original'?displayFonts[['cormorant','bodoni','cormorant','bodoni','fraunces','bebas'][d]][0]:displayFonts[look.font][0],
    bodyFonts[look.body][0],look.size!=='regular'&&cap(look.size)+' text',look.buttons!=='original'&&cap(look.buttons)+' buttons',
    look.photos!=='natural'&&cap(look.photos)+' photos',look.motion==='reduced'&&'Reduced motion',look.accent!=='none'&&'#'+look.accent
  ].filter(Boolean).join(' · ');
}
function reviewText(d,l,look){
  return `My Haveniel pick is ${format(d+1)} ${styles[d][0]} with logo ${format(l+1)} (${styles[l][5]}).\n${describeLook(d,look)}\n${lookLink(d,l,look)}`;
}
const systemDark=matchMedia('(prefers-color-scheme: dark)');
const phoneSheet=matchMedia('(max-width: 720px)');
const rgb=hex=>hex.slice(1).match(/../g).map(s=>parseInt(s,16));
function luminance(hex){
  return rgb(hex).reduce((sum,n,i)=>{
    const v=n/255;
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  },0);
}
function mix(a,b,t){
  const values=rgb(b);
  return '#'+rgb(a).map((v,i)=>Math.round(v+(values[i]-v)*t).toString(16).padStart(2,'0')).join('');
}
// Bring even hand-picked accent colours into a readable range on each surface.
function readable(hex,bg,ink){
  const b=luminance(bg);
  let result=hex;
  for(let i=1;i<=20;i++){
    const a=luminance(result);
    if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.7)break;
    result=mix(hex,ink,i/20);
  }
  return result;
}
function paint(){
  const page=document.body, style=page.style;
  const mode=look.mode==='auto'?(systemDark.matches?'dark':'light'):look.mode;
  const changed=mode!=='original'||look.palette!=='original'||look.accent!=='none';
  const dark=mode==='dark'||(mode==='original'&&design===3);
  const heroDark=mode==='dark'||(mode==='original'&&[0,1,3].includes(design));
  const [,deep,light,rich,pastel]=families[look.palette]||families[baseFamilies[design]];
  const custom=look.accent==='none'?'':'#'+look.accent;
  const tone=isDark=>{
    const [paper,ink,accent]=isDark?[deep,light,pastel]:[light,deep,rich];
    return {paper,ink,accent:readable(custom||accent,paper,ink)};
  };
  const theme=tone(dark),hero=tone(heroDark);
  const vars={
    paper:theme.paper,ink:theme.ink,accent:theme.accent,reverse:theme.paper,
    tint:mix(theme.paper,theme.accent,dark ? .12 : .085),head:hero.ink,headbg:hero.paper,
    highlight:hero.accent,veil:hero.paper
  };
  for(const [k,v] of Object.entries(vars)){
    if(changed)style.setProperty('--'+k,v);else style.removeProperty('--'+k);
  }
  Object.assign(page.dataset,{
    theme:changed?(dark?'dark':'light'):'original',hero:changed?(heroDark?'dark':'light'):'original',
    font:look.font,photos:look.photos,motion:look.motion,size:look.size
  });
  const radius={square:'0px',soft:'12px',pill:'50px'}[look.buttons];
  if(radius)style.setProperty('--corner',radius);else style.removeProperty('--corner');
  if(look.font==='original')style.removeProperty('--title');
  else style.setProperty('--title',displayFonts[look.font][1]);
  style.setProperty('--ui',bodyFonts[look.body][1]);
  $('meta[name="theme-color"]').content=changed?hero.paper:styles[design][3];
}
systemDark.addEventListener('change',()=>{if(look.mode==='auto')paint()});


// The editor stays beside the actual site so every change is visible immediately.
function initEditor(){
  Object.assign(icons,{
    tune:icon('<path d="M3 6h8m4 0h6M3 18h3m4 0h11M3 12h13m4 0h1"/><circle cx="13" cy="6" r="2"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="12" r="2"/>',18),
    reset:icon('<path d="M3 5v6h6M3 11A9 9 0 1 1 6 18"/>',18),
    shuffle:icon('<path d="m5 21 13-13-3-3L2 18zM12 8l3 3M6 2v6M3 5h6M18 14v6M15 17h6M20 2v3m-1.5-1.5h3"/>',19),
    link:icon('<path d="m9 15 6-6M10 6l2-2c5-5 13 3 8 8l-2 2M14 18l-2 2c-5 5-13-3-8-8l2-2"/>',17),
    sun:icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',16),
    moon:icon('<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',16)
  });
  editor.addEventListener('click',e=>{
    const button=e.target.closest('button');if(!button)return;
    const d=button.dataset;
    if(d.panel){
      panel=d.panel;
      fillEditor();
      if(Math.abs(scrollY-previewY)<8&&oldScroll<innerHeight*.5)previewPosition();
      $('button[data-panel="'+panel+'"]',editor).focus({preventScroll:true});
    }else if(d.cycle){
      const next=(design+6+Number(d.cycle))%6;
      setDesign(next,logo===design?next:logo);
      fillEditor();previewPosition();
      $('[data-cycle="'+d.cycle+'"]',editor).focus({preventScroll:true});
    }else if(d.field){
      if(d.field==='logo'){
        logo=+d.value;
        $$('#page .wordmark').forEach(el=>el.src=asset('logos/'+(logo+1)+'.svg'));
      }else {
        look[d.field]=d.value;
        if(d.field==='palette')look.accent='none';
      }
      refreshLook();
    }else if(d.edit==='finish')endEdit();
    else if(d.edit==='reset'){
      look=cleanLook();logo=design;
      $$('#page .wordmark').forEach(el=>el.src=asset('logos/'+(logo+1)+'.svg'));
      refreshLook();toast('Original look restored');
    }else if(d.edit==='mix'){
      const different=(k,list=choices[k].slice(1))=>{
        const options=list.filter(name=>name!==look[k]);
        return options[Math.floor(Math.random()*options.length)];
      };
      Object.assign(look,{palette:different('palette'),mode:different('mode',['light','dark']),
        font:different('font'),buttons:different('buttons'),accent:'none'});
      refreshLook();
    }else if(d.edit==='keep'){
      const isSaved=saved.includes(current());
      const persisted=toggleSave(current(),true);
      updateEditor();
      toast(!persisted?'Saved changes for this visit only':isSaved?'Removed from shortlist':'Look saved to your shortlist');
    }else if(d.edit==='copy')copyLink();
  });
  editor.addEventListener('input',e=>{
    if(e.target.id==='accentColour'){
      look.accent=e.target.value.slice(1);refreshLook();
    }
  });
  document.addEventListener('keydown',e=>{
    if(!editor.hidden&&e.key==='Escape'&&!modal.open)endEdit();
  });
}
let panel='Colours',oldScroll=0,previewY=0,previewScale=1;
function fitPreview(){
  const space=innerWidth>960?408:350;
  previewScale=phoneSheet.matches||editor.hidden?1:(document.documentElement.clientWidth-space)/innerWidth;
  document.body.style.setProperty('--previewScale',String(previewScale));
}
addEventListener('resize',()=>{if(!editor.hidden)fitPreview()});
function previewPosition(){
  if(!phoneSheet.matches)return;
  requestAnimationFrame(()=>{
    if(editor.hidden)return;
    const heading=$('.cover h1').getBoundingClientRect();
    const room=editor.getBoundingClientRect().top;
    previewY=Math.max(0,scrollY+heading.top-Math.max(77,(room-heading.height)*.46));
    window.scrollTo({top:previewY,behavior:'instant'});
  });
}
function editLook(){
  close();
  oldScroll=scrollY;
  editor.hidden=false;
  fitPreview();
  if(!phoneSheet.matches)window.scrollTo({top:oldScroll*previewScale,behavior:'instant'});
  fillEditor();
  if(oldScroll<innerHeight*.5)previewPosition();else previewY=oldScroll;
  requestAnimationFrame(()=>$('[data-edit="finish"]',editor)?.focus({preventScroll:true}));
}
function endEdit(focus=true){
  if(editor.hidden)return;
  const fullTop=scrollY/previewScale;
  editor.hidden=true;
  fitPreview();
  if(!phoneSheet.matches)window.scrollTo({top:fullTop,behavior:'instant'});
  $('#dock').classList.remove('quiet');
  if(phoneSheet.matches&&Math.abs(previewY-scrollY)<8)window.scrollTo({top:oldScroll,behavior:'instant'});
  if(focus)$('#dock [data-action="personalise"]').focus({preventScroll:true});
}
function refreshLook(){
  paint();replaceURL();updateEditor();
}
async function copyLink(){
  const url=lookLink(design,logo,look),input=$('#manualLink');
  input.value=url;input.hidden=false;
  try{await navigator.clipboard.writeText(url);toast('Link copied with this look')}
  catch{input.focus();input.select();toast('Select and copy the link')}
}
function option(field,value,html,cls='',label=''){
  return `<button type="button" data-field="${field}" data-value="${value}" class="${cls}" ${label?'aria-label="'+label+'"':''}>${html}</button>`;
}
function group(label,content,cls=''){
  return `<section class="options ${cls}" aria-label="${label}"><strong>${label}</strong><div>${content}</div></section>`;
}
function segments(label,field,items){
  return group(label,items.map(([key,text])=>option(field,key,text)).join(''),'segments');
}
function colourPanel(){
  const modes=segments('Appearance','mode',[['original','Original'],['light',icons.sun+'Light'],['dark',icons.moon+'Dark'],['auto','Auto']]);
  const swatches=choices.palette.map(id=>{
    const [name,deep,light,rich,pastel]=families[id]||families[baseFamilies[design]];
    const stripe=`<span class="stripe">${[deep,rich,pastel,light].map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
    return option('palette',id,stripe+(id==='original'?'Original':name),'chip');
  }).join('');
  return modes+group('Palette',swatches,'swatches')+`<div class="customLine"><label for="accentColour">Custom accent</label><button type="button" data-field="accent" data-value="none">Clear</button><label class="colourPick"><input id="accentColour" type="color" aria-label="Choose an accent colour"><span></span></label></div>`;
}
function typePanel(){
  const types=Object.entries(displayFonts).map(([id,[name,font]])=>option('font',id,`<b style="font-family:${id==='original'?'var(--baseFont)':font}">Aa</b>${name}`,'typeTile')).join('');
  return group('Headings',types,'fontGrid')
    +segments('Body font','body',Object.entries(bodyFonts).map(([k,[name,f]])=>[k,`<span style="font-family:${f}">${name}</span>`]))
    +segments('Reading size','size',[['small','Small'],['regular','Regular'],['large','Large']]);
}
function detailsPanel(){
  return segments('Button shape','buttons',[['original','Original'],['square','Square'],['soft','Soft'],['pill','Pill']])
    +group('Photography',choices.photos.map(k=>option('photos',k,`<span class="effect effect-${k}">${image(styles[design][2],'','eager')}</span>${cap(k)}`)).join(''),'effects')
    +segments('Motion','motion',[['full','Full transitions'],['reduced','Reduced']]);
}
function logoPanel(){
  return group('Choose a logo',styles.map((s,i)=>option('logo',i,`<span>${brand(i)}</span>${format(i+1)} · ${s[5].replace('The ','')}`)).join(''),'logoGrid');
}
function fillEditor(){
  const panels={Colours:colourPanel,Fonts:typePanel,Details:detailsPanel,Logos:logoPanel};
  editor.style.setProperty('--baseFont',['Corm','Bodoni','Corm','Bodoni','Fraunces','Bebas'][design]);
  editor.innerHTML=`<div class="editorTop"><h2>Personalise</h2>
    <div class="cycle"><button data-cycle="-1" aria-label="Previous design">${icons.previous}</button><span>${format(design+1)} ${styles[design][0]}</span><button data-cycle="1" aria-label="Next design">${icons.next}</button></div>
    <button data-edit="finish" aria-label="Close personalisation" title="View full site">${icons.close}</button></div>
    <div class="editorTabs">${Object.keys(panels).map(tab=>`<button type="button" data-panel="${tab}" aria-pressed="${panel===tab}">${tab}</button>`).join('')}</div>
    <div class="editorContent">${panels[panel]()}</div>
    <div class="editorBottom">
      <button data-edit="reset" aria-label="Restore original design and logo" title="Reset look">${icons.reset}</button>
      <button data-edit="mix" aria-label="Surprise me with another look" title="Surprise me">${icons.shuffle}</button>
      <button data-edit="keep"></button>
      <button data-edit="copy">${icons.link}Copy link</button>
    </div><input id="manualLink" type="text" readonly hidden aria-label="Copy the link to this look">`;
  updateEditor();
}
function updateEditor(){
  if(editor.hidden)return;
  $$('[data-field]',editor).forEach(b=>{
    const k=b.dataset.field;
    if(k==='accent'){b.disabled=look.accent==='none';return}
    b.setAttribute('aria-pressed',String(k==='logo'?logo:look[k])===b.dataset.value);
  });
  const picker=$('#accentColour');
  if(picker){
    const darkHero=document.body.dataset.hero==='dark'||(document.body.dataset.hero==='original'&&[0,1,3].includes(design));
    const colour=look.accent==='none'?(families[look.palette]||families[baseFamilies[design]])[darkHero?4:3]:'#'+look.accent;
    if(picker.value!==colour)picker.value=colour;
    picker.nextElementSibling.textContent=colour.toUpperCase();
  }
  const keep=$('[data-edit=keep]',editor),isSaved=saved.includes(current());
  keep.innerHTML=isSaved?icons.check+'Saved':icons.heart+'Save look';
  keep.setAttribute('aria-pressed',isSaved);
  $('#manualLink').hidden=true;
}


// Favourites open as independent phone-width previews. No hosted form data is shared.
function compareLooks(){
  if(!saved.length||framed||window.havenielMedia)return;
  const cards=saved.map((key,i)=>{
    const [d,l,settings]=readKey(key);
    const src=lookLink(d,l,settings,location.href)+'&compare=1';
    return `<article class="lookCard">
      <div class="previewName"><div><b>${styles[d][0]} · Logo ${format(l+1)}</b><small>${describeLook(d,settings)}</small></div>
      <button data-restore="${key}" aria-label="Open look ${i+1}">Open ${icons.next}</button></div>
      <iframe loading="lazy" title="Look ${i+1} · ${styles[d][0]}" src="${src}"></iframe>
    </article>`;
  }).join('');
  show('studio comparing','Compare saved looks',`<div class="compareTop">
    <button data-action="saved">${icons.previous} Shortlist</button><h2 id="modalTitle">Compare looks</h2>
    <div><button data-move="-1" aria-label="Previous look">${icons.previous}</button><button data-move="1" aria-label="Next look">${icons.next}</button></div>
  </div><div class="comparison">${cards}</div>`);
  const strip=$('.comparison');
  function sync(){
    $('[data-move="-1"]').disabled=strip.scrollLeft<2;
    $('[data-move="1"]').disabled=strip.scrollWidth-strip.clientWidth-strip.scrollLeft<2;
  }
  $$('[data-move]').forEach(b=>b.onclick=()=>strip.scrollBy({
    left:Number(b.dataset.move)*($('.lookCard').offsetWidth+16),behavior:reduced.matches||look.motion==='reduced'?'instant':'smooth'
  }));
  strip.addEventListener('scroll',sync,{passive:true});
  sync();
}

