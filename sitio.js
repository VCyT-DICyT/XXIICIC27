/* Código de la página del XXII CIC 2027 (antes estaba dentro de index.html).
   La política de seguridad (CSP) de index.html solo permite código en archivos como este. */

(function(){
  var pages=[].slice.call(document.querySelectorAll('[data-page]'));
  var links=[].slice.call(document.querySelectorAll('nav.tabs a'));
  var nav=document.querySelector('nav.tabs');
  function show(id){
    if(!id||!document.getElementById(id)||!document.getElementById(id).hasAttribute('data-page')) id='inicio';
    pages.forEach(function(p){p.hidden=p.id!==id});
    links.forEach(function(a){a.getAttribute('href')==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
    var cur=nav.querySelector('a[aria-current]');
    if(cur){var l=cur.offsetLeft-nav.offsetLeft;if(l<nav.scrollLeft||l+cur.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=l-16;}
    try{window.scrollTo(0,0)}catch(e){}
    if(primera){primera=false}else{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:location.pathname+'#'+id,title:id})}catch(e){}}
  }
  var primera=true;
  /* Las pestañas se cambian al hacer clic, sin depender de la dirección de la página */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');
    if(!a) return;
    var id=a.getAttribute('href').slice(1);
    var t=document.getElementById(id);
    if(!t||!t.hasAttribute('data-page')) return;
    e.preventDefault();
    show(id);
    try{history.replaceState(null,'','#'+id)}catch(err){}
  });
  window.addEventListener('hashchange',function(){show(location.hash.slice(1))});
  show((location.hash||'').slice(1));
})();

