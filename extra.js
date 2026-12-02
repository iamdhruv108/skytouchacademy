/* Sky Touch Academy: Hindi/English switch, footer 3D name, admission form button */
(function(){
var d=document;

/* ---- settings ---- */
var FORM_URL='';   /* paste the Google Form link here, between the quotes */

/* ---- Hindi dictionary (English text -> Hindi text) ---- */
var HI={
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

/* ---- styles ---- */
if(!d.getElementById('ex-style')){
  var st=d.createElement('style');st.id='ex-style';
  st.textContent=
    '#langbtn{border:2px solid var(--sky);background:transparent;color:var(--navy);border-radius:20px;padding:4px 14px;font-weight:600;font-size:.9rem;cursor:pointer}'+
    '#langbtn:hover{background:var(--tint)}'+
    '.wm{display:inline-block;background:#12305a;border-radius:14px;padding:12px 18px;margin:0 0 14px;box-shadow:0 10px 24px rgba(0,0,0,.3)}'+
    ':root:root .wm,:root:root .wm *{font-family:Georgia,"Times New Roman",serif;font-weight:900;letter-spacing:1px;line-height:1.2;font-size:clamp(1.1rem,5.4vw,1.7rem)}'+
    '.wm .g{color:#f0b429;text-shadow:1px 1px 0 #8a5d00,2px 2px 0 #7a5000,3px 3px 0 #6a4400,4px 6px 7px rgba(0,0,0,.55)}'+
    '.wm .s{color:#e9eef5;text-shadow:1px 1px 0 #8693a5,2px 2px 0 #748094,3px 3px 0 #636f82,4px 6px 7px rgba(0,0,0,.55)}'+
    '.wm .n{color:#2ecc71;text-shadow:1px 1px 0 #0f7a3d,2px 2px 0 #0c6a34,3px 3px 0 #095a2c,4px 6px 7px rgba(0,0,0,.55)}';
  d.head.appendChild(st);
}

/* ---- footer 3D name ---- */
var f=d.querySelector('footer');
if(f&&!d.getElementById('wm')){
  var w=d.createElement('div');w.id='wm';w.className='wm';
  w.innerHTML='<span class="g">SKY</span> <span class="s">TOUCH</span> <span class="n">ACADEMY</span>';
  var wrap=d.createElement('div');wrap.appendChild(w);
  f.insertBefore(wrap,f.firstChild);
}

/* ---- admission: Google Form button ---- */
var adm=d.getElementById('admission');
if(adm&&FORM_URL&&!d.getElementById('apply-online')){
  var lead=adm.querySelector('.lead');
  if(lead&&/coming soon/i.test(lead.textContent))lead.textContent='You can apply online, or simply visit the school. Admission is simple:';
  var a=d.createElement('a');a.id='apply-online';a.className='btn';a.href=FORM_URL;a.target='_blank';a.rel='noopener';
  a.textContent='Apply online';a.style.margin='0 0 20px';
  var steps=adm.querySelector('.steps');
  if(steps)steps.parentNode.insertBefore(a,steps);
}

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
