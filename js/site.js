(function(){
  document.querySelectorAll('a[href="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();});});
  document.querySelectorAll('.nav-top').forEach(function(b){b.addEventListener('click',function(e){if(window.matchMedia('(hover:none)').matches){var d=b.parentNode;if(!d.classList.contains('open')){e.preventDefault();d.classList.add('open');}}});});
  var nl=document.getElementById('nl');if(nl){var btn=nl.parentNode.querySelector('button');btn&&btn.addEventListener('click',function(){if(!nl.value||!nl.checkValidity()){nl.focus();nl.reportValidity();return;}btn.textContent=document.documentElement.lang.indexOf('en')===0?'Thanks! See you next week.':'Merci ! À la semaine prochaine.';btn.disabled=true;});}
  // Menu repliable (cellulaire)
  var head=document.querySelector('.site-head');var dd=head&&head.querySelector('.nav-dd');
  if(head&&dd){var nav=dd.parentNode;nav.classList.add('nav-links');var mb=document.createElement('button');mb.type='button';mb.className='menu-btn';mb.setAttribute('aria-label',document.documentElement.lang.indexOf('en')===0?'Menu':'Menu');mb.setAttribute('aria-expanded','false');mb.innerHTML='&#9776;';
    var hr=head.querySelector('.head-r');(hr||nav).parentNode.appendChild(mb);
    mb.addEventListener('click',function(){var o=head.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.innerHTML=o?'&#10005;':'&#9776;';});}
  // Apparition au défilement
  var els=[].slice.call(document.querySelectorAll('.sg-split, [data-rv]'));
  var pend=els.filter(function(el){return el.getBoundingClientRect().top>window.innerHeight;});
  pend.forEach(function(el){el.classList.add('rv');});
  function chk(){pend=pend.filter(function(el){if(el.getBoundingClientRect().top<window.innerHeight*0.92){el.classList.add('in');return false;}return true;});if(!pend.length){window.removeEventListener('scroll',chk);}}
  window.addEventListener('scroll',chk,{passive:true});window.addEventListener('resize',chk);setTimeout(function(){pend.forEach(function(el){if(el.getBoundingClientRect().bottom<0)el.classList.add('in');});},1500);
  // Apparition progressive (v5) : titres, textes, cartes en cascade, images qui se posent
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    var SEL='main h2, body > div h2, h2 + p, .svc-grid > *, .real-grid > *, .avis-grid > *, .pgrid > *, .cardgrid > *, .badge, .why > *, .fam-duo-in > *, .fam-steps > *, .sg-steps > *, #eclairage img, #eclairage h2, .prose > *';
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    [].slice.call(document.querySelectorAll(SEL)).forEach(function(el){
      if(el.closest('.site-head,.hero-slides,footer,.rv')||el.getBoundingClientRect().top<window.innerHeight*0.9)return;
      var par=el.parentNode,idx=[].indexOf.call(par.children,el);
      if(/grid|why|steps/.test(par.className||''))el.style.setProperty('--d',Math.min(idx,5)*0.09+'s');
      el.classList.add(el.tagName==='IMG'?'sv-zoom':'sv');io.observe(el);
    });
  }
  // Fond animé : les bandes s'étirent à mesure qu'on défile
  var bg=document.createElement('div');bg.className='bg-sweep';bg.setAttribute('aria-hidden','true');document.body.insertBefore(bg,document.body.firstChild);
  var tk=false;function sw(){tk=false;var h=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--sp',h>0?Math.min(1,window.scrollY/h).toFixed(4):0);}
  window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(sw);}},{passive:true});window.addEventListener('resize',sw);sw();
  // Diaporama de l'accueil
  document.querySelectorAll('.hero-slides').forEach(function(box){var im=box.querySelectorAll('img');if(im.length<2)return;var i=0;setInterval(function(){var n=(i+1)%im.length,o=im[i];o.classList.add('prev');o.classList.remove('on');im[n].classList.add('on');setTimeout(function(){o.classList.remove('prev');},2600);i=n;},6500);});
})();
/* v7 : lueur qui suit la souris dans les hauts de page */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(hover: none)').matches)return;
document.querySelectorAll('.hero6,.hero2,.sg-hero').forEach(function(el){var r=0;el.addEventListener('mousemove',function(e){if(r)return;r=requestAnimationFrame(function(){r=0;var b=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-b.left)+'px');el.style.setProperty('--my',(e.clientY-b.top)+'px');});});});})();