/* Carga contenido.yml y rellena la página. Si algo falla, la página queda como está. */
(async function(){
  if(!window.jsyaml) return;
  var c;
  try{
    var r=await fetch('contenido.yml',{cache:'no-cache'});
    if(!r.ok) return;
    c=jsyaml.load(await r.text())||{};
  }catch(e){ console.warn('contenido.yml no se pudo leer:',e); return; }
  function get(path){return path.split('.').reduce(function(o,k){return o&&o[k]},c)}
  function txt(v){return (v===null||v===undefined)?'':String(v).trim()}
  function mk(tag,text,cls){var e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
  function safeUrl(u){return /^https?:\/\//i.test(u)?u:''}

  document.querySelectorAll('[data-campo]').forEach(function(el){
    var v=txt(get(el.getAttribute('data-campo'))); if(!v) return;
    el.textContent='';
    if(el.getAttribute('data-tipo')==='enlace'){
      var u=safeUrl(v); if(!u) return;
      var a=mk('a',el.getAttribute('data-texto')||u); a.href=u; a.target='_blank'; a.rel='noopener'; el.appendChild(a);
    } else if(el.hasAttribute('data-negrita')){ el.appendChild(mk('b',v)); }
    else { el.textContent=v; }
  });

  window.__cicContenido=c; try{window.dispatchEvent(new CustomEvent('cic:contenido',{detail:c}))}catch(e){}
  var f=safeUrl(txt(c.formulario_propuestas)), b=document.getElementById('btnForm');
  if(b&&f){b.href=f;b.removeAttribute('aria-disabled');b.textContent='Abrir formulario de propuestas';}

  function lista(key){var v=c[key];return Array.isArray(v)&&v.length?v:null}
  function box(key){return document.querySelector('[data-lista="'+key+'"]')}

  ['comite_eje_01','comite_eje_02','comite_eje_03','comite_eje_04','comite_eje_05','comite_eje_06','comite_eje_07'].forEach(function(k){
    var v=lista(k), el=box(k); if(!v||!el) return;
    var ul=mk('ul',undefined,'plain'); 
    v.forEach(function(p){ if(!p) return; var li=mk('li'); li.appendChild(mk('b',txt(p.nombre||p))); if(p.institucion) li.appendChild(document.createTextNode(' · '+txt(p.institucion))); ul.appendChild(li); });
    el.textContent=''; el.appendChild(ul);
  });

  var v=lista('conferencistas'), el=box('conferencistas');
  if(v&&el){ el.textContent='';
    v.forEach(function(p){ if(!p) return; var d=mk('div',undefined,'card');
      d.appendChild(mk('span','Conferencia magistral','eyebrow')); d.appendChild(mk('h3',txt(p.nombre)));
      var meta=[txt(p.institucion),txt(p.pais)].filter(Boolean).join(', '); if(meta) d.appendChild(mk('p',meta));
      if(txt(p.titulo)) d.appendChild(mk('p','«'+txt(p.titulo)+'»'));
      el.appendChild(d); }); }

  v=lista('programa'); el=box('programa');
  if(v&&el){ el.textContent='';
    v.forEach(function(r){ if(!r) return; var tr=mk('tr'); tr.appendChild(mk('td',txt(r.dia),'t')); tr.appendChild(mk('td',txt(r.hora),'t')); tr.appendChild(mk('td',txt(r.actividad))); el.appendChild(tr); }); }

  v=lista('cursos'); el=box('cursos');
  if(v&&el){ el.textContent=''; v.forEach(function(x){ if(txt(x)) el.appendChild(mk('span',txt(x),'chip')); }); }
})();

/* Cuenta regresiva T– y ruta hasta el XXII CIC */
(function(){
  var META=new Date('2027-06-22T00:00:00-04:00'), FIN=new Date('2027-06-26T00:00:00-04:00'), INICIO=new Date('2026-10-21T00:00:00-04:00');
  var $=function(i){return document.getElementById(i)}; if(!$('cd-dias')) return;
  var MES={enero:0,febrero:1,marzo:2,abril:3,mayo:4,junio:5,julio:6,agosto:7,septiembre:8,setiembre:8,octubre:9,noviembre:10,diciembre:11};
  function fecha(t){var m=String(t||'').toLowerCase().match(/(\d{1,2})\s+de\s+([a-záéíóú]+)(?:\s+de)?\s+(\d{4})/);if(!m||MES[m[2]]===undefined)return null;return new Date(Date.UTC(+m[3],MES[m[2]],+m[1],4));}
  var hitos=[
    {n:'Cierre de propuestas de simposios (Fase 1)',d:new Date('2026-12-15T23:59:00-04:00')},
    {n:'Inicio de la recepción de resúmenes de simposios aprobados (Fase 2)',d:new Date('2027-01-11T00:00:00-04:00')},
    {n:'Cierre de recepción de propuestas y resúmenes',d:new Date('2027-04-15T23:59:00-04:00')},
    {n:'Notificación de aceptación',d:new Date('2027-05-17T00:00:00-04:00')},
    {n:'Semana Dominicana de la Ciencia y la Tecnología',d:new Date('2027-06-20T00:00:00-04:00')},
    {n:'Inauguración del XXII CIC',d:META,meta:true}
  ];
  function dias(a,b){return Math.floor((b-a)/864e5)}
  function fmt(d){return d.toLocaleDateString('es-DO',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Santo_Domingo'})}
  function pintar(){
    var now=new Date(), span=META-INICIO;
    var lin=$('cd-hitos'), lis=$('cd-lista'); lin.textContent=''; lis.textContent='';
    var orden=hitos.slice().sort(function(a,b){return a.d-b.d}), prox=null;
    orden.forEach(function(h){
      var p=Math.max(0,Math.min(100,(h.d-INICIO)/span*100)), hecho=h.d<=now;
      var dot=document.createElement('span'); dot.className='hito'+(hecho?' hecho':'')+(h.meta?' meta':''); dot.style.left=p+'%'; lin.appendChild(dot);
      var li=document.createElement('li'); if(hecho) li.className='hecho'; else if(!prox){prox=h; li.className='prox';}
      var s=document.createElement('strong'); s.textContent=h.n; var sm=document.createElement('small');
      var dd=dias(now,h.d); sm.textContent=fmt(h.d)+' · '+(hecho?'cumplido':(dd===1?'falta 1 día':'faltan '+dd+' días'));
      li.appendChild(s); li.appendChild(sm); lis.appendChild(li);
    });
  }
  function tic(){
    var now=new Date(), ms=META-now;
    var pct=Math.max(0,Math.min(100,(now-INICIO)/(META-INICIO)*100));
    $('cd-avance').style.width=pct+'%'; $('cd-cohete').style.left=pct+'%';
    if(ms<=0){
      $('cd-dias').textContent='0';
      $('cd-sub').textContent= now<FIN ? '¡El XXII Congreso Internacional de Investigación Científica está en curso! · UNPHU, Santo Domingo' : 'Gracias por participar en el XXII Congreso Internacional de Investigación Científica.';
      ['cd-h','cd-m','cd-s'].forEach(function(i){$(i).textContent='00'}); return;
    }
    var d=Math.floor(ms/864e5), h=Math.floor(ms/36e5)%24, m=Math.floor(ms/6e4)%60, s=Math.floor(ms/1e3)%60;
    $('cd-dias').textContent=d.toLocaleString('es-DO');
    $('cd-h').textContent=('0'+h).slice(-2); $('cd-m').textContent=('0'+m).slice(-2); $('cd-s').textContent=('0'+s).slice(-2);
  }
  function aplicar(c){
    var f=(c&&c.fechas)||{};
    [['inscripcion_ponentes','Cierre de inscripción de ponentes']].forEach(function(k){
      var d=fecha(f[k[0]]); if(d) hitos.push({n:k[1],d:d});
    });
    pintar();
  }
  window.addEventListener('cic:contenido',function(e){aplicar(e.detail)});
  pintar(); if(window.__cicContenido) aplicar(window.__cicContenido); tic(); setInterval(tic,1000);
})();

/* Partículas bioluminiscentes de la portada (ligeras; se detienen fuera de vista) */
(function(){
  var c=document.querySelector('.hero .particulas'); if(!c||!c.getContext) return;
  var x=c.getContext('2d'), P=[], w=0, h=0, dpr=Math.min(window.devicePixelRatio||1,2), vivo=true, raf=0;
  var quieto=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COL=['114,212,112','98,146,198','244,241,232'];
  function medir(){var r=c.getBoundingClientRect(); w=r.width; h=r.height; c.width=w*dpr; c.height=h*dpr; x.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(90,w*h/9000)); P=[]; for(var i=0;i<n;i++) P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.25+.05,f:Math.random()*6.28,c:COL[i%5===0?1:(i%7===0?2:0)]});}
  function dibujar(t){x.clearRect(0,0,w,h);
    for(var i=0;i<P.length;i++){var p=P[i], a=.35+.35*Math.sin(t/900+p.f);
      if(!quieto){p.y-=p.v; p.x+=Math.sin(t/2000+p.f)*.15; if(p.y<-6){p.y=h+6;p.x=Math.random()*w;}}
      var g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5); g.addColorStop(0,'rgba('+p.c+','+a+')'); g.addColorStop(1,'rgba('+p.c+',0)');
      x.fillStyle=g; x.beginPath(); x.arc(p.x,p.y,p.r*5,0,6.283); x.fill();}
  }
  function bucle(t){dibujar(t); if(vivo&&!quieto) raf=requestAnimationFrame(bucle);}
  function arrancar(){cancelAnimationFrame(raf); if(vivo&&!document.hidden) raf=requestAnimationFrame(bucle);}
  medir(); dibujar(0);
  window.addEventListener('resize',function(){medir(); dibujar(performance.now());});
  if('IntersectionObserver' in window) new IntersectionObserver(function(e){vivo=e[0].isIntersecting; arrancar();}).observe(c);
  document.addEventListener('visibilitychange',arrancar); arrancar();
})();

