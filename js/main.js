(function(){
  // Marca el enlace activo según la página actual
  var cur=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  document.querySelectorAll('.nav a.link').forEach(function(a){
    if(a.dataset.page===cur){a.classList.add('active');a.setAttribute('aria-current','page');}
  });

  // ===== Menú en celular =====
  var mbtn=document.querySelector('.menu-btn'),mpanel=document.getElementById('menu-movil');
  var cerrarMenu=function(){};
  if(mbtn&&mpanel){
    var sr=mbtn.querySelector('.sr');
    var abrirMenu=function(){mpanel.hidden=false;mbtn.setAttribute('aria-expanded','true');if(sr)sr.textContent='Cerrar menú';document.body.classList.add('menu-abierto');};
    cerrarMenu=function(){mpanel.hidden=true;mbtn.setAttribute('aria-expanded','false');if(sr)sr.textContent='Abrir menú';document.body.classList.remove('menu-abierto');};
    mbtn.addEventListener('click',function(e){e.stopPropagation();mpanel.hidden?abrirMenu():cerrarMenu();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mpanel.hidden){cerrarMenu();mbtn.focus();}});
    window.addEventListener('resize',function(){if(window.innerWidth>820&&!mpanel.hidden)cerrarMenu();});
  }

  // ===== Secciones: desplazamiento suave sin dejar "#" en la dirección =====
  // Así, al recargar, la página vuelve al inicio en lugar de saltar a la sección.
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  var irA=function(id,suave){
    var t=id&&document.getElementById(id);
    if(!t)return false;
    t.scrollIntoView({behavior:(suave&&!reduce)?'smooth':'auto',block:'start'});
    return true;
  };
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href*="#"]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey)return;
    var url=new URL(a.getAttribute('href'),location.href);
    var mismaPagina=url.pathname.replace(/index\.html$/,'')===location.pathname.replace(/index\.html$/,'');
    if(!mismaPagina||!url.hash)return;
    var id=decodeURIComponent(url.hash.slice(1));
    if(document.getElementById(id)){e.preventDefault();cerrarMenu();irA(id,true);}
  });
  (function(){
    var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
    var recarga=nav&&nav.type==='reload';
    var id=location.hash?decodeURIComponent(location.hash.slice(1)):'';
    if(id)history.replaceState(null,'',location.pathname+location.search);
    var ubicar=function(){if(id&&!recarga&&irA(id,false))return;window.scrollTo(0,0);};
    if(document.readyState==='complete')ubicar();else window.addEventListener('load',ubicar);
  })();
  window.addEventListener('hashchange',function(){
    var id=decodeURIComponent(location.hash.slice(1));
    history.replaceState(null,'',location.pathname+location.search);
    irA(id,true);
  });

  // ===== Configuración de contacto =====
  // Si conecta un servicio de formularios (Formspree, Google Apps Script, etc.),
  // pegue aquí su URL y las reservas se guardarán ahí. Si lo deja vacío, se abre el correo.
  var FORM_ENDPOINT='';
  var CONTACT_EMAIL='FERMARHUG@GMAIL.COM';
  // Número de WhatsApp con código de país y sin el 0 ni el +. Ej: 593991234567
  var WHATSAPP='593983113942';

  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== Demo del hero: el celular del chofer (caso BUS-01, frenos) =====
  var hd=document.getElementById('hero-demo');
  if(hd){
    // Valores de ejemplo de la demostración
    var KM=14500,NORMAL=55,REPORTE=78;
    var kmEl=document.getElementById('hd-km'),bar=document.getElementById('hd-bar'),
        riskEl=document.getElementById('hd-risk'),notif=document.getElementById('hd-notif'),
        nRisk=document.getElementById('hd-notif-risk');
    var show=function(km,p){
      kmEl.textContent=Math.round(km).toLocaleString('en-US');
      riskEl.textContent=Math.round(p)+'%';
      bar.style.width=Math.min(100,p)+'%';
      bar.classList.toggle('crit',p>=70);
    };
    if(reduce){show(KM,NORMAL);}else{
      var t0=null;
      var step=function(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/1600),e=1-Math.pow(1-k,3),km=KM*e;
        show(km,NORMAL*e*e);if(k<1)requestAnimationFrame(step);};
      requestAnimationFrame(step);
    }
    nRisk.textContent=REPORTE+'%';
    document.getElementById('hd-report').addEventListener('click',function(){show(KM,REPORTE);notif.classList.add('show');});
    document.getElementById('hd-ok').addEventListener('click',function(){show(KM,NORMAL);notif.classList.remove('show');});
  }

  // ===== Botones de WhatsApp =====
  document.querySelectorAll('.js-wa').forEach(function(a){
    if(WHATSAPP){
      a.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Buen día, me interesa conocer más sobre BusMetrics para mi flota.');
      a.target='_blank';a.rel='noopener';
    }
  });

  // ===== Chat flotante de WhatsApp =====
  (function(){
    var css=document.querySelector('link[href*="css/styles.css"]');
    var base=css?css.getAttribute('href').replace(/css\/styles\.css.*$/,''):'';
    var waURL=function(t){return WHATSAPP?'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t):base+'pages/precios.html#reservar';};
    var hora=function(){var d=new Date();return d.getHours()+':'+('0'+d.getMinutes()).slice(-2);};
    var ICON='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3.2 29l7-2c1.8 1 3.8 1.5 5.8 1.5 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.1 1.2 1.2-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.4S21.8 25.9 16 25.9zm5.8-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
    var wrap=document.createElement('div');
    wrap.innerHTML=
      '<div class="wa-tip" id="wa-tip">¿Tiene consultas? Escríbanos y le responderemos personalmente.</div>'+
      '<button class="wa-fab" id="wa-fab" type="button" aria-label="Abrir chat de WhatsApp" aria-expanded="false" aria-controls="wa-box">'+ICON+'<span class="wa-badge" id="wa-badge">1</span></button>'+
      '<div class="wa-box" id="wa-box" role="dialog" aria-label="Chat con BusMetrics">'+
        '<div class="wa-head"><span class="wa-av"><img src="'+base+'assets/logo.svg" alt=""></span><div><b>BusMetrics</b><small>Fernando, Israel y Mateo</small></div><button class="wa-close" id="wa-close" type="button" aria-label="Cerrar chat">×</button></div>'+
        '<div class="wa-body" id="wa-body" aria-live="polite"></div>'+
        '<div class="wa-chips" id="wa-chips"></div>'+
        '<form class="wa-foot" id="wa-foot"><input id="wa-input" placeholder="Escriba un mensaje" aria-label="Escriba un mensaje" autocomplete="off"><button class="wa-send" type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg></button></form>'+
      '</div>';
    document.body.appendChild(wrap);
    var fab=document.getElementById('wa-fab'),box=document.getElementById('wa-box'),body=document.getElementById('wa-body'),
        chips=document.getElementById('wa-chips'),tip=document.getElementById('wa-tip'),badge=document.getElementById('wa-badge'),
        input=document.getElementById('wa-input');
    var started=false,busy=false;

    var add=function(html,who){
      var m=document.createElement('div');m.className='wa-msg '+(who==='out'?'wa-out':'wa-in');
      m.innerHTML=html+'<time>'+hora()+'</time>';body.appendChild(m);body.scrollTop=body.scrollHeight;
    };
    var esc=function(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
    // Escribe varios mensajes con la animación de "escribiendo..."
    var say=function(list,done){
      busy=true;var i=0;
      var next=function(){
        if(i>=list.length){busy=false;if(done)done();return;}
        var t=document.createElement('div');t.className='wa-msg wa-in wa-typing';t.innerHTML='<i></i><i></i><i></i>';
        body.appendChild(t);body.scrollTop=body.scrollHeight;
        setTimeout(function(){t.remove();add(list[i++],'in');next();},reduce?150:Math.min(1400,500+list[i].length*12));
      };
      next();
    };
    var btnWA=function(text,label){return '<a href="'+waURL(text)+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;background:#25D366;color:#fff;font-weight:700;padding:7px 12px;border-radius:999px;text-decoration:none">'+(label||'Seguir en WhatsApp')+'</a>';};

    var answers={
      'cómo funciona':['El conductor utiliza la aplicación en su celular y el GPS registra automáticamente los kilómetros de la unidad.','Si detecta una anomalía, la reporta con un toque (por ejemplo, "vibración al frenar") y usted recibe una alerta con la pieza que debe revisar antes de que falle.','Puede verlo en funcionamiento en nuestra <a href="'+base+'pages/prototipo.html">demostración interactiva</a>.'],
      'cuánto cuesta':['Cuesta $25 al mes por bus, y el primer mes paga solo $15.','Si tiene dos o más buses, cada uno le cuesta menos: con 2 paga $22 por bus y con 5 o más, $20.'],
      'ya está disponible':['Estamos iniciando con un número limitado de flotas en Cuenca para acompañar de cerca cada implementación.','Las flotas que envían su solicitud tienen prioridad. La solicitud no tiene costo.'],
      'quiero reservar':['Con gusto. Escríbanos por WhatsApp y coordinaremos con usted los detalles de su flota y la fecha de inicio.'+'<br>'+btnWA('Buen día, deseo solicitar acceso anticipado a BusMetrics para mi flota.','Solicitar por WhatsApp')]
    };
    var options=[['¿Cómo funciona?','cómo funciona'],['¿Cuánto cuesta?','cuánto cuesta'],['¿Ya está disponible?','ya está disponible'],['Solicitar acceso','quiero reservar']];
    var showChips=function(){
      chips.innerHTML='';
      options.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o[0];
        b.onclick=function(){if(busy)return;chips.innerHTML='';add(esc(o[0]),'out');say(answers[o[1]],showChips);};chips.appendChild(b);});
      body.scrollTop=body.scrollHeight;
    };

    var open=function(){
      box.classList.add('open');fab.setAttribute('aria-expanded','true');tip.classList.remove('show');badge.style.display='none';
      if(!started){started=true;say(['Buen día. Somos Fernando, Israel y Mateo, del equipo de BusMetrics.','¿En qué podemos ayudarle? Puede elegir una de las preguntas o escribirnos su consulta.'],showChips);}
      setTimeout(function(){input.focus();},250);
    };
    var close=function(){box.classList.remove('open');fab.setAttribute('aria-expanded','false');fab.focus();};
    fab.onclick=function(){box.classList.contains('open')?close():open();};
    document.getElementById('wa-close').onclick=close;
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('open'))close();});
    document.getElementById('wa-foot').addEventListener('submit',function(e){
      e.preventDefault();var t=input.value.trim();if(!t||busy)return;
      input.value='';chips.innerHTML='';add(esc(t),'out');
      say(['Gracias por su mensaje. Para atenderle personalmente, envíenos esta misma consulta por WhatsApp.<br>'+btnWA(t,'Enviar por WhatsApp')],showChips);
    });
    setTimeout(function(){if(!started)tip.classList.add('show');},4000);
    setTimeout(function(){tip.classList.remove('show');},12000);
  })();

  // ===== Calculadora de precio (mismos precios que backend/src/plan/precios.ts de la app) =====
  document.querySelectorAll('[data-cotiza]').forEach(function(caja){
    var n=1,q=function(s){return caja.querySelector(s);};
    var pintar=function(){
      var precio=n>=5?20:n>=2?22:25;
      q('[data-n]').textContent=n;
      q('[data-primero]').textContent='$'+n*15;
      q('[data-mes]').textContent='$'+n*precio;
      q('[data-nota]').textContent=n===1?'Son 83 centavos al día.':'Paga $'+precio+' por cada bus, en lugar de $25.';
      q('[data-menos]').disabled=n<=1;q('[data-mas]').disabled=n>=100;
      var sel=document.getElementById('f-buses');
      if(sel)sel.value=n<=5?'1 a 5':n<=20?'6 a 20':n<=50?'21 a 50':'Más de 50';
    };
    q('[data-menos]').addEventListener('click',function(){if(n>1){n--;pintar();}});
    q('[data-mas]').addEventListener('click',function(){if(n<100){n++;pintar();}});
  });

  // ===== Formulario de reserva =====
  document.querySelectorAll('#lead-form').forEach(function(form){
    var msg=form.querySelector('.form-msg');
    var say=function(t,cls){msg.textContent=t;msg.className='form-msg '+(cls||'');};
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      var bad=null;
      form.querySelectorAll('[required]').forEach(function(f){
        var empty=!f.value.trim();f.setAttribute('aria-invalid',empty);if(empty&&!bad)bad=f;
      });
      if(bad){say('Complete este campo para enviar la solicitud.','err');bad.focus();return;}
      var data={};new FormData(form).forEach(function(v,k){data[k]=v;});
      if(FORM_ENDPOINT){
        say('Enviando...');
        fetch(FORM_ENDPOINT,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)})
          .then(function(r){if(!r.ok)throw 0;form.reset();say('Solicitud recibida. Nos comunicaremos con usted por WhatsApp en los próximos días.','ok');})
          .catch(function(){say('No se pudo enviar la solicitud. Revise su conexión e inténtelo nuevamente.','err');});
      }else{
        // Abre WhatsApp en otra pestaña con la solicitud escrita; la persona solo presiona enviar
        var texto='Buen día, solicito acceso anticipado a BusMetrics.\n\n'+
          'Nombre: '+data.nombre+'\nCooperativa o empresa: '+data.empresa+'\nNúmero de buses: '+data.buses+'\nWhatsApp: '+data.whatsapp;
        var url='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(texto);
        window.open(url,'_blank','noopener');
        say('Abrimos WhatsApp en otra pestaña con su solicitud escrita. Presione enviar para completarla. ','ok');
        var link=document.createElement('a');
        link.href=url;link.target='_blank';link.rel='noopener';link.textContent='¿No se abrió? Ábralo aquí.';
        msg.appendChild(link);
      }
    });
  });

  // Prototipo: flota simulada
  var fleet=document.getElementById('fleet');
  if(fleet){
    // Riesgo de ejemplo (en %) cada 1.000 km de uso, sin y con reporte del conductor
    var parts=[
      {n:'Frenos y zapatas',limite:17300,normal:[0,0,1,2,4,6,9,13,17,22,28,33,39,46,52,58,63,69,73,78,82,85,88,91,93,95,96,97,98,98,99,99,99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100],reporte:[0,0,2,5,10,16,23,30,38,46,53,60,66,71,76,80,83,86,89,91,93,94,96,97,97,98,99,99,99,99,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]},
      {n:'Válvulas de aire',limite:32900,normal:[0,0,0,1,2,3,4,5,7,9,11,13,15,17,20,22,25,27,30,33,36,39,42,44,47,50,53,56,58,61,63,66,68,70,72,74,76,78,80,82,83,85,86,87,88,89,90,91,92,93,94,94,95,96,96,97,97,97,98,98,98],reporte:[0,0,1,3,5,8,11,14,18,22,26,30,34,38,42,45,49,53,56,59,62,65,68,70,72,75,77,79,80,82,83,85,86,87,88,89,90,91,92,93,94,94,95,95,96,96,97,97,97,98,98,98,98,98,99,99,99,99,99,99,99]},
      {n:'Embrague',limite:49000,normal:[0,0,0,0,0,1,1,2,2,3,4,4,5,6,7,9,10,11,12,14,15,17,19,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,61,63,65,67,68,70,72,73,75,76,78,79,80,81,83,84,85],reporte:null},
      {n:'Neumáticos delanteros',limite:43000,normal:[0,0,0,0,0,0,1,1,2,2,3,3,4,5,6,8,9,10,12,13,15,17,19,21,23,26,28,30,33,35,38,40,43,45,48,51,53,56,58,61,63,66,68,70,72,74,76,78,80,82,83,85,86,87,89,90,91,92,93,94,94],reporte:null}
    ];
    var buses=['BUS-01','BUS-02','BUS-03','BUS-04'].map(function(n,i){
      return {name:n,km:[14500,6200,9800,3100][i],since:0,alert:''};
    });
    var sel=0;
    var symptom={'Vibración en frenos':'Frenos y zapatas','Fuga o ruido de aire':'Válvulas de aire'};
    var risk=function(b,p){
      var t=symptom[b.alert]===p.n&&p.reporte?p.reporte:p.normal,k=Math.min((b.km-b.since)/1000,t.length-1),i=Math.floor(k);
      return i>=t.length-1?t[i]:t[i]+(t[i+1]-t[i])*(k-i);
    };
    var state=function(b){var m=Math.max.apply(null,parts.map(function(p){return risk(b,p);}));
      return m>=70?['crit','Mandar al taller']:(m>=40?['warn','Preventivo']:['ok','Óptimo']);};
    var render=function(){
      fleet.innerHTML='';
      buses.forEach(function(b,i){
        var s=state(b),btn=document.createElement('button');
        btn.className='bus-row';btn.setAttribute('aria-pressed',i===sel);
        btn.innerHTML='<span><span class="dot '+s[0]+'"></span><b>'+b.name+'</b></span><span>'+b.km.toLocaleString('es')+' km · '+s[1]+'</span>';
        btn.onclick=function(){sel=i;render();};fleet.appendChild(btn);
      });
      var b=buses[sel],h='<h3>'+b.name+'</h3>';
      if(b.alert){h+='<p class="tag" style="margin:6px 0 12px">Reporte del conductor: '+b.alert+'</p>';}
      parts.forEach(function(p,j){
        var r=risk(b,p),left=r>=70?0:Math.max(0,p.limite-(b.km-b.since));
        h+='<div><b>'+p.n+'</b> · riesgo '+Math.round(r)+'%<br><small>'+(left?'Revisar en unos '+left.toLocaleString('es')+' km':'Revisar antes del próximo turno')+'</small></div><div class="bar '+(r>=70?'crit':r>=40?'warn':'ok')+'-b"><i style="width:'+Math.min(100,r)+'%"></i></div>';
      });
      h+='<button class="btn" id="reset">Registrar mantenimiento</button>';
      document.getElementById('inspector').innerHTML=h;
      document.getElementById('reset').onclick=function(){b.since=b.km;b.alert='';render();msg('Listo: '+b.name+' vuelve a empezar de cero.');};
      document.getElementById('odo').textContent=buses[pbus.selectedIndex].km.toLocaleString('es')+' km';
    };
    var pbus=document.getElementById('p-bus'),pm=document.getElementById('p-msg');
    var msg=function(t){pm.textContent=t;};
    buses.forEach(function(b){var o=document.createElement('option');o.textContent=b.name;pbus.appendChild(o);});
    pbus.onchange=function(){sel=pbus.selectedIndex;render();};
    document.getElementById('p-add').onclick=function(){buses[pbus.selectedIndex].km+=250;sel=pbus.selectedIndex;render();};
    document.querySelectorAll('[data-rep]').forEach(function(btn){
      btn.onclick=function(){var b=buses[pbus.selectedIndex];sel=pbus.selectedIndex;
        b.alert=btn.dataset.rep==='Todo normal'?'':btn.dataset.rep;
        render();msg('Reporte enviado: '+btn.dataset.rep+'.');};
    });
    render();
  }
})();
