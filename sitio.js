// Lo propio de la web: portada, las 14 semanas, hojas para imprimir, menú de computadora y unión con el blog.
window.SITIO = function (u) {
  'use strict';
  const { P, E, esc, fila, icono, cubre, plegable, partes, NIV, MAT, LET, fLec, lecDe, sinPunto, kFam, TOTAL, ruta } = u, $ = s => document.querySelector(s), S = DATOS.semanas;
  const PASO = ['Escuchar', 'Pensar', 'Vivir', 'Anotar'], DEMO = 17; // la lección del agua
  const QUE = ['Lea el versículo y un texto corto. La fotografía ayuda a explicar.', 'Haga tres preguntas. Ellos piensan antes de ver la respuesta.', 'Lleve la lección a la cocina, al huerto o a la calle.', 'Cada hijo escribe o dibuja en su cuaderno, según su edad.'];
  let entradas = [], demo = 0;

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
      const d = E.dia, va = d > 0 && d < TOTAL || Object.keys(E.hecho).length, x = d < TOTAL ? lecDe(d) : null, i = IMG['m-preguntas'];
      return { t: 'Inicio', h: `<section class="ini"><div><h1>Enseñe a sus hijos en casa, con la Biblia abierta</h1><p>Aquí tiene catorce semanas de clases listas para leer, conversar y anotar. Cada hijo aprende según su edad, y toda la familia estudia junta.</p>
        <div class="acc"><button class="bot" data-a="ir:hoy">${va && x ? `Seguir en la semana ${x.s.n}` : 'Comenzar la primera clase'}</button><button class="bot claro" data-a="ir:clases">Ver las 14 semanas</button></div><p class="nota">Es gratis y no hay que registrarse.</p></div>
        <figure><img src="img/${i.f}.jpg" width="${i.w}" height="${i.h}" alt="Una madre lee con su hija junto a la ventana" fetchpriority="high"><figcaption>${i.o}</figcaption></figure></section>
      <section class="sec"><h2>¿A quién va a enseñar?</h2>${edades()}</section>
      <section class="sec demo"><h2>Una clase tiene cuatro pasos</h2><p class="baja">Toque cada paso para ver un ejemplo. Es la lección «${sinPunto(lecDe(DEMO).l.titulo)}», de la semana 4.</p>
        <div class="dm"><div class="dp" role="tablist" aria-label="Pasos de la clase">${PASO.map((p, k) => `<button role="tab" id="dt${k}" aria-controls="dv" aria-selected="${k === demo}" data-a="demo:${k}"><i>${k + 1}</i><span><b>${p}</b>${QUE[k]}</span></button>`).join('')}</div><div class="dv">${MINI(fLec(DEMO))}<div id="dv" role="tabpanel" aria-labelledby="dt${demo}">${muestra()}</div><button class="ver" data-a="ir:lec/${DEMO}/0">Abrir la lección completa</button></div></div></section>
      <section class="sec mae"><div><h2>También para el que enseña</h2><p>La Sección del Maestro le muestra cómo preparar una clase, cómo hacer preguntas que hacen pensar y cómo armar el currículo de su familia.</p><button class="bot" data-a="ir:maestro">Entrar a la Sección del Maestro</button></div>
        <ol>${[['Rebuscar', 'Busque qué dice la Biblia y qué significan las palabras.'], ['Razonar', 'Pregúntese qué verdad enseña.'], ['Relacionar', 'Únala a la vida de su hijo.'], ['Registrar', 'Escriba en el cuaderno lo aprendido.']].map(r => `<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol></section>
      <section class="sec"><h2>Biblia y diccionario, a la mano</h2><div class="libros2"><button data-a="ir:leebib">${FOTO('biblia', '', 0)}<b>Biblia</b><span>Reina-Valera 1909</span></button><button data-a="ir:leedic">${FOTO('webster', '', 0)}<b>Diccionario</b><span>Noah Webster, 1828</span></button></div><button class="campo-b" data-a="ir:buscar">${ICONO.lupa}Busque una palabra o un versículo</button></section>
      <div id="blog">${blog()}</div>
      <section class="sec preg4"><h2>Preguntas de los padres</h2>${[
        ['No soy profesor. ¿Puedo enseñar?', '<p>Sí. Usted aprende junto con sus hijos. Lea la lección la noche anterior: son cinco minutos.</p><button class="ver" data-a="ir:tema/empezar">Cómo empezar</button>'],
        ['¿Cuánto tiempo toma cada día?', '<p>Con dos horas alcanza para los pequeños. Los mayores pueden llegar a cuatro.</p><button class="ver" data-a="ir:tema/horario">Ver un horario</button>'],
        ['Tengo hijos de distintas edades. ¿Qué hago?', '<p>Todos escuchan la misma lección. Después, cada uno hace la tarea de su edad.</p><button class="ver" data-a="ir:mt/m-edades">Cómo enseñar a varias edades</button>'],
        ['¿Puedo imprimir las clases?', '<p>Sí. Al final de cada lección hay una hoja lista para imprimir, con las preguntas y las tareas.</p>'],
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
  const MENU = [['portada', 'Inicio', /^portada$/], ['hoy', 'Clase de hoy', /^(hoy|lec|leer|num|saltar)$/], ['clases', 'Currículo', /^(clases|edad|sem|leeru|numu|imprime)$/], ['maestro', 'Maestro', /^(maestro|mt|curriculo|planes|plan|quitaplan)$/], ['consultar', 'Consultar', /^(consultar|leebib|leedic|biblia|libro|cap|pal|estudio|guardados)$/], ['hijos', 'Mis hijos', /^(hijos|hijo|quitar)$/], ['guia', 'Ayuda', /^(guia|tema|letra|creditos)$/]];
  const nav = r => `<nav aria-label="Secciones">${MENU.map(m => `<button data-a="menuir:${m[0]}"${m[2].test(r) ? ' aria-current="page"' : ''}>${m[1]}</button>`).join('')}</nav>`;
  $('#pie').innerHTML = `<div><p class="pm"><img src="logo.png" alt="">Educación Cristiana En Casa</p><div class="pl">${[['clases', 'Currículo'], ['maestro', 'Sección del Maestro'], ['consultar', 'Consultar'], ['tema/sobre', 'Sobre esta página'], ['letra', 'Tamaño de letra'], ['creditos', 'Créditos de las imágenes']].map(x => `<button data-a="menuir:${x[0]}">${x[1]}</button>`).join('')}</div><p>«Instruye al niño en su carrera: aun cuando fuere viejo no se apartará de ella.» Proverbios 22:6</p></div>`;

  // ---- Unión con el blog: él manda sus entradas como texto, y esta página le dice en qué sección está ----
  const marco = window.parent !== window, avisa = m => { if (marco) parent.postMessage(Object.assign({ ecc: 1 }, m), '*'); }, https = s => { try { const x = new URL(s); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
  if (marco) addEventListener('message', e => {
    if (e.source !== parent || !e.data || e.data.ecc !== 1 || !Array.isArray(e.data.entradas)) return;
    entradas = e.data.entradas.slice(0, 6).map(x => ({ t: String(x.t || '').slice(0, 140), r: String(x.r || '').slice(0, 180), u: https(x.u), i: https(x.i) })).filter(x => x.t && x.u);
    const b = $('#blog'); if (b) b.innerHTML = blog();
  });
  let listo = 0;
  return { P: PAG, nav, paso(r, t) { document.title = (r === 'portada' ? '' : t + ' | ') + 'Educación Cristiana En Casa'; avisa({ ruta: r === 'portada' ? '' : r, listo: !listo }); listo = 1; },
    A: { demo(k) { demo = +k; document.querySelectorAll('.dp button').forEach((b, i) => b.setAttribute('aria-selected', i === demo)); const v = $('#dv'); v.setAttribute('aria-labelledby', 'dt' + demo); v.innerHTML = muestra(); }, imprimir() { print(); } } };
};
