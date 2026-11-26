(function(){
  var btn=document.getElementById('menuBtn');
  var nav=document.getElementById('mainNav');
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded','false');
    }
  });

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
      });
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
  }

  var form=document.getElementById('contactForm');
  var msg=document.getElementById('formMsg');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('f-name').value.trim(),
        phone=document.getElementById('f-phone').value.trim(),
        text=document.getElementById('f-msg').value.trim();
    msg.className='form-msg show';
    msg.replaceChildren();
    if(!name||!phone||!text){
      msg.classList.add('err');
      msg.textContent='برجاء استكمال الاسم ورقم الهاتف والرسالة قبل المتابعة.';
      return;
    }
    var url=new URL('https://wa.me/201090119100');
    url.searchParams.set('text','رسالة من موقع مدرسة سماحة الثانوية المشتركة\n\nالاسم: '+name+'\nرقم الهاتف: '+phone+'\n\n'+text);
    msg.classList.add('info');
    var note=document.createElement('p');
    note.textContent='رسالتك جاهزة في واتساب. راجعها ثم اضغط إرسال هناك. إن لم تُفتح النافذة، استخدم الرابط التالي:';
    var link=document.createElement('a');
    link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';
    link.textContent='متابعة إلى واتساب ↗';link.className='wa-fallback';
    msg.append(note,link);
    window.open(url.href,'_blank','noopener,noreferrer');
  });

  var lb=document.getElementById('lb'),lbi=document.getElementById('lbi'),lbc=document.getElementById('lbc'),last=null;
  function closeLb(){lb.classList.remove('open');lbi.removeAttribute('src');if(last)last.focus();}
  document.querySelectorAll('.tile button').forEach(function(b){b.addEventListener('click',function(){last=b;lbi.src=b.querySelector('img').src;lbi.alt=b.querySelector('img').alt;lbc.textContent=b.dataset.cap;lb.classList.add('open');document.getElementById('lbx').focus();});});
  lb.addEventListener('click',function(e){if(e.target!==lbi)closeLb();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('open'))closeLb();});

  var bar=document.getElementById('progressBar');
  var header=document.getElementById('siteHeader');
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    if(bar){bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%';}
    if(header){header.classList.toggle('scrolled',h.scrollTop>10);}
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
})();
