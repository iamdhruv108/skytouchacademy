/* Sky Touch Academy: "Apply online" button in the Admission section (Google Form) */
(function(){
var FORM_URL='https://docs.google.com/forms/d/e/1FAIpQLSeCeb6eNv11jSJKY1pO6tQunshUJlZi_-pcvQd4Qm_0Stdg1w/viewform';
var d=document,adm=d.getElementById('admission');
if(!adm)return;
var old=d.getElementById('apply-online');if(old)old.remove();

var lead=adm.querySelector('.lead');
if(lead&&/coming soon/i.test(lead.textContent))
  lead.textContent='You can apply online, or simply visit the school. Admission is simple:';

var a=d.createElement('a');
a.id='apply-online';a.className='btn';a.href=FORM_URL;a.target='_blank';a.rel='noopener';
a.textContent='Apply online';a.style.margin='0 0 22px';
var steps=adm.querySelector('.steps');
if(steps)steps.parentNode.insertBefore(a,steps);else adm.querySelector('.wrap').appendChild(a);
})();
