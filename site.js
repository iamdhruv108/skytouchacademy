/* Sky Touch Academy: all site extras in ONE file
   (details, director card, photos, fonts, headings, footer, admission button, Hindi/English, admin gallery) */
(function(){
var d=document;
var SOC='DASAVTAR SHIKSHA PRASARNI SAMITI',UDISE='09370208217';
var FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSeCeb6eNv11jSJKY1pO6tQunshUJlZi_-pcvQd4Qm_0Stdg1w/viewform';
var about=d.getElementById('about');
if(!about)return;

/* 0. remove leftovers of the older separate files, so nothing doubles up */
['dj-style','dj-style2','dj-style3','dj-style4','dj-font','dj-font2','fl-style','jl-style','cb-style','rb-style','tw-style','ex-style','wmk-style','wmk','scene','site-style','site-font','langbtn'].forEach(function(id){var e=d.getElementById(id);if(e)e.remove()});

/* 1. fonts and styles */
var fontLink=d.createElement('link');fontLink.id='site-font';fontLink.rel='stylesheet';
fontLink.href='https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
d.head.appendChild(fontLink);
var R=':root:root';
var css=d.createElement('style');css.id='site-style';
css.textContent=
 '.cloud{opacity:.22!important}.bub{opacity:.5}'+
 R+' body *{font-family:Poppins,Mukta,system-ui,sans-serif}'+
 R+' :is(h1,h2,h3,.btn,.logo,.stat b,.notice b,.steps b,th,.gal div,.pi,.cta a.p,.tag){font-family:"Baloo 2",Poppins,system-ui,sans-serif}'+
 R+' .logo small{font-family:Poppins,system-ui,sans-serif}'+
 'body{font-size:16px}'+
 /* menu wraps on phones instead of being cut off */
 '@media(max-width:820px){'+R+' nav{flex-wrap:wrap;overflow:visible;justify-content:space-between;gap:0 2px}'+R+' nav a{padding:6px 8px;font-size:.88rem}}'+
 /* school details */
 '#details .grid{grid-template-columns:1fr}@media(min-width:700px){#details .grid{grid-template-columns:1fr 1fr}}'+
 /* boxed headings with a dark border */
 R+' h2{display:inline-block;width:auto;max-width:100%;color:var(--navy);-webkit-text-stroke:0;background:var(--card);'+
   '-webkit-background-clip:border-box;background-clip:border-box;background-size:auto;border:3px solid var(--ol);border-radius:18px;'+
   'padding:8px 20px;margin:0 0 22px;position:relative;overflow:hidden;box-shadow:0 12px 26px rgba(8,30,60,.25);'+
   'font-size:clamp(1.3rem,5vw,1.9rem);transition:none}'+
 R+' h2::after{display:none}'+
 R+' h2::before{content:"";position:absolute;top:0;left:-70%;width:40%;height:100%;pointer-events:none;'+
   'background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);animation:sitshine 3.2s ease-in-out 1s infinite}'+
 R+' h2.on{animation:sitglow 2.8s ease-in-out infinite}'+
 ':root.js h2:not(.on){opacity:0}'+
 /* hero title: neon signboard */
 ':root:root:root:root:root .hero h1{display:inline-block;width:auto;max-width:100%;padding:10px 18px 12px;border-radius:22px;text-transform:uppercase;letter-spacing:2px;font-size:clamp(2.2rem,9.5vw,4.2rem);'+
   'color:#fff;-webkit-text-fill-color:#fff;-webkit-text-stroke:0;paint-order:normal;filter:none;'+
   'background:linear-gradient(135deg,rgba(7,22,52,.8),rgba(12,40,86,.62));background-size:auto;-webkit-background-clip:border-box;background-clip:border-box;'+
   'border:1.5px solid rgba(143,227,255,.7);box-shadow:0 0 14px rgba(47,155,224,.6),inset 0 0 18px rgba(47,155,224,.28);'+
   'text-shadow:0 0 4px #fff,0 0 12px #8fe3ff,0 0 26px #2f9be0,0 0 46px #2f9be0;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}'+
 ':root:root:root:root:root .hero h1.on{animation:up .9s both .35s,sitneon 5s linear 1.4s infinite}'+
 '@keyframes sitneon{0%,17%,22%,58%,100%{opacity:1}19%,24%{opacity:.55}60%{opacity:.82}}'+
 '@media(prefers-reduced-motion:reduce){:root:root:root:root:root .hero h1.on{animation:none}}'+
 /* typewriter: letters appear one by one */
 R+' .js h2:not(.on) .tw{clip-path:inset(0 100% 0 0)}'+
 R+' h2.on .tw{display:inline-block;animation:sittype calc(var(--n,18)*.07s) steps(var(--n,18),end) .15s both}'+
 R+' h2.adm-ed .tw{animation:none;clip-path:none}'+
 '@keyframes sittype{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}'+
 '@keyframes sitshine{0%,40%{left:-70%}100%{left:130%}}'+
 '@media(prefers-reduced-motion:reduce){'+R+' h2::before,'+R+' h2.on,'+R+' h2.on .tw,.soc-card::before,.udise-card::before,.soc-card p,#credit::before,#credit strong{animation:none}}'+
 /* language button and 3D name */
 '#langbtn{border:2px solid var(--sky);background:transparent;color:var(--navy);border-radius:20px;padding:4px 14px;font-weight:600;font-size:.9rem;cursor:pointer}'+
 '#langbtn:hover{background:var(--tint)}'+
 '.wm{display:inline-block;background:#12305a;border-radius:14px;padding:12px 18px;margin:0 0 14px;box-shadow:0 10px 24px rgba(0,0,0,.3)}'+
 R+' .wm,'+R+' .wm *{font-family:Georgia,"Times New Roman",serif;font-weight:900;letter-spacing:1px;line-height:1.2;font-size:clamp(1.1rem,5.4vw,1.7rem)}'+
 '.wm .g{color:#f0b429;text-shadow:1px 1px 0 #8a5d00,2px 2px 0 #7a5000,3px 3px 0 #6a4400,4px 6px 7px rgba(0,0,0,.55)}'+
 '.wm .s{color:#e9eef5;text-shadow:1px 1px 0 #8693a5,2px 2px 0 #748094,3px 3px 0 #636f82,4px 6px 7px rgba(0,0,0,.55)}'+
 '@keyframes sitglow{0%,100%{filter:drop-shadow(0 0 0 rgba(143,227,255,0)) drop-shadow(0 0 0 rgba(242,138,30,0));text-shadow:none}'+
   '50%{filter:drop-shadow(0 0 9px rgba(143,227,255,.95)) drop-shadow(0 0 20px rgba(242,138,30,.6));text-shadow:0 0 10px rgba(143,227,255,.9)}}'+
 '@property --sa{syntax:"<angle>";initial-value:0deg;inherits:false}'+
 '@keyframes sitspin{to{--sa:360deg}}'+
 '@keyframes sitfoil{from{background-position:120% 0}to{background-position:-120% 0}}'+
 '@keyframes sitgold{from{background-position:0 0}to{background-position:100% 0}}'+
 R+' .soc-card,'+R+' .udise-card{position:relative}'+
 '.soc-card::before,.udise-card::before,#credit::before{content:"";position:absolute;inset:-2px;border-radius:inherit;padding:2px;pointer-events:none;'+
   '-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:sitspin 4s linear infinite}'+
 '.soc-card::before{background:conic-gradient(from var(--sa),#f28a1e,#fff4cf,#2f9be0,#f28a1e)}'+
 '.udise-card::before{background:conic-gradient(from var(--sa),#8fe3ff,#ffffff,#2fb38a,#8fe3ff);animation-direction:reverse}'+
 '.soc-card p{background:linear-gradient(100deg,#10305a 0%,#10305a 38%,#f28a1e 50%,#10305a 62%,#10305a 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:sitfoil 3.6s linear infinite}'+
 '.udise-card p{letter-spacing:3px;font-variant-numeric:tabular-nums;font-size:1.3rem!important;text-shadow:0 0 12px rgba(143,227,255,.7)}'+
 '#credit{display:inline-flex;flex-direction:column;align-items:center;gap:2px;position:relative;margin-top:14px;padding:9px 24px 11px;border-radius:26px;background:linear-gradient(135deg,#0c2447,#16396b);color:#cfe3ff;box-shadow:0 8px 20px rgba(0,0,0,.35)}'+
 '#credit::before{inset:-1.5px;padding:1.5px;background:conic-gradient(from var(--sa),#f6bd2e,#ff6b8a,#8fe3ff,#2ecc71,#f6bd2e);animation-duration:5s}'+
 '#credit small{font-size:.66rem;letter-spacing:2px;text-transform:uppercase;opacity:.85}'+
 '#credit strong{font-size:1.05rem;font-weight:800;background:linear-gradient(90deg,#f6bd2e,#fff3c4,#f28a1e,#f6bd2e);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:sitgold 3s linear infinite}'+
 '#credit strong::before{content:"♥";-webkit-text-fill-color:#ff6b8a;margin-right:8px;display:inline-block;animation:sitbeat 1.6s ease-in-out infinite}'+
'@keyframes sitbeat{0%,100%{transform:scale(1)}20%{transform:scale(1.35)}40%{transform:scale(1)}}'+
 '.wm .n{color:#2ecc71;text-shadow:1px 1px 0 #0f7a3d,2px 2px 0 #0c6a34,3px 3px 0 #095a2c,4px 6px 7px rgba(0,0,0,.55)}';
d.head.appendChild(css);

/* 2. sections and photos */
function photo(box,src){
  if(!box||box.querySelector('img'))return;
  box.style.position='relative';box.style.overflow='hidden';
  var im=d.createElement('img');im.src=src;im.alt='';
  im.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  im.onerror=function(){im.remove()};
  box.appendChild(im);
}
var dirSec=d.getElementById('director');
if(!dirSec){
  dirSec=d.createElement('section');dirSec.id='director';dirSec.className='tint';
  dirSec.innerHTML='<div class="wrap"><h2 class="on">Director’s message</h2>'+
  '<div class="msg"><div class="pi" aria-hidden="true">D</div><div>'+
  '<q>Our dream is a school where every child in Jakhlaun learns with joy, values come first, and no dream feels too big. We grow every day with the trust of our parents.</q>'+
  '<b>Mr. Dinesh Vishwakarma</b><br><span style="color:var(--mute)">Director, Sky Touch Academy</span>'+
  '</div></div></div>';
  about.parentNode.insertBefore(dirSec,about);
}
function infoCard(col,t,v){return '<div class="card" style="--c:'+col+'"><h3>'+t+'</h3><p style="color:var(--ink);font-weight:700;font-size:1.05rem">'+v+'</p></div>'}
var detSec=d.getElementById('details');
if(!detSec){detSec=d.createElement('section');detSec.id='details';dirSec.parentNode.insertBefore(detSec,dirSec)}
if(detSec.querySelectorAll('.card').length!==2){
  detSec.innerHTML='<div class="wrap"><h2 class="on">School details</h2><div class="grid">'+
    infoCard('#2f9be0','Managed by',SOC)+infoCard('#f28a1e','UDISE code',UDISE)+'</div></div>';
}
detSec.querySelectorAll('.card').forEach(function(c){
  var h=c.querySelector('h3'),p=c.querySelector('p');if(!h||!p)return;
  if(/managed by/i.test(h.textContent)){c.classList.add('soc-card');if(p.textContent.trim()!==SOC)p.textContent=SOC}
  else if(/udise/i.test(h.textContent)){c.classList.add('udise-card');if(p.textContent.trim()!==UDISE)p.textContent=UDISE}
});
var udP=d.querySelector('#details .udise-card p');
if(udP&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  var rolling=false;
  var rollUdise=function(){
    if(rolling||d.querySelector('.adm-bar'))return;
    rolling=true;var t0=performance.now();
    (function step(now){
      var el=now-t0,out='';
      for(var i=0;i<UDISE.length;i++)out+=(el>600+i*130)?UDISE[i]:Math.floor(Math.random()*10);
      udP.textContent=out;
      if(el<600+UDISE.length*130+60)requestAnimationFrame(step);else{udP.textContent=UDISE;rolling=false}
    })(t0);
  };
  udP.parentNode.addEventListener('click',rollUdise);
  if('IntersectionObserver' in window){
    var ioU=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){rollUdise();ioU.disconnect()}})},{threshold:.6});
    ioU.observe(udP);
  }
}
photo(d.querySelector('#director .pi'),'director.jpg');
photo(d.querySelector('#about .pi'),'principal.jpg');

