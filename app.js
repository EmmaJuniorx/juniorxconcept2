const $=i=>document.getElementById(i);let step='';const brief={};
function put(e){$('log').append(e);$('log').scrollTop=1e6}
function say(t,me){const p=document.createElement('p');p.textContent=t;if(me){p.className='me';put(p);return}const d=document.createElement('div');d.className='dots';d.innerHTML='<i></i><i></i><i></i>';put(d);setTimeout(()=>{d.replaceWith(p);$('log').scrollTop=1e6},500)}
function bar(n){[...$('bar').children].forEach((s,i)=>s.classList.toggle('on',i<n))}
function welcome(){const w=document.createElement('div');w.className='hi';w.innerHTML='<h4>What’s the<br>idea?</h4><p>Pick a start, or just type it.</p><div></div>';const src=['brand-design','web-development','app-development'].map(n=>`${n}.svg`);
[['A brand','Brand',src[0]],['A website','Website',src[1]],['An app','App',src[2]]].forEach(([label,s,icon])=>{const b=document.createElement('button');b.innerHTML='<img alt="" src="'+icon+'"><span>'+label+'</span>';b.onclick=()=>{w.remove();say(label,true);brief.s=s;step='idea';bar(2);opts([]);say('Good choice. Describe your idea in a sentence or two.')};w.lastChild.append(b)});put(w)}
function opts(a){$('opts').replaceChildren(...a.map(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>take(t);return b}))}
const S={Brand:/brand|logo|identity|flyer|poster|graphic|label/i,Website:/web|site|shop|store|online|sell|e-?commerce|portfolio|blog|landing/i,App:/\bapps?\b|android|booking|delivery|dashboard|platform/i,Motion:/motion|video|animat|edit|reel|intro/i,Print:/print|flyer|business card|banner|sticker|brochure|packag|shirt|invitation/i,Custom:/3d|custom|unique|something else/i};
const K=[
[/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b|how far/i,'Hey! Tell me what you want to make, or ask me anything about the studio.'],
[/how are you|how you dey/i,'I dey okay 😄 What are we building?'],
[/thank|nice one|you do well/i,'You’re welcome. Anything else on your mind?'],
[/who (are|r) (you|u)|your name|are you (a )?(bot|human|real)/i,'I’m Juniorx AI, a guided assistant, not a person. I know the studio and can draft your brief.'],
[/about|who is juniorx|what is juniorx|your company/i,'Juniorx Concept is a creative studio. We design brands and build the websites and apps that carry them.'],
[/service|what (do|can) (you|u)|offer|wetin you/i,'Design & branding, websites and apps, motion & media, printing and custom work.'],
[/price|cost|how much|charge|budget|quote/i,'Price depends on what you need, how complex it is and the quantity. Juniorx quotes each project, so send a brief.'],
[/how long|when|deadline|urgent|fast|duration|time ?line/i,'Timing depends on the scope. Put your deadline in the brief and Juniorx will confirm what’s possible.'],
[/process|how (do|does).*work|steps?\b|how to start/i,'Four steps: Discover, Define, Create, Deliver. You see the work as it takes shape.'],
[/flingo|your (product|app)|file (shar|transfer)/i,'Flingo is our file sharing product for phones and computers, live on the web and Android.'],
[/portfolio|previous|past work|sample/i,'The work shown here is Flingo, our own product. Scroll to its section to open it.'],
[/which|recommend|not sure|confus|help me choose/i,'Need to be recognised? Brand. Need to be found or sell online? Website. Need people to do something often? App.'],
[/contact|whatsapp|number|call|phone|reach/i,'WhatsApp 07016408514. Calls 08106567882.'],
[/instagram|facebook|twitter|social|\bx\b/i,'Instagram @juniorx.concept, X @juniorxconcept, Facebook Juniorx Concept.'],
[/hosting|domain/i,'Tell us if you already have a domain or hosting. We’ll confirm what your project needs.'],
[/(pay|payment|deposit|instal)/i,'Payment terms are agreed with Juniorx directly. Ask on WhatsApp.']];
const detect=t=>Object.keys(S).filter(k=>S[k].test(t));
const menu=['Build my brief','Services','Pricing','Flingo','Contact'];
function wa(){const a=document.createElement('a');a.className='wa';a.target='_blank';a.rel='noopener';a.textContent='Send on WhatsApp';a.href='https://wa.me/2347016408514?text='+encodeURIComponent(`Service: ${brief.s}\nProject: ${brief.idea}`);setTimeout(()=>put(a),550)}
function draft(s,idea){brief.s=s;brief.idea=idea;step='';bar(3);say(`Your draft brief\nService: ${s}\nIdea: ${idea}`);wa();opts(menu)}
function take(t){document.querySelector('.hi')?.remove();say(t,true);opts([]);
const found=detect(t),hits=K.filter(k=>k[0].test(t)).slice(0,2),asks=/\?|^(how|what|which|who|when|do|can|where|is)\b/i.test(t);
if(/brief|start a project|^start$/i.test(t)){step='service';bar(1);say('What should we shape?');return opts(Object.keys(S))}
if(step==='service'){const s=found[0]||'Custom';brief.s=s;step='idea';bar(2);return say(`${s} it is. Who is it for, and what should it do?`)}
if(step==='idea'&&!(asks&&hits.length))return draft(brief.s,t);
if(found.length&&!asks&&t.split(' ').length>3){brief.s=found.join(' + ');brief.idea=t;say(`That sounds like ${found.join(' and ')} work. Want me to turn it into a brief?`);return opts(['Yes, draft it','Change service'])}
if(t==='Yes, draft it')return draft(brief.s,brief.idea);
if(t==='Change service'){step='service';say('Pick the closest one.');return opts(Object.keys(S))}
if(hits.length){hits.forEach(h=>say(h[1]));if(step==='idea')say('Now, back to your idea. What should it do?');return opts(menu)}
if(found.length){brief.s=found[0];step='idea';bar(2);return say(`Yes, we handle ${found[0].toLowerCase()} work. Tell me what you have in mind.`)}
say('I don’t know that one yet. Juniorx can answer it on WhatsApp.');brief.s='Question';brief.idea=t;wa();opts(menu)}
function show(o){$('ai').hidden=!o;$('open').hidden=o;if(o&&!$('log').children.length){welcome();opts(menu)}}
const q=$('q'),tray=$('tray');
function grow(){q.style.height='auto';q.style.height=Math.min(q.scrollHeight,120)+'px';$('send').disabled=!q.value.trim();const d=detect(q.value);if(!$('mic').classList.contains('live'))$('hint').textContent=d.length?'Sounds like: '+d.join(' + '):''}
function toggleTray(o){tray.hidden=!o;$('plus').setAttribute('aria-expanded',o);$('plus').textContent=o?'×':'+'}
[['Build my brief','Build my brief'],['Help me choose','Which do I need?'],['Pricing','How much does it cost?'],['Process','How does your process work?'],['Flingo','What is Flingo?'],['Contact','Contact']].forEach(([l,t])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.onclick=()=>{toggleTray(false);take(t)};tray.append(b)});
$('plus').onclick=()=>toggleTray(tray.hidden);q.oninput=grow;q.onfocus=()=>toggleTray(false);
q.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('f').requestSubmit()}};
$('f').onsubmit=e=>{e.preventDefault();const t=q.value.trim();if(t){q.value='';grow();take(t)}};
const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(R){const mic=$('mic'),box=mic.closest('.composer');let r=null;
mic.hidden=false;mic.onclick=()=>{if(r)return r.stop();
const base=q.value.trim();let error='';r=new R();r.lang='en-NG';r.interimResults=true;r.continuous=false;
const live=o=>{box.classList.toggle('live',o);mic.classList.toggle('live',o);mic.setAttribute('aria-label',o?'Stop listening':'Speak')};
r.onresult=e=>{q.value=[base,[...e.results].map(x=>x[0].transcript).join('')].filter(Boolean).join(' ');grow();q.scrollTop=q.scrollHeight};
r.onerror=e=>{error=e.error==='not-allowed'?'Allow the microphone to use voice.':'I didn\u2019t catch that. Try again or type.'};
r.onend=()=>{live(false);r=null;grow();if(error)$('hint').textContent=error};
live(true);$('hint').textContent='Listening\u2026 tap the mic to stop';
try{r.start()}catch{error='Voice isn\u2019t available here.';r.onend()}};
$('f').addEventListener('submit',()=>r?.abort());document.querySelector('.top button').addEventListener('click',()=>r?.abort())}
const panels=[...document.querySelectorAll('.panel')],marks=[0,...panels.map(()=>0)];
let tick=()=>{let y=document.querySelector('.sec h2').getBoundingClientRect().bottom+innerHeight*.08;panels.forEach(p=>{const H=p.offsetHeight,f=Math.min(1,Math.max(0,(y-innerHeight*.45)/(innerHeight*.55)));p.style.setProperty('--f',f.toFixed(3));y+=H+innerHeight*.08})};
if(panels.length){addEventListener('scroll',tick,{passive:true});tick()}

