/* Sky Touch Academy: calm "liquid glass" look (slate-blue sky) with a floating bottom menu on phones.
   Remove the <script src="glass.js"> line from index.html to go back to the normal look. */
(function(){
var d=document;
var PALETTE='blue';   /* change to 'green' for the green-grey version */
var P={
 blue:{g:['#a9cdec','#7ea6cf','#4f7aa8','#37597f'],pill:'#12305a',b1:'#f28a1e',b2:'#8fe3ff'},
 green:{g:['#a3bcb7','#80a09a','#597874','#415d5a'],pill:'#0f2f2c',b1:'#f28a1e',b2:'#b9f0d8'}
}[PALETTE]||{};
['glass-style','gbg','bnav'].forEach(function(id){var e=d.getElementById(id);if(e)e.remove()});

var R=':root:root:root';
var GL='background:linear-gradient(135deg,rgba(255,255,255,.5),rgba(255,255,255,.2))!important;'+
  'backdrop-filter:blur(12px) saturate(150%);-webkit-backdrop-filter:blur(12px) saturate(150%);'+
  'border-color:rgba(255,255,255,.7)!important;box-shadow:0 10px 24px rgba(15,45,85,.22),inset 0 1px 0 rgba(255,255,255,.85)!important;';
var st=d.createElement('style');st.id='glass-style';
st.textContent=
 R+'{color-scheme:light;--bg:#7ea6cf;--card:rgba(255,255,255,.4);--tint:transparent;--navy:#10305a;--ink:#0f2441;--mute:#2b4766;--line:rgba(255,255,255,.55);--ol:#ffffff}'+
 'html,body{background:transparent!important}'+
 '#gbg{position:fixed;inset:0;z-index:-2;pointer-events:none;background:linear-gradient(165deg,'+P.g.join(',')+')}'+
 '#gbg i{position:absolute;border-radius:50%;filter:blur(40px);opacity:.55}'+
 /* header */
 R+' header{background:rgba(255,255,255,.42);backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);border-bottom:1px solid rgba(255,255,255,.7)}'+
 R+' body::before{background:rgba(255,255,255,.42)}'+
 /* sections and hero */
 R+' section,'+R+' .tint,'+R+' .alt-bg{background:transparent!important;border:0}'+
 R+' .hero{background:transparent}'+R+' .wave{display:none}'+R+' .hero .in{padding-bottom:10px}'+
 R+' .hero{padding-bottom:110px}'+
 /* glass cards */
 R+' .card,'+R+' .stat,'+R+' .notice,'+R+' .msg,'+R+' .steps div,'+R+' .docs,'+R+' table,'+R+' .hl{'+GL+'}'+
 R+' .card{border-top-color:var(--c,#2f9be0)!important}'+
 R+' .stat{border-bottom-color:var(--c,#2f9be0)!important}'+
 R+' .hl{background:rgba(255,255,255,.9)!important}'+
 R+' .btn.ghost{background:rgba(255,255,255,.18);backdrop-filter:blur(8px)}'+
 R+' table{overflow:hidden}'+R+' th{background:#12305a;color:#fff}'+R+' td{color:var(--ink)}'+
 R+' .wrap>.lead{color:#fff;text-shadow:0 1px 8px rgba(10,40,80,.5)}'+
 /* heading boxes become glass pills */
 R+' h2{'+GL+'}'+
 /* contact card */
 R+' .cta{background:linear-gradient(135deg,rgba(18,48,90,.62),rgba(18,48,90,.34));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.6);box-shadow:0 14px 30px rgba(10,35,70,.3),inset 0 1px 0 rgba(255,255,255,.5)}'+
 R+' .cta p,'+R+' .cta a.p{color:#fff;text-shadow:0 1px 6px rgba(0,20,50,.4)}'+
 /* footer */
 R+' footer{background:rgba(14,38,72,.62);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#eaf2ff;border-top:1px solid rgba(255,255,255,.4)}'+
 /* floating bottom menu on phones */
 '#bnav{display:none}'+
 '@media(max-width:820px){'+
   R+' header nav{display:none}'+
   'body{padding-bottom:96px}'+
   '#bnav{display:flex;width:auto;max-width:none;overflow:visible;order:0;position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:40;background:#fff;border-radius:34px;padding:6px;gap:6px;box-shadow:0 12px 26px rgba(10,35,70,.4)}'+
   '#bnav a{flex:1;min-width:0;padding:0;height:42px;border-radius:30px;background:#e8eef6;display:flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;color:#12305a;font-size:17px;transition:flex .3s,background .3s}'+
   '#bnav a span{display:none;font-size:12px;font-weight:700}'+
   '#bnav a.on{flex:2.4;background:'+P.pill+';color:#fff}'+
   '#bnav a.on span{display:inline}'+
 '}'+
 'body:has(.adm-bar) #bnav{display:none!important}'+
 /* soft orange glow so the glass has something to refract */
 '@media(prefers-reduced-motion:reduce){#bnav a{transition:none}}';
d.head.appendChild(st);

var bg=d.createElement('div');bg.id='gbg';bg.setAttribute('data-adm','');bg.setAttribute('aria-hidden','true');
bg.innerHTML='<i style="width:260px;height:260px;background:'+P.b1+';left:-90px;top:58%"></i>'+
             '<i style="width:240px;height:240px;background:'+P.b2+';right:-80px;top:8%"></i>'+
             '<i style="width:200px;height:200px;background:#ffd9b0;right:-40px;top:78%;opacity:.4"></i>';
d.body.insertBefore(bg,d.body.firstChild);

/* bottom menu (phones only) */
var items=[['top','🏠','Home'],['academics','📚','Academics'],['admission','📝','Admission'],['gallery','🖼️','Gallery'],['contact','📞','Contact']];
var nav=d.createElement('nav');nav.id='bnav';nav.setAttribute('aria-label','Quick menu');
items.forEach(function(it){
  var a=d.createElement('a');a.href='#'+it[0];a.setAttribute('data-t',it[0]);
  a.innerHTML=it[1]+'<span>'+it[2]+'</span>';
  nav.appendChild(a);
});
d.body.appendChild(nav);
var links=Array.prototype.slice.call(nav.querySelectorAll('a'));
function mark(){
  var y=window.innerHeight*0.45,cur='top';
  items.forEach(function(it){var e=d.getElementById(it[0]);if(e&&e.getBoundingClientRect().top<=y)cur=it[0]});
  if(window.innerHeight+window.scrollY>=d.documentElement.scrollHeight-4)cur='contact';
  links.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-t')===cur)});
}
var tick=false;
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;mark()})}},{passive:true});
addEventListener('resize',mark);
mark();
})();