/* 3. footer: 3D name and society line */
var foot=d.querySelector('footer');
if(foot&&!d.getElementById('wm')){
  var wm=d.createElement('div');wm.id='wm';wm.className='wm';
  wm.innerHTML='<span class="g">SKY</span> <span class="s">TOUCH</span> <span class="n">ACADEMY</span>';
  var wmWrap=d.createElement('div');wmWrap.appendChild(wm);
  foot.insertBefore(wmWrap,foot.firstChild);
}
if(foot&&!d.getElementById('soc-line')){
  var socLine=d.createElement('div');socLine.id='soc-line';
  socLine.style.cssText='margin-top:6px;font-size:.9rem;opacity:.9';
  socLine.textContent='Run by '+SOC+' · UDISE Code: '+UDISE;
  var adminBtn=foot.querySelector('.adm-open');
  if(adminBtn)foot.insertBefore(socLine,adminBtn);else foot.appendChild(socLine);
}
var socLine2=d.getElementById('soc-line');
if(socLine2)socLine2.textContent='Run by '+SOC+' · UDISE Code: '+UDISE;
if(foot){
  var oldCredit=d.getElementById('credit');if(oldCredit)oldCredit.remove();
  var credit=d.createElement('div');credit.id='credit';
  credit.innerHTML='<small>Designed &amp; developed by</small><strong>Dhruv Vishwakarma</strong>';
  var adminBtn2=foot.querySelector('.adm-open');
  if(adminBtn2)foot.insertBefore(credit,adminBtn2);else foot.appendChild(credit);
}
if(!d.querySelector('meta[name="author"]')){
  var metaAuthor=d.createElement('meta');metaAuthor.name='author';metaAuthor.content='Dhruv Vishwakarma';
  d.head.appendChild(metaAuthor);
}