(function(){var h=document.getElementById('g-hoy'); if(!h) return;
  var S=new Date('2026-10-01T00:00:00-04:00'), E=new Date('2027-07-01T00:00:00-04:00'), n=new Date();
  if(n<S||n>E) return; var p=(n-S)/(E-S); var pista=document.querySelector('.g-pista'), filas=h.parentNode;
  function pos(){var a=pista.getBoundingClientRect(), b=filas.getBoundingClientRect(); h.style.left=(a.left-b.left+a.width*p)+'px';}
  h.hidden=false; pos(); window.addEventListener('resize',pos); window.addEventListener('hashchange',function(){setTimeout(pos,50)});
})();

/* Distintivo «En proceso»: visible desde el inicio de data-desde hasta el final de data-hasta, hora de Santo Domingo (UTC-4) */
(function(){
  var etapas=[].slice.call(document.querySelectorAll('[data-desde][data-hasta]')); if(!etapas.length) return;
  function marcar(){
    var n=Date.now();
    etapas.forEach(function(e){
      var ini=Date.parse(e.getAttribute('data-desde')+'T00:00:00-04:00'), fin=Date.parse(e.getAttribute('data-hasta')+'T00:00:00-04:00')+864e5;
      var si=n>=ini&&n<fin, d=e.querySelector('.en-proceso');
      e.classList.toggle('en-curso',si); if(d) d.hidden=!si;
      var a=e.querySelector('.ep-avance'); if(!a) return; a.hidden=!si; if(!si) return;
      var total=Math.round((fin-ini)/864e5), dia=Math.floor((n-ini)/864e5)+1, faltan=total-dia;
      a.querySelector('i').style.width=(dia/total*100)+'%';
      a.querySelector('b').textContent='Día '+dia+' de '+total;
      a.querySelector('.ep-dias span').textContent=faltan>1?'faltan '+faltan+' días':(faltan===1?'falta 1 día':'último día');
    });
  }
  marcar(); setInterval(marcar,60000);
})();

window.goatcounter={path:function(){return location.pathname+(location.hash||'#inicio')}};
