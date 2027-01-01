// Lo propio de la web: portada, las 14 semanas, hojas para imprimir, menú de computadora y unión con el blog.
window.SITIO = function (u) {
  'use strict';
  const { P, E, esc, fila, icono, cubre, plegable, partes, NIV, MAT, LET, fLec, lecDe, sinPunto, kFam, TOTAL, ruta } = u, $ = s => document.querySelector(s), S = DATOS.semanas;
  const PASO = ['Escuchar', 'Pensar', 'Vivir', 'Anotar'], DEMO = 17; // la lección del agua
  const QUE = ['Lea el versículo y un texto corto. La fotografía ayuda a explicar.', 'Haga tres preguntas. Ellos piensan antes de ver la respuesta.', 'Lleve la lección a la cocina, al huerto o a la calle.', 'Cada hijo escribe o dibuja en su cuaderno, según su edad.'];
  const VIA = ['h1', 'c2', 'w2', 't3', 'c5', 'b6', 'c7', 'h8', 't9', 'h10', 'h11', 'h12', 't13', 'w14'], BOL = ['t1', 'h8', 't10', 'h11', 't12', 't13'];
  const X = MATERIAS(u);
  let entradas = [], demo = 0, eDia = 2, hora = 8;
  const ima = (k, alt = '', ya) => `<img src="img/${IMG[k].f}.jpg" width="${IMG[k].w}" height="${IMG[k].h}" alt="${alt}"${ya ? '' : ' loading="lazy"'}>`;
  // El horario de cada edad, con la hora de cada parte; el largo de cada bloque es su tiempo
  function manana() {
    let m = hora * 60; const t0 = m, P0 = DATOS.edades[eDia - 1].partes.filter(p => p.t === 'tiempo').map(p => p.h.split('|')), re = k => `${Math.floor(k / 60)}:${String(k % 60).padStart(2, '0')}`, di = Math.min(E.dia, TOTAL - 1);
    const filas = P0.map(([q, t]) => { const n = parseInt(t), ir = /lección/i.test(q) ? 'lec/' + di + '/0' : /números/i.test(q) ? 'numu/' + eDia + '/0' : /letra|leer/i.test(q) ? 'leeru/' + eDia + '/0' : '', c = /lección/i.test(q) ? 'p1' : /números/i.test(q) ? 'p3' : /letra|leer|investigar/i.test(q) ? 'p2' : /descanso|jugar/i.test(q) ? 'p4' : 'p5', r = `<li class="${c}" style="--n:${n}"><time>${re(m)}</time><div><b>${q}</b><span>${n} minutos</span></div>${ir ? `<button class="ver" data-a="ir:${ir}">Abrir</button>` : ''}</li>`; m += n; return r; }).join(''), tot = m - t0;
    return `<div class="hora"><label for="hi">Comenzamos a las</label><select id="hi">${[7, 8, 9, 10, 14, 15, 16].map(k => `<option value="${k}"${k === hora ? ' selected' : ''}>${k}:00</option>`).join('')}</select></div><ol>${filas}</ol><p class="fin">Terminan a las <b>${re(m)}</b>. Son ${Math.floor(tot / 60)} ${tot < 120 ? 'hora' : 'horas'}${tot % 60 ? ' y ' + tot % 60 + ' minutos' : ''}, con descanso.</p><button class="ver" data-a="ir:edad/${eDia}">Ver todo lo de ${NIV[eDia]}</button>`;
  }
  document.addEventListener('change', e => { if (e.target.id === 'hi') { hora = +e.target.value; $('#plan').innerHTML = manana(); $('#hi').focus(); } });

  const semanas = (a, b) => `<div class="semanas">${S.slice(a, b).map(s => { const k = s.lecciones.filter((_, j) => kFam((s.n - 1) * 5 + j) in E.hecho).length; return `<button data-a="ir:sem/0/${s.n}">${MINI(LET[(+s.n + 1) % 5] + s.n)}<span><small>Semana ${s.n}${k === 5 ? ', terminada' : ''}</small><b>${sinPunto(s.titulo)}</b></span></button>`; }).join('')}</div>`;
  const edades = () => `<div class="edades4">${[1, 2, 3, 4].map(n => `<button data-a="ir:edad/${n}">${MINI('edad' + n)}<b>${NIV[n]}</b><span>${DATOS.edades[n - 1].frase}</span></button>`).join('')}</div>`;
  function muestra() {
    const { l } = lecDe(DEMO), n = [1, 2, 3, 4];
    return [`<blockquote class="verso">${l.verso.t}<cite>${l.verso.r}</cite></blockquote><p>${l.texto[0]}</p>`,
      `<ul class="lista">${l.preguntas.map(q => `<li>${q.q}</li>`).join('')}</ul>`, `<p>${l.vida}</p>`,
      `<dl>${n.map(k => `<dt>${NIV[k]}</dt><dd>${l.tareas[k - 1]}</dd>`).join('')}</dl>`][demo];
  }
  const blog = () => !entradas.length ? '' : `<section class="sec" id="articulos"><h2>Del blog</h2><div class="arts">${entradas.map(x => `<a href="${esc(x.u)}" target="_top">${x.i ? `<img src="${esc(x.i)}" alt="" loading="lazy">` : ''}<b>${esc(x.t)}</b><span>${esc(x.r)}</span></a>`).join('')}</div></section>`;

  const PAG = {
    portada() {
      const d = E.dia, va = d > 0 && d < TOTAL || Object.keys(E.hecho).length, x = d < TOTAL ? lecDe(d) : null, h = new Date().getHours(), v = lecDe(Math.floor(Date.now() / 864e5) % TOTAL).l.verso;
      const muro = [['m-preguntas', 't1', 'm-4r', 'h11'], ['t10', 'm-padres', 'w8', 'edad1'], ['edad4', 'b8', 'maestro', 't13']];
      return { t: 'Inicio', h: `<section class="ini ancho"><div class="ini-t"><p class="saludo">${h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'}, papá y mamá</p><h1>Su casa es la primera escuela</h1><p>Catorce semanas de clases listas, con la Biblia en el centro y Bolivia en cada lección. Usted abre, lee y conversa. Sus hijos aprenden juntos, cada uno según su edad.</p>
        <div class="acc"><button class="bot" data-a="ir:hoy">${va && x ? `Seguir en la semana ${x.s.n}` : 'Comenzar la primera clase'}</button><button class="bot claro" data-a="baja:dia">Armar mi mañana</button></div><p class="nota">Es gratis y no hay que registrarse.</p></div>
        <div class="muro" aria-hidden="true">${muro.map(c => `<div><div>${[...c, ...c].map(k => ima(k, '', 1)).join('')}</div></div>`).join('')}</div></section>
      <section class="sec" id="dia"><h2>Así puede ser su mañana</h2><p class="baja">Toque la edad de su hijo y la hora en que comienzan.</p><div class="caras">${[1, 2, 3, 4].map(n => `<button data-a="edia:${n}" aria-pressed="${n === eDia}">${ima('edad' + n)}<b>${NIV[n]}</b></button>`).join('')}</div><div id="plan">${manana()}</div></section>
      <section class="sec demo"><h2>Una clase, cuatro pasos</h2><p class="baja">Toque cada paso. El ejemplo es la lección «${sinPunto(lecDe(DEMO).l.titulo)}», de la semana 4.</p>
        <div class="dm"><div class="df">${ima('t4', 'El río Beni, Bolivia')}</div><div class="dd"><div class="dp" role="tablist" aria-label="Pasos de la clase">${PASO.map((p, k) => `<button role="tab" id="dt${k}" aria-controls="dv" aria-selected="${k === demo}" data-a="demo:${k}">${p}</button>`).join('')}</div><p class="dq" id="dq">${QUE[demo]}</p><div id="dv" role="tabpanel" aria-labelledby="dt${demo}">${muestra()}</div><button class="ver" data-a="ir:lec/${DEMO}/0">Abrir la lección completa</button></div></div></section>
      <section class="sec"><div class="cab-via"><h2>El camino de catorce semanas</h2><div class="fl"><button data-a="via:-1" aria-label="Semanas anteriores">${ICONO.atras}</button><button data-a="via:1" aria-label="Semanas siguientes">${ICONO.sigue}</button></div></div><p class="baja">Primero, los principios de la Biblia. Desde la semana 8, Bolivia. Deslice para ver todas.</p>
        <div class="via" tabindex="0" aria-label="Las catorce semanas">${S.map(s => `<button data-a="ir:sem/0/${s.n}">${ima(VIA[s.n - 1])}<span><small>Semana ${s.n}</small><b>${sinPunto(s.titulo)}</b></span></button>`).join('')}</div><button class="bot claro todo" data-a="ir:clases">Ver las 14 semanas</button></section>
      ${X.portada()}
      <section class="sec"><h2>Bolivia también es el salón de clases</h2><p class="baja">Toque una foto para abrir su lección.</p><div class="bol">${BOL.map(k => { const q = (k.slice(1) - 1) * 5 + 'bhtcw'.indexOf(k[0]); return `<button data-a="ir:lec/${q}/0">${ima(k)}<span><b>${sinPunto(lecDe(q).l.titulo)}</b><small>${IMG[k].o || IMG[k].t}</small></span></button>`; }).join('')}</div></section>
      <section class="ancho vdh"><blockquote>${v.t}<cite>${v.r}</cite></blockquote><div class="libros2"><button data-a="ir:leebib">${FOTO('biblia', '', 0)}<b>Biblia</b><span>Reina-Valera 1909</span></button><button data-a="ir:leedic">${FOTO('webster', '', 0)}<b>Diccionario</b><span>Noah Webster, 1828</span></button></div><button class="campo-b" data-a="ir:buscar">${ICONO.lupa}Busque una palabra o un versículo</button></section>
      <section class="sec mae">${ima('m-4r', 'Un hombre mayor lee un libro')}<div><h2>Usted también aprende</h2><p>La Sección del Maestro le enseña a preparar una clase con cuatro pasos, a hacer preguntas que hacen pensar y a armar el currículo de su familia.</p><ol>${[['Re-Investigar', 'Qué dice la Biblia y qué significan las palabras.'], ['Razonar', 'Qué verdad enseña.'], ['Relacionar', 'Cómo toca la vida de su hijo.'], ['Registrar', 'Qué escribimos en el cuaderno.']].map(r => `<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol><button class="bot" data-a="ir:maestro">Entrar a la Sección del Maestro</button></div></section>
      <div id="blog">${blog()}</div>
      <section class="sec preg4"><h2>Preguntas de los padres</h2>${[
        ['No soy profesor. ¿Puedo enseñar?', '<p>Sí. Usted aprende junto con sus hijos. Lea la lección la noche anterior: son cinco minutos.</p><button class="ver" data-a="ir:tema/empezar">Cómo empezar</button>'],
        ['Tengo hijos de distintas edades. ¿Qué hago?', '<p>Todos escuchan la misma lección. Después, cada uno hace la tarea de su edad.</p><button class="ver" data-a="ir:mt/m-edades">Cómo enseñar a varias edades</button>'],
        ['¿Por dónde comienzo, si hay tanto?', '<p>Comience con la «Clase de hoy» y siga las catorce semanas. Use las materias para profundizar lo que más le interese a su hijo.</p><button class="ver" data-a="ir:materias">Ver las materias</button>'],
        ['¿Puedo imprimir las clases?', '<p>Sí. Al final de cada lección y de cada tema hay un botón para imprimir.</p>'],
        ['¿Dónde se guardan los nombres de mis hijos?', '<p>Solo en este aparato y en este navegador. No se envían a nadie. Si borra los datos del navegador, se pierden.</p>']].map(q => plegable(q[0], q[1])).join('')}</section>` };
    },
    clases: () => ({ t: 'Las 14 semanas', h: `<div class="titulo"><h2>Por edades</h2></div>${edades()}<div class="titulo"><h2>Semanas 1 a 7: los principios</h2></div>${semanas(0, 7)}<div class="titulo"><h2>Semanas 8 a 14: Bolivia</h2></div>${semanas(7, 14)}` }),
    imprime(d, ed) {
      d = +d; if (!(d >= 0 && d < TOTAL)) throw new Error('lección'); const { s, l } = lecDe(d), n = ed ? [+ed] : [1, 2, 3, 4]; if (ed && !NIV[+ed]) throw new Error('edad');
      return { t: 'Hoja para imprimir', h: `<div class="noimp"><button class="bot" data-a="imprimir">Imprimir esta hoja</button></div><article class="papel"><p class="cab">Semana ${s.n}. ${sinPunto(s.titulo)}. ${MAT[l.materia]}</p><h1>${sinPunto(l.titulo)}</h1>
        <div class="pf">${FOTO(fLec(d), '', 0)}<blockquote class="verso">${l.verso.t}<cite>${l.verso.r}</cite></blockquote></div><p><b>Prepare:</b> ${l.necesita}</p>
        <h2>1. Escuchar</h2>${l.texto.map(p => `<p>${p}</p>`).join('')}${DIBUJO(l.dibujo)}<h2>2. Pensar</h2><ol>${l.preguntas.map(q => `<li><b>${q.q}</b><br>${q.r}</li>`).join('')}</ol><h2>3. Vivir</h2><p>${l.vida}</p><p><b>Recuerden:</b> ${s.idea}</p>
        <h2>4. Anotar</h2>${n.map(k => `<p><b>${NIV[k]}.</b> ${l.tareas[k - 1]}</p>`).join('')}<p class="cab">Educación Cristiana En Casa</p></article>` };
    }
  };

  // ---- Menú de computadora ----
  const MENU = [['portada', 'Inicio', /^portada$/], ['hoy', 'Clase de hoy', /^(hoy|lec|leer|num|saltar)$/], ['clases', 'Currículo', /^(clases|edad|sem|leeru|numu|imprime)$/], ['materias', 'Materias', /^(materias|materia|tm|alcance)$/], ['maestro', 'Maestro', /^(maestro|mt|curriculo|planes|plan|quitaplan)$/], ['consultar', 'Consultar', /^(consultar|leebib|leedic|biblia|libro|cap|pal|estudio|guardados)$/], ['hijos', 'Mis hijos', /^(hijos|hijo|quitar)$/], ['guia', 'Ayuda', /^(guia|tema|letra|creditos)$/]];
  const nav = r => `<nav aria-label="Secciones">${MENU.map(m => `<button data-a="menuir:${m[0]}"${m[2].test(r) ? ' aria-current="page"' : ''}>${m[1]}</button>`).join('')}</nav>`;
  $('#pie').innerHTML = `<div><p class="pm"><img src="logo.png" alt="">Educación Cristiana En Casa</p><div class="pl">${[['clases', 'Currículo'], ['materias', 'Todas las materias'], ['maestro', 'Sección del Maestro'], ['consultar', 'Consultar'], ['tema/sobre', 'Sobre esta página'], ['letra', 'Tamaño de letra'], ['creditos', 'Créditos de las imágenes']].map(x => `<button data-a="menuir:${x[0]}">${x[1]}</button>`).join('')}</div><p>«Instruye al niño en su carrera: aun cuando fuere viejo no se apartará de ella.» Proverbios 22:6</p></div>`;

  // ---- Unión con el blog: él manda sus entradas como texto, y esta página le dice en qué sección está ----
  const marco = window.parent !== window, avisa = m => { if (marco) parent.postMessage(Object.assign({ ecc: 1 }, m), '*'); }, https = s => { try { const x = new URL(s); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
  if (marco) addEventListener('message', e => {
    if (e.source !== parent || !e.data || e.data.ecc !== 1 || !Array.isArray(e.data.entradas)) return;
    entradas = e.data.entradas.slice(0, 6).map(x => ({ t: String(x.t || '').slice(0, 140), r: String(x.r || '').slice(0, 180), u: https(x.u), i: https(x.i) })).filter(x => x.t && x.u);
    const b = $('#blog'); if (b) b.innerHTML = blog();
  });
  let listo = 0;
  return { P: Object.assign(PAG, X.P), nav, paso(r, t) { document.title = (r === 'portada' ? '' : t + ' | ') + 'Educación Cristiana En Casa'; avisa({ ruta: r === 'portada' ? '' : r, listo: !listo }); listo = 1; },
    A: { ...X.A, demo(k) { demo = +k; document.querySelectorAll('.dp button').forEach((b, i) => b.setAttribute('aria-selected', i === demo)); const v = $('#dv'); v.setAttribute('aria-labelledby', 'dt' + demo); v.innerHTML = muestra(); $('#dq').textContent = QUE[demo]; },
      edia(n) { eDia = +n; document.querySelectorAll('.caras button').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === eDia)); $('#plan').innerHTML = manana(); },
      via(n) { const v = $('.via'); v.scrollBy({ left: n * v.clientWidth * .8, behavior: 'smooth' }); }, baja(i) { $('#' + i).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, imprimir() { print(); } } };
};