/* 4. admission: Apply online button (Google Form) */
var admSec=d.getElementById('admission');
if(admSec&&FORM_URL){
  var oldApply=d.getElementById('apply-online');if(oldApply)oldApply.remove();
  var leadP=admSec.querySelector('.lead');
  if(leadP&&/coming soon/i.test(leadP.textContent))
    leadP.textContent='You can apply online, or simply visit the school. Admission is simple:';
  var applyA=d.createElement('a');
  applyA.id='apply-online';applyA.className='btn';applyA.href=FORM_URL;applyA.target='_blank';applyA.rel='noopener';
  applyA.textContent='Apply online';applyA.style.margin='0 0 22px';
  var stepsEl=admSec.querySelector('.steps');
  if(stepsEl)stepsEl.parentNode.insertBefore(applyA,stepsEl);
}

/* 5. tidy list items that got a line break inside one bullet (for example after editing in Admin) */
d.querySelectorAll('.docs li').forEach(function(li){
  var parts=[],cur='';
  Array.prototype.forEach.call(li.childNodes,function(n){
    if(n.nodeType===3){cur+=n.nodeValue}
    else if(n.tagName==='BR'){parts.push(cur);cur=''}
    else if(n.tagName==='DIV'){if(cur){parts.push(cur);cur=''}parts.push(n.textContent)}
    else{cur+=n.textContent}
  });
  parts.push(cur);
  parts=parts.map(function(t){return t.trim()}).filter(Boolean);
  if(parts.length>1){
    li.textContent=parts[0];var prev=li;
    parts.slice(1).forEach(function(t){var x=d.createElement('li');x.textContent=t;prev.parentNode.insertBefore(x,prev.nextSibling);prev=x});
  }
});