const nav=$('nav'),menuBtn=$('menu');const openNav=o=>{nav.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=()=>openNav(!nav.classList.contains('open'));nav.onclick=e=>{if(e.target.tagName==='A')openNav(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'){openNav(false);if(!$('ai').hidden)show(false)}});
$('faqq')?.addEventListener('input',e=>{let n=0;document.querySelectorAll('.qa').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim());n+=!d.hidden});$('none').hidden=n>0});
if($('form')){const f=$('form'),pre=new URLSearchParams(location.search).get('service');if(pre)f.Service.value=pre;
f.onsubmit=e=>{e.preventDefault();const t=encodeURIComponent([...new FormData(f)].map(([k,v])=>`${k}: ${v||'-'}`).join('\n'));
if(e.submitter?.value==='mail')location.href=`mailto:samueladefowora5@gmail.com?subject=Project%20enquiry&body=${t}`;else open(`https://wa.me/2347016408514?text=${t}`,'_blank','noopener');
$('status').textContent='Press send in WhatsApp or your email app. If nothing opened, message 07016408514.'}}
if($('form')){const f=$('form');let d={};try{d=JSON.parse(localStorage.getItem('draft'))||{}}catch{}
for(const[k,v]of Object.entries(d))if(f.elements[k]&&!(k==='Service'&&new URLSearchParams(location.search).get('service')))f.elements[k].value=v;
const meter=()=>{const n=[f.elements.Name,f.elements.Contact,f.elements.Project].filter(e=>e.value.trim()).length;[...$('meter').children].forEach((s,i)=>s.classList.toggle('on',i<n))};
f.addEventListener('input',()=>{meter();try{localStorage.setItem('draft',JSON.stringify(Object.fromEntries(new FormData(f))))}catch{}});meter();
new IntersectionObserver(e=>$('open').classList.toggle('away',e[0].isIntersecting),{rootMargin:'-20% 0px'}).observe(f)}

