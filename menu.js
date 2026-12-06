/* 6.12.2026: mobile hamburger menu */
(function(){
  var hdr=document.getElementById('hdr'); if(!hdr) return;
  var nav=hdr.querySelector('.nav'), tabs=nav&&nav.querySelector('.tabs'); if(!tabs) return;
  if(!tabs.id) tabs.id='navtabs';
  var b=document.createElement('button');
  b.className='hamb'; b.type='button';
  b.setAttribute('aria-label','תפריט'); b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',tabs.id);
  b.innerHTML='<span></span><span></span><span></span>';
  nav.insertBefore(b,tabs);
  function set(open){
    hdr.classList.toggle('menu-open',open); b.setAttribute('aria-expanded',open?'true':'false');
    if(open) setTimeout(function(){window.dispatchEvent(new Event('resize'))},30);
  }
  b.addEventListener('click',function(e){e.stopPropagation();set(!hdr.classList.contains('menu-open'))});
  tabs.addEventListener('click',function(e){if(e.target.closest('a,button')) setTimeout(function(){set(false)},250)});
  document.addEventListener('click',function(e){if(!hdr.contains(e.target)) set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') set(false)});
})();