/* 6. typewriter headings: wrap the heading text so only the letters are revealed */
d.querySelectorAll('h2').forEach(function(h){
  if(h.querySelector('.tw')||h.children.length)return;
  var t=h.textContent;if(!t.trim())return;
  var s=d.createElement('span');s.className='tw';s.textContent=t;
  s.style.setProperty('--n',Math.max(6,t.trim().length));
  h.textContent='';h.appendChild(s);
});

/* ---- Hindi dictionary (English text -> Hindi text) ---- */
var HI={
'Home':'होम','Designed & developed by':'डिज़ाइन एवं निर्माण','Dhruv Vishwakarma':'ध्रुव विश्वकर्मा',
'Jakhlaun, Lalitpur':'जाखलौन, ललितपुर','About':'परिचय','Academics':'पढ़ाई','Admission':'प्रवेश','Activities':'गतिविधियाँ','Gallery':'गैलरी','Contact':'संपर्क',
'Admissions open':'प्रवेश जारी हैं',
'Helping every child in Jakhlaun learn with confidence and reach for the sky.':'जाखलौन के हर बच्चे को आत्मविश्वास से सीखने और आसमान छूने में मदद।',
'How to apply':'आवेदन कैसे करें','Call 9125125471':'कॉल करें 9125125471',
'Students':'विद्यार्थी','Teachers':'शिक्षक','Established':'स्थापना','Classes':'कक्षाएँ','Nur–8':'नर्सरी–8',
'School details':'विद्यालय की जानकारी','Managed by':'संचालक संस्था','UDISE code':'यू-डाइस कोड',
'Director’s message':'निदेशक का संदेश',
'Our dream is a school where every child in Jakhlaun learns with joy, values come first, and no dream feels too big. We grow every day with the trust of our parents.':'हमारा सपना ऐसा विद्यालय है जहाँ जाखलौन का हर बच्चा खुशी से सीखे, संस्कार सबसे पहले हों और कोई सपना बड़ा न लगे। अभिभावकों के भरोसे के साथ हम हर दिन आगे बढ़ रहे हैं।',
'Mr. Dinesh Vishwakarma':'श्री दिनेश विश्वकर्मा','Director, Sky Touch Academy':'निदेशक, स्काई टच एकेडमी',
'Principal’s message':'प्रधानाचार्य का संदेश',
'We want every child to learn well and grow into a good person. Here, students are free to ask questions, play and move ahead.':'हम चाहते हैं कि हर बच्चा अच्छी पढ़ाई के साथ एक अच्छा इंसान बने। यहाँ बच्चों को सवाल पूछने, खेलने और आगे बढ़ने की पूरी आज़ादी है।',
'Principal, Sky Touch Academy':'प्रधानाचार्य, स्काई टच एकेडमी',
'Latest notices':'नवीनतम सूचनाएँ','New session':'नया सत्र',
'Admissions for the new session are open.':'नए सत्र के लिए प्रवेश खुले हैं।','Admissions for the new session are closed.':'नए सत्र के लिए प्रवेश बंद हैं।',
'Annual day':'वार्षिकोत्सव','Preparations have started. Details soon.':'तैयारियाँ शुरू हो गई हैं। जल्द ही जानकारी दी जाएगी।',
'Parent meeting':'अभिभावक बैठक','Parent-teacher meeting this Saturday.':'इस शनिवार अभिभावक-शिक्षक बैठक है।',
'New notice.':'नई सूचना','Half yearly Examination are conducted soon.':'अर्धवार्षिक परीक्षा जल्द ही होगी।',
'A balanced curriculum that builds strong basics and prepares students for the next stage.':'संतुलित पाठ्यक्रम जो मज़बूत बुनियाद बनाता है और विद्यार्थियों को अगले चरण के लिए तैयार करता है।',
'Pre-primary (Nursery)':'प्री-प्राइमरी (नर्सरी)','Early learning through play, rhymes and activities.':'खेल, कविताओं और गतिविधियों के ज़रिए शुरुआती सीख।',
'Primary (1–5)':'प्राथमिक (1–5)','Hindi, English, Maths, EVS, Computer and Art.':'हिंदी, अंग्रेज़ी, गणित, पर्यावरण अध्ययन, कंप्यूटर और कला।',
'Upper Primary (6–8)':'उच्च प्राथमिक (6–8)','Science, Social Science, Sanskrit and languages.':'विज्ञान, सामाजिक विज्ञान, संस्कृत और भाषाएँ।',
'Exam':'परीक्षा','Month':'महीना','Quarterly / Test':'त्रैमासिक / टेस्ट','August':'अगस्त','Nursery–8':'नर्सरी–8','Half-yearly':'अर्धवार्षिक','November':'नवंबर','Annual / Final':'वार्षिक / फ़ाइनल','March':'मार्च',
'Online form is coming soon. For now, admission is simple:':'ऑनलाइन फ़ॉर्म जल्द आ रहा है। अभी प्रवेश बहुत आसान है:',
'You can apply online, or simply visit the school. Admission is simple:':'आप ऑनलाइन आवेदन कर सकते हैं या सीधे विद्यालय आ सकते हैं। प्रवेश बहुत आसान है:',
'Apply online':'ऑनलाइन आवेदन करें',
'Visit or call':'आएँ या फ़ोन करें','Meet the school office and choose a class.':'विद्यालय कार्यालय में मिलें और कक्षा चुनें।',
'Submit documents':'दस्तावेज़ जमा करें','Bring the documents listed below.':'नीचे दिए गए दस्तावेज़ साथ लाएँ।',
'Confirm seat':'सीट पक्की करें','Complete the formalities and join.':'औपचारिकताएँ पूरी करें और दाख़िला लें।',
'Documents needed':'ज़रूरी दस्तावेज़','Birth certificate':'जन्म प्रमाण पत्र','Last class marksheet':'पिछली कक्षा की मार्कशीट','Aadhaar card':'आधार कार्ड','2 passport photos':'2 पासपोर्ट फ़ोटो',
'Sports':'खेल-कूद','Kabaddi, cricket, kho-kho and annual sports day.':'कबड्डी, क्रिकेट, खो-खो और वार्षिक खेल दिवस।',
'Cultural':'सांस्कृतिक','Songs, dance, drama and annual function.':'गीत, नृत्य, नाटक और वार्षिक कार्यक्रम।',
'Science and computer':'विज्ञान और कंप्यूटर','Science fair, projects and computer lab.':'विज्ञान मेला, प्रोजेक्ट और कंप्यूटर लैब।',
'Art and speaking':'कला और भाषण','Drawing, essays, debates and quizzes.':'चित्रकला, निबंध, वाद-विवाद और प्रश्नोत्तरी।',
'Sports day':'खेल दिवस','Science fair':'विज्ञान मेला','Classroom':'कक्षा','Independence Day':'स्वतंत्रता दिवस','Result day':'परिणाम दिवस','Photo':'फ़ोटो',
'Contact us':'हमसे संपर्क करें','Message on WhatsApp':'व्हाट्सऐप पर संदेश भेजें',
'Sky Touch Academy, Jakhlaun, Lalitpur, Uttar Pradesh':'स्काई टच एकेडमी, जाखलौन, ललितपुर, उत्तर प्रदेश',
'Monday to Saturday, 8 am to 2 pm':'सोमवार से शनिवार, सुबह 8 से दोपहर 2 बजे',
'Est. 2012 · © 2026 Sky Touch Academy, Jakhlaun, Lalitpur':'स्थापना 2012 · © 2026 स्काई टच एकेडमी, जाखलौन, ललितपुर',
'Run by DASAVTAR SHIKSHA PRASARNI SAMITI · UDISE Code: 09370208217':'संचालक: DASAVTAR SHIKSHA PRASARNI SAMITI · यू-डाइस कोड: 09370208217'
};
var Q=[
['Small steps every day lead to big dreams.','रोज़ के छोटे कदम बड़े सपनों तक ले जाते हैं।'],
['Be curious. Every question makes you smarter.','जिज्ञासु बनो। हर सवाल तुम्हें और समझदार बनाता है।'],
['Mistakes are proof that you are trying.','गलतियाँ इस बात का सबूत हैं कि तुम कोशिश कर रहे हो।'],
['Work hard in silence, let success make the noise.','चुपचाप मेहनत करो, सफलता खुद शोर मचाएगी।'],
['Your effort today builds your tomorrow.','आज की तुम्हारी मेहनत तुम्हारा कल बनाती है।'],
['Read a little, learn a lot.','थोड़ा पढ़ो, बहुत सीखो।'],
['Believe in yourself, you can do more than you think.','खुद पर भरोसा रखो, तुम सोच से कहीं ज़्यादा कर सकते हो।'],
['A good habit today is a strong future tomorrow.','आज की अच्छी आदत कल का मज़बूत भविष्य है।'],
['Never stop learning, because life never stops teaching.','सीखना कभी मत छोड़ो, क्योंकि ज़िंदगी सिखाना कभी नहीं छोड़ती।'],
['Be kind, be brave, be you.','दयालु बनो, साहसी बनो, खुद जैसे बनो।'],
['Dream big and start where you are.','बड़े सपने देखो और जहाँ हो वहीं से शुरू करो।'],
['Discipline is the bridge between goals and success.','अनुशासन लक्ष्य और सफलता के बीच का पुल है।'],
['Every expert was once a beginner.','हर विशेषज्ञ कभी शुरुआत करने वाला था।'],
['Respect your teachers, they light your path.','अपने शिक्षकों का सम्मान करो, वे तुम्हारा रास्ता रोशन करते हैं।'],
['Do not wait for luck, create it with hard work.','किस्मत का इंतज़ार मत करो, मेहनत से उसे बनाओ।'],
['Today is a fresh page. Write something great.','आज एक नया पन्ना है। कुछ शानदार लिखो।'],
['Winners are those who keep trying.','जीतते वही हैं जो कोशिश करते रहते हैं।'],
['Honesty and hard work never go to waste.','ईमानदारी और मेहनत कभी बेकार नहीं जाती।'],
['Be a little better than you were yesterday.','कल से थोड़ा बेहतर बनो।'],
['Success starts with the first step.','सफलता पहले कदम से शुरू होती है।'],
['Learning with a smile is learning twice as fast.','मुस्कुराकर सीखना दुगनी रफ़्तार से सीखना है।'],
['Reach for the sky, the stars are waiting.','आसमान छुओ, सितारे इंतज़ार कर रहे हैं।'],
['Time is precious, use it to grow.','समय कीमती है, इसे आगे बढ़ने में लगाओ।'],
['Courage means trying again after falling.','साहस का मतलब है गिरकर फिर कोशिश करना।'],
['Good manners make a great student.','अच्छे संस्कार एक बेहतरीन विद्यार्थी बनाते हैं।'],
['Focus on progress, not perfection.','पूर्णता पर नहीं, प्रगति पर ध्यान दो।'],
['Your dreams are bigger than your doubts.','तुम्हारे सपने तुम्हारे संदेहों से बड़े हैं।'],
['Help others and you will rise higher.','दूसरों की मदद करो, तुम और ऊपर उठोगे।'],
['Patience and practice make a champion.','धैर्य और अभ्यास चैंपियन बनाते हैं।'],
['Make today count, your future is watching.','आज को खास बनाओ, तुम्हारा भविष्य देख रहा है।']];
Q.forEach(function(p){HI['💡 '+p[0]]='💡 '+p[1]});

