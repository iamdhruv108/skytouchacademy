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