if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.style.transitionDelay=n++*80+'ms';t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('u','in');t.style.transitionDelay=''},1200+n*80)})});
document.querySelectorAll('#faq h2,details.qa,.still,#contact h2,#form>*').forEach(x=>{x.classList.add('u');io.observe(x)});
document.querySelectorAll('details.qa').forEach(d=>d.addEventListener('toggle',()=>{const p=d.querySelector('p');if(d.open)p.animate([{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.2,0,0,1)'})}))}

/* See your name in shape */
if(document.querySelector('.hero')&&$('work')){
$('work').insertAdjacentHTML('beforebegin',`<section id="try"><h2>See your name in shape.</h2><label>Your business name<input id="bn" maxlength="24" autocomplete="organization" placeholder="Type it here"></label>
<div class="tones" role="group" aria-label="Colour"><button type="button" data-t="s" aria-pressed="true">Signal</button><button type="button" data-t="i" aria-pressed="false">Ink</button><button type="button" data-t="b" aria-pressed="false">Blush</button></div>
<div class="mocks" data-t="s"><figure><div class="m-card"><b class="nm">Your name</b></div><figcaption>Brand</figcaption></figure>
<figure><div class="m-web"><i></i><b class="nm">Your name</b><span></span><span></span><em></em></div><figcaption>Website</figcaption></figure>
<figure><div class="m-app"><u class="in">Y</u><b class="nm">Your name</b><span></span><span></span></div><figcaption>App</figcaption></figure></div>
<p>A quick sketch, not a finished design. The real one is made for you.</p><a class="btn" id="make" target="_blank" rel="noopener">Make this real</a></section>`);
const bn=$('bn'),mocks=document.querySelector('.mocks');
const paint=()=>{const n=bn.value.trim();document.querySelectorAll('.nm').forEach(e=>e.textContent=n||'Your name');mocks.querySelector('.in').textContent=[...(n||'Y')][0].toUpperCase();$('make').href='https://wa.me/2347016408514?text='+encodeURIComponent(n?`Hello Juniorx, I want a brand, website or app for ${n}.`:'Hello Juniorx, I want to start a project.')};
const stand=()=>mocks.querySelectorAll('figure').forEach((f,i)=>f.animate([{transform:'perspective(700px) rotateX(-70deg)',opacity:0},{transform:'none',opacity:1}],{duration:600,delay:i*120,fill:'backwards',easing:'cubic-bezier(.2,0,0,1)'}));
bn.oninput=paint;document.querySelectorAll('.tones button').forEach(b=>b.onclick=()=>{mocks.dataset.t=b.dataset.t;document.querySelectorAll('.tones button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!matchMedia('(prefers-reduced-motion:reduce)').matches)stand()});paint();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){stand();o.disconnect()}},{threshold:.2}).observe(mocks)}

/* fold page transition */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
const fold=document.createElement('div');fold.id='fold';fold.setAttribute('aria-hidden','true');fold.innerHTML='<i></i><i></i><i></i>';fold.hidden=true;document.body.append(fold);
const run=dir=>{fold.hidden=false;fold.className=dir};
let flag;try{flag=sessionStorage.getItem('fold');sessionStorage.removeItem('fold')}catch{}
if(flag&&!document.querySelector('.hero')){run('out');setTimeout(()=>fold.hidden=true,800)}
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
const u=new URL(a.href,location.href),same=p=>p.replace(/index\.html$/,'');
if(u.protocol!==location.protocol||u.host!==location.host||same(u.pathname)===same(location.pathname))return;
e.preventDefault();run('in');try{sessionStorage.setItem('fold','1')}catch{}setTimeout(()=>location.href=u.href,620)});
addEventListener('pageshow',e=>{if(e.persisted)fold.hidden=true})}

/* AI: memory, typo fixes, names, context, timeline, restart */
let chat=[];try{chat=JSON.parse(sessionStorage.getItem('chat'))||[]}catch{}
const keep=()=>{try{sessionStorage.setItem('chat',JSON.stringify(chat.slice(-30)))}catch{}};
for(const[t,me]of chat){const p=document.createElement('p');p.textContent=t;if(me)p.className='me';put(p)}
const sayBase=say;say=(t,me)=>{chat.push([t,me?1:0]);keep();sayBase(t,me)};
const fixes=[[/\b(webiste|websit|wbsite|web site)\b/gi,'website'],[/\b(logoo|lgo)\b/gi,'logo'],[/\b(pls|plz|abeg)\b/gi,'please'],[/\bwetin\b/gi,'what'],[/\bhw much\b/gi,'how much'],[/\bflier(s?)\b/gi,'flyer$1']];
const takeBase=take;
take=t=>{const clean=fixes.reduce((s,[a,b])=>s.replace(a,b),t);
const name=clean.match(/(?:my name is|call me)\s+([\p{L}'’-]{2,20})/iu);
const own=text=>{document.querySelector('.hi')?.remove();say(t,true);opts([]);say(text)};
if(step==='when'){brief.when=t;own('Done. Check your brief, then send it.');return finish()}
if(name){own(`Nice to meet you, ${name[1]}. What would you like to make?`);brief.name=name[1];return opts(Object.keys(S))}
if(brief.s&&brief.s!=='Question'&&step===''&&/how much|price|cost|budget/i.test(clean)&&!detect(clean).length){own(`For ${brief.s} work, the price depends on size and detail. Juniorx will quote from your brief.`);return opts(menu)}
if(/^(start over|restart|reset|clear)$/i.test(clean))return restart();
takeBase(clean)};
draft=(s,idea)=>{brief.s=s;brief.idea=idea;step='when';bar(2);say('Nice. When do you need it?');opts(['Flexible','Within a week','Within a month','In 1 to 3 months'])};
function finish(){step='';bar(3);const text=`${brief.name?`Name: ${brief.name}\n`:''}Service: ${brief.s}\nProject: ${brief.idea}\nTimeline: ${brief.when}`;say(text);
setTimeout(()=>{const row=document.createElement('div');row.className='acts';const a=document.createElement('a');a.className='wa';a.target='_blank';a.rel='noopener';a.textContent='Send on WhatsApp';a.href='https://wa.me/2347016408514?text='+encodeURIComponent(text);
const c=document.createElement('button');c.type='button';c.textContent='Copy';c.onclick=()=>navigator.clipboard?.writeText(text).then(()=>c.textContent='Copied',()=>c.textContent='Press and hold to copy');row.append(a,c);put(row);opts(['Start over','Services','Contact']);$('log').scrollTop=1e6},560)}
function restart(){chat=[];keep();step='';for(const k in brief)delete brief[k];bar(0);$('log').replaceChildren();welcome();opts(menu)}
if(chat.length)opts(menu);
const again=document.createElement('button');again.type='button';again.textContent='↻';again.setAttribute('aria-label','Start over');again.onclick=()=>setTimeout(restart,0);document.querySelector('.top button').before(again);

/* UX: progress, back to top, active link, form checks */
document.body.insertAdjacentHTML('beforeend','<div id="prog" aria-hidden="true"></div><button type="button" id="up" aria-label="Back to top" hidden>↑</button>');
const links=[...document.querySelectorAll('#nav a')];
const onScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;$('prog').style.transform=`scaleX(${max>0?scrollY/max:0})`;$('up').hidden=scrollY<innerHeight*1.5;
let now='';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)now=s.id});links.forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+now))};
addEventListener('scroll',onScroll,{passive:true});onScroll();$('up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
const contact=$('form')?.elements.Contact;
if(contact){contact.placeholder='080… or you@email.com';const check=()=>{const v=contact.value.trim();contact.setCustomValidity(!v||/^\S+@\S+\.\S+$/.test(v)||(/^[+\d\s()-]+$/.test(v)&&v.replace(/\D/g,'').length>=7)?'':'Enter a phone number or an email address.')};contact.addEventListener('input',check);check()}