/* ---- Hindi / English switch ---- */
var lang='en';
try{lang=localStorage.getItem('sta_lang')==='hi'?'hi':'en'}catch(e){}
var btn=d.createElement('button');btn.id='langbtn';btn.type='button';btn.setAttribute('data-adm','');
btn.setAttribute('aria-label','Change language');
function label(){btn.textContent=lang==='hi'?'English':'हिंदी'}
function skip(n){
  var p=n.parentElement;if(!p)return true;
  var t=p.tagName;if(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT'||t==='TEXTAREA')return true;
  return !!(p.closest('[data-adm]')||p.closest('#wm'));
}
function apply(l){
  var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT),n,list=[];
  while(n=w.nextNode())list.push(n);
  list.forEach(function(n){
    if(skip(n))return;
    if(l==='hi'){
      var m=n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if(m&&m[2]&&HI[m[2]]){n.__o=n.nodeValue;n.nodeValue=m[1]+HI[m[2]]+m[3]}
    }else if(n.__o!==undefined){n.nodeValue=n.__o;n.__o=undefined}
  });
  d.documentElement.lang=l==='hi'?'hi':'en';
}
function set(l){lang=l;try{localStorage.setItem('sta_lang',l)}catch(e){}apply(l);label()}
btn.onclick=function(){set(lang==='hi'?'en':'hi')};
label();
var hdr=d.querySelector('header');
if(hdr){var nav=hdr.querySelector('nav');if(nav&&nav.nextSibling)hdr.insertBefore(btn,nav.nextSibling);else hdr.appendChild(btn)}

