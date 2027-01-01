// Lo propio de la web: portada, las 14 semanas, hojas para imprimir, menú de computadora y unión con el blog.
window.SITIO = function (u) {
  'use strict';
  const { P, E, esc, fila, icono, cubre, plegable, partes, NIV, MAT, LET, fLec, lecDe, sinPunto, kFam, TOTAL, ruta } = u, $ = s => document.querySelector(s), S = DATOS.semanas;
  const PASO = ['Escuchar', 'Pensar', 'Vivir', 'Anotar'], DEMO = 17; // la lección del agua
  const QUE = ['Lea el versículo y un texto corto. La fotografía ayuda a explicar.', 'Haga tres preguntas. Ellos piensan antes de ver la respuesta.', 'Lleve la lección a la cocina, al huerto o a la calle.', 'Cada hijo escribe o dibuja en su cuaderno, según su edad.'];
  const VIA = ['h1', 'c2', 'w2', 't3', 'c5', 'b6', 'c7', 'h8', 't9', 'h10', 'h11', 'h12', 't13', 'w14'], BOL = ['t1', 'h8', 't10', 'h11', 't12', 't13'];
  const X = MATERIAS(u);
  let entradas = [], demo = 0, eDia = 2, hora = 8, dep = 'La Paz';
  const TRI = '<svg class="tri" viewBox="0 0 30 20" role="img" aria-label="Bandera de Bolivia"><path fill="#D52B1E" d="M0 0h30v7H0z"/><path fill="#F9E300" d="M0 6.7h30v6.7H0z"/><path fill="#007934" d="M0 13.3h30V20H0z"/></svg>';
  // Los nueve departamentos: capital, fecha cívica, dónde va el nombre en el mapa, qué observar y qué preguntar
  const DEP = {
    'La Paz': ['La Paz', '16 de julio', 55, 160, 'El lago Titicaca, el Illimani y los Yungas. En un solo departamento hay nieve y hay selva.', '¿Por qué crece café en los Yungas y papa en el altiplano?'],
    Oruro: ['Oruro', '10 de febrero', 56, 234, 'El Sajama, la montaña más alta de Bolivia, y los rebaños de llamas.', '¿Cómo hizo Dios a la llama para vivir donde hace tanto frío?'],
    'Potosí': ['Potosí', '10 de noviembre', 84, 302, 'El Cerro Rico y el salar de Uyuni, el más grande del mundo.', '¿Qué vale más, la plata del cerro o la vida del minero?'],
    Cochabamba: ['Cochabamba', '14 de septiembre', 108, 202, 'El valle y sus huertas, y las mujeres de la Coronilla.', '¿Qué hace falta para que una semilla llegue a la mesa?'],
    Chuquisaca: ['Sucre', '25 de mayo', 161, 274, 'Sucre, la capital, donde se firmó la independencia en 1825.', '¿Qué es ser libre, y para qué sirve la libertad?'],
    Tarija: ['Tarija', '15 de abril', 158, 327, 'El valle de los viñedos y el Chaco, con su gas y su calor.', '¿Qué enseñó Jesús con la vid y sus ramas?'],
    'Santa Cruz': ['Santa Cruz de la Sierra', '24 de septiembre', 226, 220, 'Los llanos, las misiones de Chiquitos y el tajibo en flor.', '¿Cómo cuidamos el bosque y también sembramos?'],
    Beni: ['Trinidad', '18 de noviembre', 128, 122, 'Los ríos grandes, las pampas que se inundan y el ganado.', '¿Adónde va el agua que baja de las montañas?'],
    Pando: ['Cobija', '24 de septiembre', 62, 49, 'La selva amazónica y la cosecha de la castaña.', '¿Qué nos da un árbol que nadie plantó?']
  };
  // Fechas para enseñar en casa: mes, día, nombre y una idea
  const FECHAS = [[1, 22, 'Día del Estado Plurinacional', 'Busquen en la Constitución un derecho y un deber.'], [2, 10, 'Aniversario de Oruro', 'Busquen el Sajama en el mapa y averigüen cuánto mide.'], [3, 19, 'Día del Padre', 'Cada hijo escribe una carta de gracias.'], [3, 23, 'Día del Mar', 'Lean la historia de Eduardo Abaroa y conversen sobre el deber.'], [4, 12, 'Día del Niño', 'Lean cómo recibió Jesús a los niños.'], [4, 15, 'Aniversario de Tarija', 'Lean Juan 15 y dibujen una vid.'], [5, 25, 'Aniversario de Chuquisaca', 'Busquen Sucre en el mapa y cuenten qué pasó en 1809.'], [5, 27, 'Día de la Madre', 'Cuenten la historia de las mujeres de la Coronilla.'], [6, 6, 'Día del Maestro', 'Escriban a alguien que les enseñó algo bueno.'], [7, 16, 'Aniversario de La Paz', 'Conversen: ¿qué es ser libre?'], [8, 6, 'Día de la Independencia', 'Canten el himno y expliquen una estrofa.'], [8, 17, 'Día de la Bandera', 'Dibujen la bandera y digan qué recuerda cada color.'], [9, 14, 'Aniversario de Cochabamba', 'Planten una semilla.'], [9, 24, 'Aniversario de Santa Cruz y de Pando', 'Ubiquen los dos departamentos y comparen su clima.'], [10, 1, 'Día del Árbol', 'Planten o cuiden un árbol.'], [11, 10, 'Aniversario de Potosí', 'Conversen sobre el trabajo justo.'], [11, 18, 'Aniversario del Beni', 'Sigan un río en el mapa, desde donde nace.'], [12, 25, 'Navidad', 'Lean Lucas 2 en familia.']];
  const MESN = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
  function fecha() {
    const h = new Date(), y = h.getFullYear(), hoy = Date.UTC(y, h.getMonth(), h.getDate()), q = FECHAS.map(f => { let t = Date.UTC(y, f[0] - 1, f[1]); if (t < hoy) t = Date.UTC(y + 1, f[0] - 1, f[1]); return [Math.round((t - hoy) / 864e5), f]; }).sort((a, b) => a[0] - b[0])[0], [n, f] = q;
    return `<div class="fbo"><p class="dbo"><b>${f[1]}</b>${MESN[f[0] - 1]}</p><div><small>${n ? n === 1 ? 'Es mañana' : 'Faltan ' + n + ' días' : 'Es hoy'}</small><b>${f[2]}</b><p>${f[3]}</p></div></div>`;
  }
  const fichaDep = () => { const d = DEP[dep]; return `<h3>${dep}</h3><dl><div><dt>Capital</dt><dd>${d[0]}</dd></div><div><dt>Su día</dt><dd>${d[1]}</dd></div></dl><p><b>Observen.</b> ${d[4]}</p><p><b>Conversen.</b> ${d[5]}</p>`; };
  const mapaDep = () => `<svg viewBox="-4 -4 328 ${GEO.H + 8}" class="mdep" role="group" aria-label="Mapa de Bolivia. Toque un departamento">${Object.entries(GEO.dep).map(([n, d]) => `<path d="${d}" data-a="dep:${n}" tabindex="0" role="button" aria-label="${n}" aria-pressed="${n === dep}"/>`).join('')}${Object.entries(DEP).map(([n, d]) => `<text x="${d[2]}" y="${d[3]}">${n}</text>`).join('')}</svg>`;
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.mdep path')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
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
  const OPINA = 'https://educacionparapadrescristianos.blogspot.com/p/opiniones-de-los-padres.html', opina = () => `<section class="sec opinar" id="opiniones"><div><h2>Queremos escucharle</h2><p>¿Qué le gustó a su familia? ¿Qué podemos mejorar? Cuéntenos, o deje unas palabras de ánimo para otros padres de Bolivia.</p></div><a class="bot" href="${OPINA}" target="_top">Dar mi opinión</a></section>`;
  const blog = () => !entradas.length ? '' : `<section class="sec" id="articulos"><h2>Del blog</h2><div class="arts">${entradas.map(x => `<a href="${esc(x.u)}" target="_top">${x.i ? `<img src="${esc(x.i)}" alt="" loading="lazy">` : ''}<b>${esc(x.t)}</b><span>${esc(x.r)}</span></a>`).join('')}</div></section>`;

  // Lectura y números, por edad: una tarjeta de color para cada edad, con una pregunta que invita a entrar
  const INVITA = { 1: ['Su primer libro empieza aquí', '¿Qué palabra empieza así?'], 2: ['Ya lee. Ahora descubre', '¿Qué cuenta esta lectura?'], 3: ['Piensa por sí mismo', '¿Cuál es la idea más importante?'], 4: ['Da razones y convence', '¿Está usted de acuerdo con el autor?'] };
  const cara = n => `<div class="eda">${ima('edad' + n)}<div><h3>${NIV[n]}</h3><p>${INVITA[n][0]}</p></div></div>`;
  const ficha = (m, n, d, t, k) => { if (m === 'lec') return `${IMG[k] ? ima(k) : ima('m-4r')}<span><small>Lectura</small><b>${t}</b><em>${INVITA[n][1]}</em><i>Abrir ${ICONO.sigue}</i></span>`;
    const e = NUMEROS.dia(n, d).ej, q = e.map(x => String(x.q)).find(x => x.length < 46 && !/[<{]/.test(x)); return `<u aria-hidden="true">${['1 2 3', '345', '( + )', '− 5 +'][n - 1]}</u><span><small>Números</small><b>${t}</b><em>${q ? 'Reto de hoy: ' + q : '¿Lo resuelven juntos?'}</em><i>Abrir ${ICONO.sigue}</i></span>`; };

  const cabeza = (t, s) => `<header class="cabeza"><h1>${t}</h1><p>${s}</p></header>`;
  const GUIA = [['hoy', 'Clase de hoy', 'Dar la clase de hoy', 'm-padres', '#B8371F', 'Una lección lista para toda la familia.'], ['clases', 'Clases por edad', 'Ver lo de mi hijo', 'edad2', '#8A5A00', 'De 5 a 7, de 8 a 10, de 11 a 13 y de 14 o más.'], ['materias', 'Materias', 'Buscar un tema', 't2', '#0F6B5C', 'Historia, aritmética, ciencias y todas las demás.'], ['consultar', 'Consultar', 'Abrir la Biblia o el diccionario', 'biblia', '#1F5B8A', 'Versículos y palabras, con su significado.'], ['maestro', 'Sección del Maestro', 'Aprender a enseñar', 'maestro', '#4A3B8F', 'Cómo preparar una clase y planear el año.'], ['guia', 'Ayuda', 'Empezar desde cero', 'm-cuaderno', '#8E1B4B', 'Cómo empezar y qué hay en cada parte.']];
  const PAG = {
    portada() {
      const d = E.dia, va = d > 0 && d < TOTAL || Object.keys(E.hecho).length, x = d < TOTAL ? lecDe(d) : null, h = new Date().getHours(), v = lecDe(Math.floor(Date.now() / 864e5) % TOTAL).l.verso;
      const muro = [['m-preguntas', 't1', 'm-4r', 'h11'], ['t10', 'm-padres', 'w8', 'edad1'], ['edad4', 'b8', 'maestro', 't13']];
      return { t: 'Inicio', h: `<section class="ini ancho"><div class="ini-t"><p class="para">${TRI}Para las familias de Bolivia</p><h1>Su casa es la primera escuela de Bolivia</h1><p>${h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'}, papá y mamá. Aquí tienen clases listas, con la Biblia en el centro y Bolivia en cada lección: nuestra historia, nuestra tierra y nuestro trabajo.</p>
        <div class="acc"><button class="bot" data-a="ir:hoy">${va && x ? `Seguir en la semana ${x.s.n}` : 'Comenzar la primera clase'}</button><button class="bot claro" data-a="baja:guia">¿Qué hay en esta página?</button></div><p class="nota">Es gratis y no hay que registrarse.</p></div>
        <div class="muro" aria-hidden="true">${muro.map(c => `<div><div>${[...c, ...c].map(k => ima(k, '', 1)).join('')}</div></div>`).join('')}</div></section><div class="ancho aguayo" aria-hidden="true"></div>
      <section class="sec" id="guia"><h2>¿Qué quiere hacer?</h2><p class="baja">Toque una tarjeta. El nombre de arriba es el mismo del menú.</p><div class="guia6">${GUIA.map(g => `<button data-a="ir:${g[0]}" style="--c:${g[4]}">${ima(g[3])}<span><small>${g[1]}</small><b>${g[2]}</b><i>${g[5]}</i></span></button>`).join('')}</div></section>
      <section class="sec" id="dia"><h2>Así puede ser su mañana</h2><p class="baja">Toque la edad de su hijo y la hora en que comienzan.</p><div class="caras">${[1, 2, 3, 4].map(n => `<button data-a="edia:${n}" aria-pressed="${n === eDia}">${ima('edad' + n)}<b>${NIV[n]}</b></button>`).join('')}</div><div id="plan">${manana()}</div></section>
      <section class="sec demo"><h2>Una clase, cuatro pasos</h2><p class="baja">Toque cada paso. El ejemplo es la lección «${sinPunto(lecDe(DEMO).l.titulo)}», de la semana 4.</p>
        <div class="dm"><div class="df">${ima('t4', 'El río Beni, Bolivia')}</div><div class="dd"><div class="dp" role="tablist" aria-label="Pasos de la clase">${PASO.map((p, k) => `<button role="tab" id="dt${k}" aria-controls="dv" aria-selected="${k === demo}" data-a="demo:${k}">${p}</button>`).join('')}</div><p class="dq" id="dq">${QUE[demo]}</p><div id="dv" role="tabpanel" aria-labelledby="dt${demo}">${muestra()}</div><button class="ver" data-a="ir:lec/${DEMO}/0">Abrir la lección completa</button></div></div></section>
      <section class="sec"><div class="cab-via"><h2>El camino de catorce semanas</h2><div class="fl"><button data-a="via:-1" aria-label="Semanas anteriores">${ICONO.atras}</button><button data-a="via:1" aria-label="Semanas siguientes">${ICONO.sigue}</button></div></div><p class="baja">Primero, los principios de la Biblia. Desde la semana 8, Bolivia. Deslice para ver todas.</p>
        <div class="via" tabindex="0" aria-label="Las catorce semanas">${S.map(s => `<button data-a="ir:sem/0/${s.n}">${ima(VIA[s.n - 1])}<span><small>Semana ${s.n}</small><b>${sinPunto(s.titulo)}</b></span></button>`).join('')}</div><button class="bot claro todo" data-a="ir:clases">Ver las 14 semanas</button></section>
      ${X.portada()}
      <section class="sec" id="bolivia"><h2>Bolivia es nuestro salón de clases</h2><p class="baja">Nueve departamentos, una sola patria. Toque el suyo en el mapa.</p><div class="patria">${mapaDep()}<div><div id="fdep" role="status">${fichaDep()}</div>${fecha()}</div></div><p class="baja">Ahora toque una foto para abrir su lección.</p><div class="bol">${BOL.map(k => { const q = (k.slice(1) - 1) * 5 + 'bhtcw'.indexOf(k[0]); return `<button data-a="ir:lec/${q}/0">${ima(k)}<span><b>${sinPunto(lecDe(q).l.titulo)}</b><small>${IMG[k].o || IMG[k].t}</small></span></button>`; }).join('')}</div></section>
      <section class="ancho vdh"><blockquote>${v.t}<cite>${v.r}</cite></blockquote><div class="libros2"><button data-a="ir:leebib">${FOTO('biblia', '', 0)}<b>Biblia</b><span>Reina-Valera 1960</span></button><button data-a="ir:leedic">${FOTO('webster', '', 0)}<b>Diccionario</b><span>Noah Webster, 1828</span></button></div><button class="campo-b" data-a="ir:buscar">${ICONO.lupa}Busque una palabra o un versículo</button></section>
      <section class="sec mae">${ima('m-4r', 'Un hombre mayor lee un libro')}<div><h2>Usted también aprende</h2><p>La Sección del Maestro le enseña a preparar una clase con cuatro pasos, a hacer preguntas que hacen pensar y a armar el currículo de su familia.</p><ol>${[['Re-Investigar', 'Qué dice la Biblia y qué significan las palabras.'], ['Razonar', 'Qué verdad enseña.'], ['Relacionar', 'Cómo toca la vida de su hijo.'], ['Registrar', 'Qué escribimos en el cuaderno.']].map(r => `<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol><button class="bot" data-a="ir:maestro">Entrar a la Sección del Maestro</button></div></section>
      <div id="blog">${opina()}${blog()}</div>
      <section class="sec preg4"><h2>Preguntas de los padres</h2>${[
        ['¿Para quién es esta página?', '<p>Para padres y madres que viven en Bolivia. Las fechas cívicas, las leyes, el dinero, las plantas y los ejemplos son bolivianos. Si usted vive en otro país, le servirán las lecciones de la Biblia, pero consulte las leyes de su lugar.</p>'],
        ['No soy profesor. ¿Puedo enseñar?', '<p>Sí. Usted aprende junto con sus hijos. Lea la lección la noche anterior: son cinco minutos.</p><button class="ver" data-a="ir:tema/empezar">Cómo empezar</button>'],
        ['Tengo hijos de distintas edades. ¿Qué hago?', '<p>Todos escuchan la misma lección. Después, cada uno hace la tarea de su edad.</p><button class="ver" data-a="ir:mt/m-edades">Cómo enseñar a varias edades</button>'],
        ['¿Por dónde comienzo, si hay tanto?', '<p>Comience con la «Clase de hoy» y siga las catorce semanas. Use las «Materias» para profundizar lo que más le interese a su hijo.</p><button class="ver" data-a="ir:hoy">Abrir la clase de hoy</button>'],
        ['¿Puedo imprimir las clases?', '<p>Sí. Al final de cada lección y de cada tema hay un botón para imprimir.</p>'],
        ['¿Tengo que registrarme?', '<p>No. Entre y use todo el material. No pedimos nombres ni datos de sus hijos.</p>']].map(q => plegable(q[0], q[1])).join('')}</section>` };
    },
    clases: () => ({ t: 'Clases por edad', h: `${cabeza('Clases por edad', 'Toque la edad de su hijo. Verá su horario, sus lecturas, sus números y las catorce semanas.')}${edades()}<div class="titulo"><h2>Las 14 semanas, para toda la familia</h2></div><p class="suave">Si tiene hijos de varias edades, comience aquí: todos escuchan la misma lección.</p><h3 class="sub3">Semanas 1 a 7: los principios</h3>${semanas(0, 7)}<h3 class="sub3">Semanas 8 a 14: Bolivia</h3>${semanas(7, 14)}` }),
    imprime(d, ed) {
      d = +d; if (!(d >= 0 && d < TOTAL)) throw new Error('lección'); const { s, l } = lecDe(d), n = ed ? [+ed] : [1, 2, 3, 4]; if (ed && !NIV[+ed]) throw new Error('edad');
      return { t: 'Hoja para imprimir', h: `<div class="noimp"><button class="bot" data-a="imprimir">Imprimir esta hoja</button></div><article class="papel"><p class="cab">Semana ${s.n}. ${sinPunto(s.titulo)}. ${MAT[l.materia]}</p><h1>${sinPunto(l.titulo)}</h1>
        <div class="pf">${FOTO(fLec(d), '', 0)}<blockquote class="verso">${l.verso.t}<cite>${l.verso.r}</cite></blockquote></div><p><b>Prepare:</b> ${l.necesita}</p>
        <h2>1. Escuchar</h2>${l.texto.map(p => `<p>${p}</p>`).join('')}${DIBUJO(l.dibujo)}<h2>2. Pensar</h2><ol>${l.preguntas.map(q => `<li><b>${q.q}</b><br>${q.r}</li>`).join('')}</ol><h2>3. Vivir</h2><p>${l.vida}</p><p><b>Recuerden:</b> ${s.idea}</p>
        <h2>4. Anotar</h2>${n.map(k => `<p><b>${NIV[k]}.</b> ${l.tareas[k - 1]}</p>`).join('')}<p class="cab">Educación Cristiana En Casa. Bolivia</p></article>` };
    }
  };

  // ---- Menú: siete secciones, las partes de cada una y el camino hasta la página abierta ----
  // ruta, nombre, páginas que abarca, ícono, y sus partes: ruta, nombre, páginas que abarca
  ICONO.rejilla = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z"/></svg>';
  const MENU = [
    ['portada', 'Inicio', /^portada$/, 'inicio'],
    ['hoy', 'Clase de hoy', /^hoy$/, 'hoy'],
    ['clases', 'Clases por edad', /^(clases|edad|sem|lec|leeru|numu|imprime)$/, 'hijos', [['clases', 'Todas las edades y semanas', /^clases$/], ...[1, 2, 3, 4].map(n => ['edad/' + n, NIV[n], new RegExp('^(edad|sem|leeru|numu)/' + n + '(/|$)')])]],
    ['materias', 'Materias', /^(materias|materia|tm|alcance)$/, 'rejilla', [['materias', 'Todas las materias', /^(materias|materia|tm)(\/|$)/], ['alcance/1', 'Qué enseñar a cada edad', /^alcance/]]],
    ['consultar', 'Consultar', /^(consultar|buscar|leebib|leedic|biblia|libro|cap|pal|abc|estudiar|estudio|guardados)$/, 'consultar', [['consultar', 'Para hoy', /^consultar$/], ['leebib', 'Biblia', /^(leebib|biblia|libro|cap)(\/|$)/], ['leedic', 'Diccionario', /^(leedic|pal|abc)(\/|$)/], ['estudiar', 'Estudiar una palabra', /^(estudiar|estudio)(\/|$)/], ['guardados', 'Mis versículos', /^guardados$/], ['buscar', 'Buscar en todo', /^buscar$/]]],
    ['maestro', 'Sección del Maestro', /^(maestro|mt|curriculo|planes|plan|quitaplan)$/, 'maestro', [['maestro', 'Cómo enseñar', /^(maestro|mt)(\/|$)/], ['planes', 'Preparar mis lecciones', /^(planes|plan|quitaplan)(\/|$)/], ['curriculo', 'Planear mi año', /^curriculo/]]],
    ['guia', 'Ayuda', /^(guia|tema|letra|creditos)$/, 'ayuda', [['guia', 'Preguntas y respuestas', /^(guia|tema\/(?!sobre))/], ['letra', 'Tamaño de letra', /^letra$/], ['tema/sobre', 'Sobre esta página', /^(tema\/sobre|creditos)$/]]]
  ];
  const dia = d => +d === Math.min(E.dia, TOTAL - 1), seccion = r => { const [p, d] = r.split('/'); return MENU.find(m => m[2].test(p === 'lec' && dia(d) ? 'hoy' : p)) || MENU[0]; };
  const nav = r => `<nav aria-label="Secciones">${MENU.map(m => `<button data-a="menuir:${m[0]}"${seccion(ruta()) === m ? ' aria-current="page"' : ''}>${m[1]}</button>`).join('')}</nav>`;
  // Los pasos que llevan a la página abierta, debajo de las partes de la sección
  function camino(r) {
    const [p, a, b, c] = r.split('/'), sem = (n, s) => ['sem/' + (n || 0) + '/' + s, 'Semana ' + s];
    if (p === 'sem') return [+a ? ['edad/' + a, NIV[a]] : 0, [0, 'Semana ' + b]];
    if (p === 'lec') return [dia(a) ? 0 : c ? ['edad/' + c, NIV[c]] : 0, sem(c, Math.floor(a / 5) + 1), [0, sinPunto(lecDe(+a).l.titulo)]];
    if (p === 'imprime') return [sem(0, Math.floor(a / 5) + 1), ['lec/' + a + '/0', sinPunto(lecDe(+a).l.titulo)], [0, 'Hoja para imprimir']];
    if (p === 'leeru' || p === 'numu') return [['edad/' + a, NIV[a]], sem(a, Math.floor(b / 5) + 1), [0, (p === 'numu' ? 'Números' : 'Leer y escribir') + ', día ' + (b % 5 + 1)]];
    if (p === 'materia' || p === 'tm') { const m = CURSOS.find(x => x.id === a); return p === 'tm' ? [['materia/' + a, m.t], [0, m.tm[+b].t]] : [[0, m.t]]; }
    if (p === 'mt') return [[0, DATOS.maestro.grupos.flatMap(g => g.temas).find(x => x.id === a).titulo]];
    if (p === 'plan' || p === 'quitaplan') return [['planes', 'Preparar mis lecciones'], [0, p === 'plan' ? 'Mi lección' : 'Borrar']];
    if (p === 'libro' || p === 'cap') return [['leebib', 'Biblia'], ...(p === 'cap' ? [['libro/' + a, LIBROS[a][0]], [0, 'Capítulo ' + b]] : [[0, LIBROS[a][0]]])];
    if (p === 'pal' || p === 'abc') return [['leedic', 'Diccionario'], [0, p === 'abc' ? 'Empiezan con ' + esc(a) : ($('#app .voz h1') || {}).innerHTML || 'Palabra']];
    if (p === 'estudio') return [['estudiar', 'Estudiar una palabra'], [0, esc(a[0].toUpperCase() + a.slice(1))]];
    if (p === 'tema' && a !== 'sobre') return [[0, sinPunto(DATOS.guia.find(x => x.id === a).titulo)]];
    if (p === 'creditos') return [['tema/sobre', 'Sobre esta página'], [0, 'Créditos de las imágenes']];
    return [];
  }
  function ubica(r) {
    const m = seccion(r), z = $('#ubica'), q = $('#barra'); z.hidden = m === MENU[0];
    q.innerHTML = MENU.slice(0, 5).map(x => `<button data-a="menuir:${x[0]}"${x === m ? ' aria-current="page"' : ''}>${ICONO[x[3]]}<span>${{ hoy: 'Hoy', clases: 'Por edad' }[x[0]] || x[1]}</span></button>`).join('');
    if (z.hidden) { z.innerHTML = ''; return; } let pasos = []; try { pasos = LIBROS_LISTO(r) ? camino(r).filter(Boolean) : []; } catch (e) { }
    z.innerHTML = (m[4] ? `<nav class="partes" aria-label="${m[1]}">${m[4].map(x => `<button data-a="menuir:${x[0]}"${x[2].test(r) ? ' aria-current="page"' : ''}>${x[1]}</button>`).join('')}</nav>` : '') + (pasos.length ? `<nav class="miga" aria-label="Usted está en"><span>Usted está en:</span><ol>${[[m[0], m[1]], ...pasos].map(x => `<li>${x[0] ? `<button data-a="menuir:${x[0]}">${x[1]}</button>` : `<b aria-current="page">${x[1]}</b>`}</li>`).join('')}</ol></nav>` : '');
    const s = z.querySelector('.partes [aria-current]'); if (s) { const n = s.parentNode; n.scrollLeft = s.offsetLeft - (n.clientWidth - s.offsetWidth) / 2; }
  }
  const LIBROS_LISTO = r => !/^(cap|libro)\//.test(r) || !!window.LIBROS;
  const cajon = opc => `${opc('portada', ICONO.inicio, 'Inicio')}${opc('hoy', ICONO.hoy, 'Clase de hoy')}${MENU.slice(2).map(m => `<h2>${m[1]}</h2>${m[4].map(x => opc(x[0], /^edad/.test(x[0]) ? MINI(x[0].replace('/', '')) : ICONO[{ leebib: 'biblia', leedic: 'dic', estudiar: 'lectura', guardados: 'marca', buscar: 'lupa', planes: 'lapiz', curriculo: 'plan', 'alcance/1': 'plan', letra: 'letra', 'tema/sobre': 'foto' }[x[0]] || m[3]], x[1])).join('')}`).join('')}`;
  $('#pie').innerHTML = `<div><p class="pm"><img src="logo.png" alt="">Educación Cristiana En Casa</p><p class="para">${TRI}Material para las familias de Bolivia, en sus nueve departamentos</p><div class="pl">${[...MENU.slice(1).map(m => [m[0], m[1]]), ['tema/sobre', 'Sobre esta página'], ['creditos', 'Créditos de las imágenes']].map(x => `<button data-a="menuir:${x[0]}">${x[1]}</button>`).join('')}<a href="${OPINA}" target="_top">Opiniones de los padres</a></div><p>«Instruye al niño en su camino, Y aun cuando fuere viejo no se apartará de él.» Proverbios 22:6</p></div>`;

  // ---- Unión con el blog: él manda sus entradas como texto, y esta página le dice en qué sección está ----
  const marco = window.parent !== window, avisa = m => { if (marco) parent.postMessage(Object.assign({ ecc: 1 }, m), '*'); }, https = s => { try { const x = new URL(s); return x.protocol === 'https:' ? x.href : ''; } catch (e) { return ''; } };
  if (marco) addEventListener('message', e => {
    if (e.source !== parent || !e.data || e.data.ecc !== 1 || !Array.isArray(e.data.entradas)) return;
    entradas = e.data.entradas.slice(0, 6).map(x => ({ t: String(x.t || '').slice(0, 140), r: String(x.r || '').slice(0, 180), u: https(x.u), i: https(x.i) })).filter(x => x.t && x.u);
    const b = $('#blog'); if (b) b.innerHTML = opina() + blog();
  });
  let listo = 0;
  return { cara, ficha, cabeza, cajon, P: Object.assign(PAG, X.P), nav, paso(r, t) { ubica(r); document.title = (r === 'portada' ? '' : t + ' | ') + 'Educación Cristiana En Casa'; avisa({ ruta: r === 'portada' ? '' : r, listo: !listo }); listo = 1; },
    A: { ...X.A, dep(n) { if (!DEP[n]) return; dep = n; document.querySelectorAll('.mdep path').forEach(p => p.setAttribute('aria-pressed', p.getAttribute('aria-label') === n)); $('#fdep').innerHTML = fichaDep(); }, demo(k) { demo = +k; document.querySelectorAll('.dp button').forEach((b, i) => b.setAttribute('aria-selected', i === demo)); const v = $('#dv'); v.setAttribute('aria-labelledby', 'dt' + demo); v.innerHTML = muestra(); $('#dq').textContent = QUE[demo]; },
      edia(n) { eDia = +n; document.querySelectorAll('.caras button').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === eDia)); $('#plan').innerHTML = manana(); },
      via(n) { const v = $('.via'); v.scrollBy({ left: n * v.clientWidth * .8, behavior: 'smooth' }); }, baja(i) { $('#' + i).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, imprimir() { print(); } } };
};
