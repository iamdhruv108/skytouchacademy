/* Sky Touch Academy: heading boxes with jelly bounce + rotating colour border together */
(function(){
var d=document;
['fl-style','jl-style','cb-style','rb-style'].forEach(function(id){var e=d.getElementById(id);if(e)e.remove()});
var st=d.createElement('style');st.id='rb-style';
st.textContent=
 '@property --a{syntax:"<angle>";initial-value:0deg;inherits:false}'+
 ':root:root:root:root:root h2{--a:0deg;border:3px solid transparent;'+
   'background:linear-gradient(var(--card),var(--card)) padding-box,conic-gradient(from var(--a),#f28a1e,#2f9be0,#2fb38a,#e8508a,#8a6fe0,#f28a1e) border-box;'+
   'box-shadow:0 10px 22px rgba(8,30,60,.22)}'+
 ':root:root:root:root:root h2.on{transform-origin:50% 100%;'+
   'animation:rbdrop .8s cubic-bezier(.34,1.56,.64,1) both,rbjelly 3s ease-in-out .9s infinite,rbrot 3s linear infinite}'+
 '@keyframes rbrot{to{--a:360deg}}'+
 '@keyframes rbdrop{from{opacity:0;transform:translateY(-34px) rotate(-5deg) scale(.88)}to{opacity:1;transform:none}}'+
 '@keyframes rbjelly{0%{transform:scale(1,1)}12%{transform:scale(1.12,.88)}28%{transform:scale(.92,1.1) translateY(-10px)}44%{transform:scale(1.04,.96)}58%,100%{transform:scale(1,1)}}'+
 '@media(prefers-reduced-motion:reduce){:root:root:root:root:root h2.on{animation:none}}';
d.head.appendChild(st);
})();