/* in admin mode always go back to English, so saved text is never Hindi */
new MutationObserver(function(){
  if(d.querySelector('.adm-bar')){
    if(lang==='hi'){apply('en');lang='en'}
    btn.style.display='none';
  }
}).observe(d.body,{childList:true});

if(lang==='hi')setTimeout(function(){apply('hi')},50);

})();

/* Admin gallery: "+ Photo" accepts many photos at once */
if(!window.__galMulti){window.__galMulti=1;
(function(){
var d=document;
function tok(){try{return sessionStorage.getItem('sta_tok')||''}catch(e){return ''}}
function repo(){try{return localStorage.getItem('sta_repo')||''}catch(e){return ''}}
function toast(m){var o=d.querySelector('.adm-toast');if(!o){o=d.createElement('div');o.className='adm-toast';o.setAttribute('data-adm','');d.body.appendChild(o)}o.textContent=m;clearTimeout(o._t);o._t=setTimeout(function(){o.remove()},6000)}
function b64(bl){return new Promise(function(rs){var f=new FileReader();f.onload=function(){rs(f.result.split(',')[1])};f.readAsDataURL(bl)})}
async function shrink(f){
  var bm=await createImageBitmap(f),r=Math.min(1,1280/Math.max(bm.width,bm.height)),c=d.createElement('canvas');
  c.width=Math.round(bm.width*r);c.height=Math.round(bm.height*r);
  c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return new Promise(function(rs){c.toBlob(rs,'image/jpeg',.82)});
}
async function upload(name,blob){
  var res=await fetch('https://api.github.com/repos/'+repo()+'/contents/'+name,{method:'PUT',
    headers:{Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json'},
    body:JSON.stringify({message:'Add gallery photo',content:await b64(blob)})});
  if(!res.ok){var j={};try{j=await res.json()}catch(e){}throw new Error(j.message||('Error '+res.status))}
}
function addTile(name){
  var g=d.createElement('div');g.className='g1';g.textContent='Photo';
  g.style.backgroundImage='linear-gradient(transparent 55%,rgba(0,0,0,.6)),url('+name+')';
  g.style.backgroundSize='cover';g.style.backgroundPosition='center';
  g.contentEditable='true';g.spellcheck=false;g.classList.add('adm-ed');
  function sp(cls,t){var s=d.createElement('span');s.className=cls;s.setAttribute('data-adm','');s.contentEditable='false';s.textContent=t;g.appendChild(s)}
  sp('adm-x','✕');sp('adm-x adm-ph','📷');
  d.querySelector('.gal').appendChild(g);
}
d.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.adm-bar button[data-a="g"]');
  if(!b)return;
  e.stopPropagation();e.preventDefault();
  if(!tok()||!repo()){toast('Please login again');return}
  var i=d.createElement('input');i.type='file';i.accept='image/*';i.multiple=true;
  i.onchange=async function(){
    var fs=Array.prototype.slice.call(i.files||[]);if(!fs.length)return;
    var ok=0;
    for(var k=0;k<fs.length;k++){
      toast('Uploading '+(k+1)+' of '+fs.length+'...');
      try{
        var name='images/photo-'+Date.now()+'-'+k+'.jpg';
        await upload(name,await shrink(fs[k]));
        addTile(name);ok++;
      }catch(err){toast('Photo '+(k+1)+' failed: '+err.message)}
    }
    if(ok)toast(ok+' photo(s) added. Press Save & publish to finish.');
  };
  i.click();
},true);
})();
}
