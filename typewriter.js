/* Sky Touch Academy: boxed headings are typed letter by letter when they appear */
(function(){
var d=document;
['fl-style','jl-style','cb-style','rb-style','tw-style'].forEach(function(id){var e=d.getElementById(id);if(e)e.remove()});

/* wrap the heading text in a span so only the letters are revealed (the box stays whole) */
d.querySelectorAll('h2').forEach(function(h){
  if(h.querySelector('.tw'))return;
  if(h.children.length)return;
  var t=h.textContent;if(!t.trim())return;
  var s=d.createElement('span');s.className='tw';s.textContent=t;
  s.style.setProperty('--n',Math.max(6,t.trim().length));
  h.textContent='';h.appendChild(s);
});

var R=':root:root:root:root:root:root';
var st=d.createElement('style');st.id='tw-style';
st.textContent=
 R+' h2{border:3px solid var(--ol);background:var(--card);box-shadow:0 12px 26px rgba(8,30,60,.25)}'+
 R+' h2.on{animation:none}'+
 R+' .js h2:not(.on) .tw{clip-path:inset(0 100% 0 0)}'+
 R+' h2.on .tw{display:inline-block;animation:twtype calc(var(--n,18)*.07s) steps(var(--n,18),end) .15s both}'+
 '@keyframes twtype{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}'+
 R+' h2.adm-ed .tw{animation:none;clip-path:none}'+
 '@media(prefers-reduced-motion:reduce){'+R+' h2.on .tw{animation:none}}';
d.head.appendChild(st);
})();
