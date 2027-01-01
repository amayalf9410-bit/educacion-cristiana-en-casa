(function () {
  'use strict';
  const { semanas, lectura, guia, edades, maestro } = DATOS, $ = s => document.querySelector(s), app = $('#app'), tope = $('#tope'), cajon = $('#cajon'), velo = $('#velo');
  const TOTAL = semanas.length * 5;
  const MAT = { biblia: 'Biblia', historia: 'Historia', tierra: 'La tierra', creacion: 'La creación', trabajo: 'Trabajo y casa', lectura: 'Leer y escribir', numeros: 'Números' };
  const NIV = { 1: '5 a 7 años', 2: '8 a 10 años', 3: '11 a 13 años', 4: '14 años o más' };
  const PASOS = ['Escuchar', 'Pensar', 'Vivir', 'Anotar'], DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  const MESES = ['Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sinPunto = s => s.replace(/\.$/, '');

  // ---- Lo que se guarda en el teléfono ----
  let E = { hijos: [], dia: 0, hecho: {}, grande: false, sig: 1 };
  try { const g = JSON.parse(localStorage.getItem('ensenar') || 'null'); if (g && typeof g === 'object') E = Object.assign(E, g, { hijos: [] }); } catch (e) { }
  const guardar = () => { try { localStorage.setItem('ensenar', JSON.stringify(E)); } catch (e) { } };
  const kFam = d => 'f' + d, kH = (h, m) => `${m}${h.id}-${E.dia}`, hijo = id => E.hijos.find(h => h.id === +id);
  const tamano = () => document.documentElement.classList.toggle('grande', !!E.grande);
  function aviso(t) { let a = $('#aviso'); if (!a) { a = document.createElement('div'); a.id = 'aviso'; a.className = 'aviso'; a.setAttribute('role', 'status'); app.append(a); } a.textContent = t; a.scrollIntoView({ block: 'center' }); }

  // ---- Piezas ----
  const fila = (a, img, t, s, o = {}) => `<button class="fila${o.si ? ' si' : ''}" data-a="${a}">${img}<span class="tx"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</span><span class="fin"${o.estado ? ` role="img" aria-label="${o.si ? 'Terminado' : 'Sin terminar'}"` : ' aria-hidden="true"'}>${o.si ? ICONO.hecho : ICONO.sigue}</span></button>`;
  const icono = n => `<span class="ic">${ICONO[n]}</span>`, cubre = (k, t, s, extra = '') => `<section class="cubre">${FOTO(k, '', 0)}<div><h1>${t}</h1>${s ? `<p>${s}</p>` : ''}${extra}</div></section>`;
  const plegable = (t, h, abierto) => `<details class="pliega"${abierto ? ' open' : ''}><summary>${t}</summary><div>${h}</div></details>`;
  const LET = 'bhtcw', fLec = d => LET[d % 5] + (Math.floor(d / 5) + 1), lecDe = d => ({ s: semanas[Math.floor(d / 5)], l: semanas[Math.floor(d / 5)].lecciones[d % 5] });
  const idx = (h, m) => { const k = kH(h, m); return k in E.hecho ? E.hecho[k] : (h[m] || 0); };
  const uni = (n, i) => n === 1 ? lectura[1][i % 70] : lectura[n][Math.floor(i / 5) % 14];
  const tituloLec = (n, i) => { const x = uni(n, i); if (n > 1) return sinPunto(x.t); return x.c ? 'Cuento: ' + sinPunto(x.c) : x.l === 'repaso' ? 'Repaso de letras' : x.l === 'ya leo' ? 'Ya leo la Biblia' : x.l === 'dos juntas' ? 'Dos letras juntas' : `La letra ${x.l}`; };
  const fLeer = (n, i) => n === 1 ? (i % 70 > 34 ? 'k' : 'L') + i % 70 : 'xmgj'[n - 1] + Math.floor(i / 5) % 14;
  const nombre = h => h.nombre ? esc(h.nombre) : 'Hijo de ' + NIV[h.nivel];
  const partes = P => { let h = '', en = false; for (const p of P) { if (p.t === 'li' && !en) { h += '<ul class="lista">'; en = true; } if (p.t !== 'li' && en) { h += '</ul>'; en = false; } h += p.t === 'h' ? `<h2>${p.h}</h2>` : p.t === 'ej' ? `<div class="ejemplo"><p>${p.h}</p></div>` : `<${p.t}>${p.h}</${p.t}>`; } return h + (en ? '</ul>' : ''); };
  const revela = (b, t) => `<button class="ver" data-a="ver">${b}</button><p class="resp" hidden>${t}</p>`;

  // ---- Contenido de lectura y números: sirve para un hijo y también para el currículo de una edad ----
  function cuerpoLeer(n, i) {
    const x = uni(n, i);
    if (n > 1) { const k = i % 5; return `<h1>${sinPunto(x.t)}</h1>${REGLA(n, Math.floor(i / 5) % 14)}<p class="suave">Día ${k + 1} de 5 con esta lectura.</p><h2>${sinPunto(x.lt)}</h2>${FOTO(fLeer(n, i), '', 0)}<div class="cuento nino">${x.texto.map(p => `<p>${p}</p>`).join('')}</div><h2>Trabajo de hoy</h2><div class="tarea">${x.dias[k]}</div>`; }
    const fichas = (w, c = '') => `<div class="fichas nino ${c}">${w.map(q => `<button data-a="leida" aria-pressed="false">${q}</button>`).join('')}</div>`;
    if (x.c) return `<h1>${sinPunto(x.c)}</h1>${FOTO(fLeer(1, i), '', 0)}<h2>1. Lean las palabras</h2><p>Que su hijo las lea primero. Toque cada palabra que ya leyó bien.</p>${fichas(x.w)}<h2>2. Su hijo lee el cuento</h2><p>Que lea despacio y siga las palabras con el dedo. Después, que lo lea otra vez.</p><div class="cuento nino g">${x.x}</div><h2>3. Pregunte</h2><div class="preg"><p>${x.q}</p>${revela('Ver respuesta', x.r)}</div><h2>4. Escriban</h2><p>Dicte esta oración. Después, que su hijo haga un dibujo del cuento.</p><p class="frase nino">${x.e}</p>`;
    const L = x.l, larga = L.length > 2, t = L === 'repaso' ? 'Hoy repasamos' : L === 'dos juntas' ? 'Dos letras juntas' : L === 'ya leo' ? '¡Ya leo!' : `La letra ${L}`;
    const g = L === 'repaso' ? '' : L === 'dos juntas' ? 'tr br pl' : L === 'ya leo' ? 'Dios' : L === 'g suave' ? 'gue gi' : L === 'rr' ? 'r rr' : L === 'ch' || L === 'll' ? L : L.toUpperCase() + ' ' + L;
    return `<h1>${t}</h1><div class="letra${larga ? ' larga' : ''}">${g ? `<b class="nino">${g}</b>` : ''}${FOTO(fLeer(1, i), '', 0)}</div>
      ${x.oir ? `<h2>1. Digan el sonido</h2><p>Diga el sonido despacio, y que su hijo lo repita. Estas palabras comienzan con ese sonido. Léaselas usted.</p>` : `<h2>1. Lean las sílabas</h2><p>Lea cada una. Después, que las lea su hijo, en orden y salteadas. Toque las que ya sabe.</p>${fichas(x.s)}<h2>2. Lean las palabras</h2><p>Que junte las sílabas despacio. Después, que diga la palabra de corrido.</p>`}${fichas(x.w)}
      ${x.oir ? '' : `<h2>3. Lean la frase</h2><p class="frase nino">${x.f}</p>`}<h2>${x.oir ? 2 : 4}. Escriban</h2><p>${x.oir ? 'Trace la letra grande en el aire o en la tierra. Después, dos renglones en el cuaderno.' : 'Dicte dos palabras y la frase. Después comparen con la pantalla.'}</p><div class="renglon nino" aria-hidden="true">${x.oir ? [x.f, x.f, x.f].join(' ') : x.w.slice(0, 2).join('  ')}</div>`;
  }
  function cuerpoNum(n, i) {
    const x = NUMEROS.dia(n, i), p = x.prob;
    return `<h1>${sinPunto(x.t)}</h1>${FIGNUM(x.t)}<h2>1. Explique</h2><p>${x.p}</p><div class="ejemplo"><p><b>Ejemplo.</b> ${x.e}</p></div>
      <h2>2. Practiquen</h2><p>Su hijo responde primero. Después toque «Ver».</p>${x.ej.map(e => `<div class="ej"><p class="q">${e.q}</p><span><button class="ver" data-a="ver">Ver</button><p class="a" hidden>${e.a}</p></span>${e.v ? `<div class="v">${e.v}</div>` : ''}</div>`).join('')}
      <h2>3. Resuelvan un problema</h2><div class="preg"><p>${p.q}</p>${[['Ver el plan', 'Plan', p.plan], ['Ver la cuenta', 'Cuenta', p.cuenta], ['Ver la comprobación', 'Comprobación', p.rev]].map(z => revela(z[0], `<b>${z[1]}:</b> ${z[2]}`)).join(' ')}</div>`;
  }
  const finHijo = (h, m) => `<h2>¿Cómo le fue?</h2><div class="pie-lec"><button class="bot" data-a="fin:${m}/${h.id}/1">${ICONO.hecho}Ya lo sabe</button><button class="bot claro" data-a="fin:${m}/${h.id}/0">Lo repetimos mañana</button></div>`;
  const pieU = (r, n, i) => `<div class="pie-lec dos">${i ? `<button class="bot claro" data-a="paso:${r}/${n}/${i - 1}">Anterior</button>` : '<span></span>'}${i < TOTAL - 1 ? `<button class="bot" data-a="paso:${r}/${n}/${i + 1}">Siguiente</button>` : ''}</div>`;

  // ---- Mi currículo ----
  const cur = () => E.cur || (E.cur = { vision: '', metas: ['', '', '', '', ''], sem: { lectura: [0, 1, 2, 3, 4], numeros: [0, 1, 2, 3, 4], biblia: [0], historia: [1], tierra: [2], creacion: [3], trabajo: [4] }, mes: {} });
  const planes = () => E.planes || (E.planes = []);
  const CAMPOS = [['tema', 'Tema', 'El maíz'], ['meta', 'Meta: mi hijo podrá…', 'nombrar las partes de la planta'], ['idea', 'Idea rectora', 'La semilla lleva dentro la planta entera'], ['verso', 'Versículo', 'Marcos 4:28'], ['hechos', 'Tres o cuatro hechos', 'La raíz toma el agua…'], ['preg', 'Tres preguntas', '¿Qué sale primero?'], ['tarea', 'Tarea para cada edad', 'El menor dibuja. El mayor explica.']];
  const area = (k, t, v, ej, filas = 2) => `<label class="campo">${t}<textarea data-g="${k}" rows="${filas}" maxlength="900" placeholder="${esc(ej)}">${esc(v || '')}</textarea></label>`;
  const textoCur = () => { const c = cur(), o = ['MI CURRÍCULO']; if (c.vision) o.push('\nAdónde quiero llegar\n' + c.vision); const m = c.metas.filter(Boolean); if (m.length) o.push('\nMetas del año\n' + m.map((x, i) => `${i + 1}. ${x}`).join('\n')); o.push('\nLa semana\n' + DIAS.map((d, i) => `${d}: ${Object.keys(MAT).filter(k => (c.sem[k] || []).includes(i)).map(k => MAT[k]).join(', ') || 'libre'}`).join('\n')); const u = MESES.filter(x => c.mes[x]); if (u.length) o.push('\nUnidades del año\n' + u.map(x => `${x}: ${c.mes[x]}`).join('\n')); return o.join('\n'); };
  const textoPlan = p => CAMPOS.filter(c => p[c[0]]).map(c => `${c[1].replace(/: mi hijo podrá…/, '')}: ${p[c[0]]}`).join('\n');

  const CUADRO = {
    ideas: () => maestro.ideas.map((x, i) => `<details class="pliega idea"><summary><i>${i + 1}</i>${x.t}</summary><div>${MINI('b' + x.s[0], 'ancha')}<p>${x.h}</p><h3>La pregunta que abre el tema</h3><p>${x.q}</p><h3>En las materias</h3><p>${x.m}</p><div class="chips">${x.s.map(s => `<button data-a="ir:sem/0/${s}">Semana ${s}</button>`).join('')}</div></div></details>`).join(''),
    materias: () => maestro.materias.map(x => `<details class="pliega mat"><summary>${icono(x.k)}${x.t}</summary><div><p><b>${x.p}</b></p><ul class="lista">${x.h.map(y => `<li>${y}</li>`).join('')}</ul></div></details>`).join(''),
    plan: () => `<figure class="fig"><figcaption>Una hoja terminada</figcaption><dl class="hoja">${[['Meta', 'Mi hijo podrá mostrar en el mapa adónde va el agua de un río.'], ['Idea rectora', 'El agua baja siempre, y se junta con otra.'], ['Versículo', 'Eclesiastés 1:7'], ['Hechos', 'El Beni y el Mamoré van al Amazonas. El Pilcomayo va al Plata. El Titicaca no sale al mar.'], ['Preguntas', '¿Adónde va nuestro río? ¿Por qué el altiplano guarda su agua? ¿Qué debo al que vive río abajo?'], ['Tarea', '5 a 7: pintar el río. 8 a 10: copiar tres ríos. 11 a 13: hacer el mapa. 14 o más: escribir una página.']].map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></figure><button class="bot" data-a="ir:planes">${ICONO.lapiz}Preparar mi lección</button>`,
    edades: () => `<figure class="fig"><figcaption>La misma lección, cuatro tareas</figcaption><p class="suave">Tema: las abejas y las flores.</p><table><tbody>${semanas[12].lecciones[3].tareas.map((t, i) => `<tr><th>${NIV[i + 1]}</th><td>${t}</td></tr>`).join('')}</tbody></table></figure>`
  };
  const temasM = maestro.grupos.flatMap(g => g.temas);

  // ---- Pantallas ----
  const P = {
    hoy() {
      const d = E.dia, fin = d >= TOTAL, hay = E.hijos.length; let arriba;
      if (fin) arriba = `${cubre('portada', '¡Terminaron las catorce semanas!', 'Que cada hijo muestre la mejor página de su cuaderno.')}<button class="bot" data-a="reiniciar">Comenzar otra vez</button><p class="suave">Pueden repetir el camino. En la lección, dé a cada uno la tarea de una edad mayor.</p>`;
      else {
        const { s, l } = lecDe(d), fam = kFam(d) in E.hecho, b = d - d % 5, todo = fam && E.hijos.every(h => kH(h, 'lec') in E.hecho && kH(h, 'num') in E.hecho);
        arriba = `<button class="heroe" data-a="ir:lec/${d}/0">${FOTO(fLec(d), '', 0)}<span class="capa"><small>Semana ${s.n}, ${MAT[l.materia]}</small><strong>${sinPunto(l.titulo)}</strong><em>${fam ? ICONO.hecho + 'Lección terminada' : 'Comenzar la lección'}</em></span></button>
        ${todo ? `<button class="bot" data-a="sigue">${ICONO.hecho}Pasar a la lección siguiente</button>` : ''}
        <div class="titulo"><h2>Lectura y números, por edad</h2></div>${`<div class="grupo poredad">${[1, 2, 3, 4].map(n => `<div class="hijo"><h3>${NIV[n]}</h3><div class="par">${[['lec', 'leeru', 'lectura', tituloLec(n, d)], ['num', 'numu', 'numeros', sinPunto(NUMEROS.dia(n, d).t)]].map(([m, r, ic, t]) => { return `<button data-a="ir:${r}/${n}/${d}">${ICONO[ic]}<span><b>${m === 'lec' ? 'Lectura' : 'Números'}</b>${t}</span></button>`; }).join('')}</div></div>`).join('')}</div>`}
        <div class="titulo"><h2>${sinPunto(s.titulo)}</h2><button data-a="ir:sem/0/${s.n}">Ver semana</button></div><div class="tira">${s.lecciones.map((x, i) => `<button data-a="ir:lec/${b + i}/0" class="${b + i === d ? 'hoy' : ''}${kFam(b + i) in E.hecho ? ' si' : ''}">${MINI(fLec(b + i))}<b>${MAT[x.materia]}</b><span>${sinPunto(x.titulo)}</span></button>`).join('')}</div>`;
      }
      return { t: 'Clase de hoy', h: `${arriba}<div class="titulo"><h2>Currículo por edades</h2></div><div class="cuatro">${[1, 2, 3, 4].map(n => `<button data-a="ir:edad/${n}">${MINI('edad' + n)}<b>${NIV[n]}</b></button>`).join('')}</div>
        <div class="grupo">${fila('ir:maestro', MINI('maestro'), 'Sección del Maestro', 'Las 4 R, cómo razonar y cómo hacer su currículo')}${fila('ir:consultar', MINI('webster'), 'Consultar', 'La Biblia y el diccionario de Webster')}</div>` };
    },
    saltar: () => ({ t: 'Pasar al día siguiente', h: `<p class="intro">Todavía hay algo sin terminar hoy. La lectura y los números de cada hijo lo esperan donde se quedaron.</p><div class="pie-lec"><button class="bot" data-a="ir:hoy">Volver a hoy</button><button class="bot claro" data-a="sigue">Pasar igual</button></div>` }),

    hijo(id) {
      const h = id === 'nuevo' ? null : hijo(id), n = h ? h.nivel : 0; if (id !== 'nuevo' && !h) throw new Error('hijo');
      return { t: h ? 'Cambiar datos' : 'Anotar a un hijo', h: `<form id="fh" data-id="${id}"><label class="campo">Nombre de su hijo o hija<input id="nom" maxlength="24" autocomplete="off" value="${h ? esc(h.nombre) : ''}"></label>
        <p class="campo" id="le">¿Qué edad tiene?</p><div class="edades" role="group" aria-labelledby="le">${[1, 2, 3, 4].map(k => `<button type="button" class="edad" data-a="edad:${k}" aria-pressed="${k === n}">${MINI('edad' + k)}<span><b>${NIV[k]}</b>${edades[k - 1].frase}</span></button>`).join('')}</div>
        <p class="suave">Si su hijo todavía no lee, escoja «5 a 7 años», aunque sea mayor.</p><button class="bot" type="submit">Guardar</button></form>${h ? `<button class="enlace" data-a="ir:quitar/${h.id}">Quitar de la lista</button>` : ''}` };
    },
    quitar(id) { const h = hijo(id); return { t: 'Quitar de la lista', h: `<p class="intro">¿Quiere quitar a <b>${nombre(h)}</b>? Se borra su avance en este aparato. Su cuaderno no cambia.</p><div class="pie-lec"><button class="bot" data-a="ir:hijos">No, volver</button><button class="bot claro" data-a="borrar:${h.id}">Sí, quitar</button></div>` }; },
    hijos: () => ({ t: 'Mis hijos', h: `<div class="grupo">${E.hijos.map(h => fila('ir:hijo/' + h.id, MINI('edad' + h.nivel), nombre(h), `${NIV[h.nivel]}. Lectura ${h.lec || 0}, números ${h.num || 0}`)).join('') || '<p class="intro">Todavía no anotó a nadie.</p>'}</div><button class="bot" data-a="ir:hijo/nuevo">${ICONO.mas}Anotar a un hijo</button>` }),

    // Currículo por edades
    edad(n) {
      n = +n; const x = edades[n - 1]; let i = x.partes.findIndex(p => p.t === 'h'); const Q = []; for (; i < x.partes.length; i++) x.partes[i].t === 'h' ? Q.push([x.partes[i].h, []]) : Q.at(-1)[1].push(x.partes[i]);
      const cont = p => p[0].t === 'tiempo' ? `<table class="ritmo"><tbody>${p.map(y => { const [a, b] = y.h.split('|'); return `<tr><td>${a}</td><th>${b}</th></tr>`; }).join('')}</tbody></table>` : partes(p);
      return { t: NIV[n], h: `${cubre('edad' + n, NIV[n], x.frase)}<p class="intro">${x.partes[0].h}</p>${Q.map(q => plegable(q[0], cont(q[1]))).join('')}
        ${[0, 7].map(a => `<div class="titulo"><h2>${a ? 'Segunda parte: Bolivia' : 'Primera parte: los principios'}</h2></div><div class="grupo">${semanas.slice(a, a + 7).map(s => { const k = s.lecciones.filter((_, j) => kFam((s.n - 1) * 5 + j) in E.hecho).length; return fila(`ir:sem/${n}/${s.n}`, MINI(LET[(s.n + 1) % 5] + s.n), `<small>Semana ${s.n}</small>${sinPunto(s.titulo)}`, k ? `${k} de 5 lecciones hechas` : s.idea, { si: k === 5 }); }).join('')}</div>`).join('')}` };
    },
    sem(n, s) {
      n = +n; s = +s; const x = semanas[s - 1], b = (s - 1) * 5;
      return { t: `Semana ${s}`, h: `${cubre(fLec(b), sinPunto(x.titulo), x.idea, `<small>${n ? NIV[n] : 'Para toda la familia'}</small>`)}<div class="titulo"><h2>Lecciones</h2></div><div class="grupo">${x.lecciones.map((l, k) => fila(`ir:lec/${b + k}/0${n ? '/' + n : ''}`, MINI(fLec(b + k)), `<small>${MAT[l.materia]}</small>${sinPunto(l.titulo)}`, '', { si: kFam(b + k) in E.hecho, estado: 1 })).join('')}</div>
        ${n ? `<div class="titulo"><h2>Leer y escribir</h2></div><div class="grupo">${n === 1 ? [0, 1, 2, 3, 4].map(k => fila(`ir:leeru/1/${b + k}`, MINI(fLeer(1, b + k)), tituloLec(1, b + k), 'Día ' + (k + 1))).join('') : `${fila(`ir:leeru/${n}/${b}`, MINI(fLeer(n, b)), tituloLec(n, b), 'Lectura: ' + sinPunto(uni(n, b).lt))}<div class="chips">${[0, 1, 2, 3, 4].map(k => `<button data-a="ir:leeru/${n}/${b + k}">Día ${k + 1}</button>`).join('')}</div>`}</div>
        <div class="titulo"><h2>Números</h2></div><div class="grupo">${fila(`ir:numu/${n}/${b}`, icono('numeros'), sinPunto(NUMEROS.dia(n, b).t), 'Cinco días, con ejercicios distintos')}<div class="chips">${[0, 1, 2, 3, 4].map(k => `<button data-a="ir:numu/${n}/${b + k}">Día ${k + 1}</button>`).join('')}</div></div>` : `<div class="titulo"><h2>Lectura y números de esta semana</h2></div><div class="chips">${[1, 2, 3, 4].map(k => `<button data-a="paso:sem/${k}/${s}">${NIV[k]}</button>`).join('')}</div>`}
        <div class="pie-lec dos">${s > 1 ? `<button class="bot claro" data-a="paso:sem/${n}/${s - 1}">Semana ${s - 1}</button>` : '<span></span>'}${s < 14 ? `<button class="bot" data-a="paso:sem/${n}/${s + 1}">Semana ${s + 1}</button>` : ''}</div>` };
    },
    leeru: (n, i) => ({ t: 'Leer y escribir', m: 'lectura', h: `<div class="lec"><p class="suave">${NIV[n]}. Semana ${Math.floor(i / 5) + 1}, día ${i % 5 + 1}</p>${cuerpoLeer(+n, +i)}${pieU('leeru', n, +i)}</div>` }),
    numu: (n, i) => ({ t: 'Números', m: 'numeros', h: `<div class="lec"><p class="suave">${NIV[n]}. Semana ${Math.floor(i / 5) + 1}, día ${i % 5 + 1}</p>${cuerpoNum(+n, +i)}${pieU('numu', n, +i)}</div>` }),

    lec(d, paso, ed) {
      d = +d; paso = +paso; const { s, l } = lecDe(d), r = ed ? '/' + ed : ''; let c;
      if (paso === 0) c = `<div class="doble"><div>${FOTO(fLec(d))}<blockquote class="verso">${l.verso.t}<cite>${l.verso.r}</cite></blockquote></div><div><h2>Lea esto a sus hijos</h2><div class="texto">${l.texto.map(p => `<p>${p}</p>`).join('')}</div>${DIBUJO(l.dibujo)}<p class="necesita"><b>Prepare para la actividad:</b> ${l.necesita[0].toLowerCase() + l.necesita.slice(1)}</p></div></div>`;
      if (paso === 1) c = `<p>Haga una pregunta y espere. Deje que piensen. Después toque para ver una respuesta.</p>${l.preguntas.map(q => `<div class="preg"><p>${q.q}</p>${revela('Ver respuesta', q.r)}</div>`).join('')}`;
      if (paso === 2) c = `<p class="necesita"><b>Necesita:</b> ${l.necesita}</p><h2>Hoy, en su casa</h2><div class="tarea texto">${l.vida}</div><h2>Recuerden esta idea</h2><blockquote class="verso">${s.idea}</blockquote>`;
      if (paso === 3) {
        const n = ed ? [+ed] : [...new Set(E.hijos.map(h => h.nivel))].sort(), niv = n.length ? n : [1, 2, 3, 4], quien = k => { const x = ed ? [] : E.hijos.filter(h => h.nivel === k).map(nombre); return x.length ? x.join(' y ') + ', ' + NIV[k] : NIV[k]; };
        c = `<p>En el cuaderno, con la fecha y este título: <b>${sinPunto(l.titulo)}</b></p>${niv.map(k => `<div class="tarea"><b>${quien(k)}</b><p>${l.tareas[k - 1]}</p></div>`).join('')}`;
      }
      return { t: MAT[l.materia], m: l.materia, h: `<div class="lec"><ol class="pasos">${PASOS.map((t, i) => `<li class="${i === paso ? 'este' : i < paso ? 'ya' : ''}"><button data-a="paso:lec/${d}/${i}${r}"${i === paso ? ' aria-current="step"' : ''}>${t}</button></li>`).join('')}</ol><h1>${paso === 0 ? sinPunto(l.titulo) : ['', 'Piensen juntos', 'Únanlo a la vida', 'Anoten en el cuaderno'][paso]}</h1>${c}
        <div class="pie-lec">${paso < 3 ? `<button class="bot" data-a="paso:lec/${d}/${paso + 1}${r}">Siguiente: ${PASOS[paso + 1]}${ICONO.sigue}</button>` : `<button class="bot" data-a="finlec:${d}">${ICONO.hecho}Terminamos la lección</button>`}<button class="bot claro imp" data-a="ir:imprime/${d}${r}">${ICONO.copiar}Ver la hoja para imprimir</button></div></div>` };
    },
    leer(id) { const h = hijo(id); return { t: nombre(h), m: 'lectura', h: `<div class="lec">${cuerpoLeer(h.nivel, idx(h, 'lec'))}${finHijo(h, 'lec')}</div>` }; },
    num(id) { const h = hijo(id); return { t: nombre(h), m: 'numeros', h: `<div class="lec">${cuerpoNum(h.nivel, idx(h, 'num'))}${finHijo(h, 'num')}</div>` }; },

    // Sección del Maestro
    maestro: () => ({ t: 'Sección del Maestro', h: `${cubre('maestro', 'Sección del Maestro', 'Aprenda a enseñar con principios, y haga su propio currículo.')}
      <div class="cuatroR">${[['Re-Investigar', '¿Qué dice la Biblia?'], ['Razonar', '¿Qué verdad enseña?'], ['Relacionar', '¿Qué me toca hacer?'], ['Registrar', 'Lo escribo.']].map((x, i) => `<button data-a="ir:mt/m-4r"><i>${i + 1}</i><b>${x[0]}</b><span>${x[1]}</span></button>`).join('')}</div>
      <div class="par gr"><button data-a="ir:curriculo">${ICONO.plan}<span><b>Mi currículo</b>Armarlo paso a paso</span></button><button data-a="ir:planes">${ICONO.lapiz}<span><b>Mis lecciones</b>${planes().length ? planes().length + (planes().length === 1 ? ' plan guardado' : ' planes guardados') : 'Preparar una clase'}</span></button></div>
      ${maestro.grupos.map(g => `<div class="titulo"><h2>${g.titulo}</h2></div><div class="grupo">${g.temas.map(t => fila('ir:mt/' + t.id, MINI(t.imagen), t.titulo, t.resumen)).join('')}</div>`).join('')}` }),
    mt(id) {
      const i = temasM.findIndex(t => t.id === id), t = temasM[i], s = temasM[i + 1];
      return { t: 'Sección del Maestro', h: `<div class="lec"><h1>${t.titulo}</h1>${FOTO(t.imagen)}<div class="texto">${partes(t.partes)}</div>${t.cuadro ? CUADRO[t.cuadro]() : ''}${id === 'm-curriculo' ? `<button class="bot" data-a="ir:curriculo">${ICONO.plan}Hacer mi currículo</button>` : ''}${s ? `<div class="pie-lec"><button class="bot claro" data-a="paso:mt/${s.id}">Siguiente: ${s.titulo}</button></div>` : ''}</div>` };
    },
    curriculo(p = 0) {
      p = +p; const c = cur(), T = ['Metas', 'Semana', 'Año', 'Resumen'];
      const h = [() => area('cur.vision', '¿Qué clase de persona quiere que sea su hijo?', c.vision, 'Que ame a Dios, diga la verdad y sepa trabajar.', 3) + '<h2>Cinco metas para este año</h2><p class="suave">Use palabras que se puedan ver: leer, explicar, medir, hacer.</p>' + c.metas.map((m, i) => `<label class="campo corto">${i + 1}<input data-g="cur.metas.${i}" maxlength="160" value="${esc(m)}" placeholder="${['Leer el libro de Marcos', 'Multiplicar y dividir', 'Dibujar el mapa de Bolivia', 'Cuidar un animal', 'Terminar lo que comienza'][i]}"></label>`).join(''),
        () => `<p>Toque los días de cada materia. Lectura, números y Biblia conviene darlos todos los días.</p><table class="horario"><thead><tr><th></th>${DIAS.map(d => `<th>${d}</th>`).join('')}</tr></thead><tbody>${Object.keys(MAT).map(k => `<tr><th>${MAT[k]}</th>${DIAS.map((d, i) => `<td><button data-a="toca:${k}/${i}" aria-pressed="${(c.sem[k] || []).includes(i)}" aria-label="${MAT[k]}, ${d}">${ICONO.hecho}</button></td>`).join('')}</tr>`).join('')}</tbody></table>`,
        () => `<p>Escriba el tema o los temas de cada mes. Siga el calendario de su lugar.</p>${MESES.map(m => area('cur.mes.' + m, m, c.mes[m], { Febrero: 'Dios creó todo. El cuerpo y la familia.', Agosto: 'La independencia. El mapa de Bolivia.', Octubre: 'La siembra. La semilla y el suelo.' }[m] || '', 1)).join('')}`,
        () => `<div class="resumen">${esc(textoCur()).replace(/^MI CURRÍCULO\n?/, '').split('\n\n').map(b => { const [a, ...r] = b.replace(/^\n/, '').split('\n'); return `<h2>${a}</h2>${r.map(x => `<p>${x}</p>`).join('')}`; }).join('')}</div><button class="bot" data-a="copiar:cur">${ICONO.copiar}Copiar para mandarlo</button><button class="bot claro" data-a="imprimir">Imprimir</button>`][p]();
      return { t: 'Mi currículo', h: `<div class="lec"><ol class="pasos">${T.map((t, i) => `<li class="${i === p ? 'este' : i < p ? 'ya' : ''}"><button data-a="paso:curriculo/${i}"${i === p ? ' aria-current="step"' : ''}>${t}</button></li>`).join('')}</ol>${h}<div class="pie-lec">${p < 3 ? `<button class="bot" data-a="paso:curriculo/${p + 1}">Siguiente: ${T[p + 1]}${ICONO.sigue}</button>` : ''}</div><p class="suave">Se guarda solo, en este aparato.</p></div>` };
    },
    planes: () => ({ t: 'Mis lecciones', h: `<p class="intro">Una hoja para cada clase: meta, idea, versículo, hechos, preguntas y tarea.</p><div class="grupo">${planes().map((p, i) => fila('ir:plan/' + i, icono('lapiz'), esc(p.tema || 'Sin título'), esc(p.idea || ''))).join('')}</div><button class="bot" data-a="nuevoplan">${ICONO.mas}Preparar una lección</button>` }),
    plan(i) { const p = planes()[+i]; if (!p) throw new Error('plan'); return { t: 'Mi lección', h: `<div class="lec">${CAMPOS.map(([k, t, ej]) => area(`planes.${i}.${k}`, t, p[k], ej, /hechos|preg|tarea/.test(k) ? 3 : 1)).join('')}<div class="pie-lec"><button class="bot" data-a="atras">${ICONO.hecho}Guardar</button><button class="bot claro" data-a="copiar:${i}">${ICONO.copiar}Copiar el texto</button></div><button class="enlace" data-a="ir:quitaplan/${i}">Borrar esta lección</button></div>` }; },
    quitaplan: i => ({ t: 'Borrar lección', h: `<p class="intro">¿Quiere borrar <b>${esc(planes()[+i].tema || 'esta lección')}</b>? No se puede recuperar.</p><div class="pie-lec"><button class="bot" data-a="atras">No, volver</button><button class="bot claro" data-a="borraplan:${i}">Sí, borrar</button></div>` }),

    guia: () => ({ t: 'Ayuda', h: `<div class="grupo">${guia.map(t => fila('ir:tema/' + t.id, icono('ayuda'), sinPunto(t.titulo), '')).join('')}</div>` }),
    tema(id) { const t = guia.find(x => x.id === id); return { t: 'Ayuda', h: `<div class="lec"><h1>${sinPunto(t.titulo)}</h1><div class="texto">${partes(t.partes)}</div>${id === 'sobre' ? '<button class="bot claro" data-a="ir:creditos">Créditos de las imágenes</button>' : ''}</div>` }; },
    letra: () => ({ t: 'Tamaño de letra', h: `<div class="muestra"><p>Instruye al niño en su carrera: aun cuando fuere viejo no se apartará de ella.</p></div><div class="pie-lec dos"><button class="bot ${E.grande ? 'claro' : ''}" data-a="tam:0" aria-pressed="${!E.grande}">Normal</button><button class="bot ${E.grande ? '' : 'claro'}" data-a="tam:1" aria-pressed="${!!E.grande}">Grande</button></div>` }),
    creditos: () => { const v = {}; for (const k in IMG) v[IMG[k].f] = v[IMG[k].f] || IMG[k]; return { t: 'Créditos de las imágenes', h: `<p class="intro">Todas las imágenes vienen de Wikimedia Commons y son de uso libre. Se recortaron y se hicieron más pequeñas. Los mapas se hicieron con datos de Natural Earth, de dominio público.</p>${Object.values(v).map(i => `<p class="cred"><b>${i.o}</b><br>${i.a ? i.a + '. ' : ''}${i.l}</p>`).join('')}<h2>Direcciones de las licencias</h2><p class="cred">CC BY y CC BY-SA: creativecommons.org/licenses<br>CC0 y dominio público: creativecommons.org/publicdomain</p>` }; }
  };

  // ---- Moverse por la página ----
  const INI = 'portada', valida = h => { try { h = decodeURIComponent(h.replace(/^#/, '')); } catch (e) { return INI; } const [r, ...x] = h.split('/'); return Object.hasOwn(P, r) && x.length < 5 && x.every(y => /^[\wáéíóúüñ-]{1,40}$/i.test(y)) ? h : INI; };
  let pila = [], ahora = INI, donde = 0, cambio = 'replaceState', pasos = 0; const sitio = {};
  const C = CONSULTAR({ esc, fila, icono, cubre, revela, E, guardar, repinta: () => pinta(), ruta: () => ahora, ir: r => ir(r) }); Object.assign(P, C.P);
  const W = SITIO({ P, E, esc, fila, icono, cubre, plegable, partes, NIV, MAT, LET, fLec, lecDe, sinPunto, kFam, TOTAL, guardar, revela, ruta: () => ahora }); Object.assign(P, W.P); for (const q of "hijo hijos quitar leer num saltar".split(" ")) delete P[q];
  ahora = valida(location.hash);
  const DERECHOS = '<p class="derechos">Texto bíblico: Reina-Valera 1960® © Sociedades Bíblicas en América Latina, 1960. Renovado © Sociedades Bíblicas Unidas, 1988. Reina-Valera 1960® es una marca registrada de las Sociedades Bíblicas Unidas. Todos los derechos reservados a sus titulares. Más información: <a href="https://www.unitedbiblesocieties.org/" target="_blank" rel="noopener">Sociedades Bíblicas Unidas</a> · <a href="https://www.biblegateway.com/versions/Reina-Valera-1960-RVR1960-Biblia/" target="_blank" rel="noopener">Derechos y permisos</a> · <button data-a="ir:tema/sobre">Sobre este proyecto</button></p>';
  function pinta() {
    const [r, ...x] = ahora.split('/'); let v;
    try { v = P[r](...x); } catch (e) { if (r === INI) throw e; ahora = INI; pila = []; return pinta(); }
    const dir = '#' + (ahora === INI ? '' : ahora); if (decodeURIComponent(location.hash || '#') !== dir) { history[cambio](null, '', dir === '#' ? location.pathname + location.search : dir); if (cambio === 'pushState') pasos++; } cambio = 'pushState'; W.paso(ahora, v.t);
    app.className = (v.m ? 'm-' + v.m : '') + ' r-' + r; app.innerHTML = v.h; if (window.SITIO || app.querySelector('.verso, .capitulo, .hallado, .vdia, .vdh, .est, #res, .nexo[data-a^="ir:cap/"]')) app.insertAdjacentHTML('beforeend', DERECHOS);
    tope.innerHTML = `<button class="rayas" data-a="menu" aria-label="Abrir el menú" aria-expanded="false">${ICONO.menu}</button><button class="marca" data-a="menuir:portada"><img src="logo.png" alt=""><span>Educación Cristiana <i>En Casa · Bolivia</i></span></button>${W.nav(r)}${ahora === INI ? '' : `<button class="volver" data-a="atras" aria-label="Volver">${ICONO.atras}</button>`}<p>${ahora === INI ? 'Educación Cristiana En Casa' : v.t}</p><button class="lupa" data-a="ir:buscar" aria-label="Buscar en la Biblia y en el diccionario">${ICONO.lupa}</button>`;
    const aqui = ahora, y = donde, vuelve = () => { if (ahora === aqui) scrollTo(0, y); };
    app.focus({ preventScroll: true }); vuelve(); if (v.ve && !y) { const e = $(v.ve); if (e) e.scrollIntoView({ block: 'center' }); }
    if (v.luego) { const q = v.luego(); if (q && y) q.then(vuelve); }
  }
  function ir(r) { cierra(); sitio[ahora] = scrollY; donde = 0; if (ahora !== r) pila.push(ahora); if (r === INI) pila = []; ahora = r; pinta(); }
  function atras() { if (cierraLam() || cierra() || C.cierra()) return true; if (pasos > 0) { history.back(); return true; } if (!pila.length) { if (ahora === INI) return false; ahora = INI; } else ahora = pila.pop(); donde = sitio[ahora] || 0; cambio = 'replaceState'; pinta(); return true; }
  addEventListener('popstate', () => { const h = valida(location.hash); cierraLam(); cierra(); C.cierra(); if (h === ahora) return; pasos = Math.max(0, pasos - 1); if (pila.length) pila.pop(); sitio[ahora] = scrollY; ahora = h; donde = sitio[h] || 0; cambio = 'replaceState'; pinta(); });
  history.scrollRestoration = 'manual';
  window.__back = atras;

  // ---- Menú lateral ----
  const opc = (r, ic, t) => `<button data-a="menuir:${r}"${ahora.split('/')[0] === r.split('/')[0] && (r.indexOf('/') < 0 || ahora === r) ? ' aria-current="page"' : ''}>${ic}<span>${t}</span></button>`;
  function abre() {
    cajon.innerHTML = `<div class="cj"><img src="logo.png" alt=""><p>Educación Cristiana En Casa</p><button data-a="cerrar" aria-label="Cerrar el menú">${ICONO.cerrar}</button></div>${opc('portada', ICONO.inicio, 'Inicio')}${opc('hoy', ICONO.sigue, 'Clase de hoy')}${opc('clases', ICONO.plan, 'Las 14 semanas')}${opc('materias', ICONO.dic, 'Todas las materias')}
      <h2>Currículo por edades</h2>${[1, 2, 3, 4].map(n => opc('edad/' + n, MINI('edad' + n), NIV[n])).join('')}
      <h2>Para el maestro</h2>${opc('maestro', ICONO.maestro, 'Sección del Maestro')}${opc('curriculo', ICONO.plan, 'Mi currículo')}${opc('planes', ICONO.lapiz, 'Mis lecciones')}
      <h2>Consultar</h2>${opc('consultar', ICONO.consultar, 'Consultar')}${opc('leebib', ICONO.biblia, 'Biblia')}${opc('leedic', ICONO.dic, 'Diccionario de Webster')}
      <h2>Ayuda y ajustes</h2>${opc('letra', ICONO.letra, 'Tamaño de letra')}${opc('guia', ICONO.ayuda, 'Ayuda')}${opc('creditos', ICONO.foto, 'Créditos de las imágenes')}`;
    cajon.hidden = velo.hidden = false; void cajon.offsetWidth; document.body.classList.add('abierto'); app.inert = tope.inert = true; cajon.scrollTop = 0; $('#cajon .cj button').focus({ preventScroll: true });
  }
  const lam = $('#lamina'); let desde = null;
  function cierraLam() { if (lam.hidden) return false; lam.hidden = true; lam.innerHTML = ''; app.inert = tope.inert = false; if (desde && desde.isConnected) desde.focus({ preventScroll: true }); return true; }
  function cierra() { if (cajon.hidden) return false; document.body.classList.remove('abierto'); app.inert = tope.inert = false; cajon.hidden = velo.hidden = true; const b = $('#tope button'); if (b) b.focus({ preventScroll: true }); return true; }
  velo.addEventListener('click', cierra); document.addEventListener('keydown', e => { if (e.key === 'Escape') cierraLam() || cierra() || C.cierra(); });
  let x0 = null, y0 = 0; document.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
  document.addEventListener('touchend', e => { const t = e.changedTouches[0]; if (x0 !== null && !cajon.hidden && x0 - t.clientX > 60 && Math.abs(t.clientY - y0) < 50) cierra(); x0 = null; }, { passive: true });

  async function copiar(t) { try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } aviso('Texto copiado. Ya puede pegarlo en un mensaje.'); }
  const A = {
    ir, atras, menu: abre, cerrar: cierra,
    menuir(r) { cierra(); sitio[ahora] = scrollY; donde = 0; pila = r === INI ? [] : [INI]; ahora = r; pinta(); },
    lamina(k, b) { const i = IMG[k]; desde = b; lam.innerHTML = `<button data-a="cierralam" aria-label="Cerrar">${ICONO.cerrar}</button><div data-a="cerca"><img src="img/${i.f}.jpg" alt="${esc(i.t)}"></div><p>${i.t}<small>${i.o}. ${esc(i.a)}, ${i.l}. Toque la imagen para acercarla.</small></p>`; lam.hidden = false; app.inert = tope.inert = true; lam.firstChild.focus({ preventScroll: true }); },
    cierralam: cierraLam, cerca(_, b) { const si = b.classList.toggle('cerca'); if (si) { b.scrollLeft = (b.scrollWidth - b.clientWidth) / 2; b.scrollTop = (b.scrollHeight - b.clientHeight) / 2; } },
    paso(r) { donde = 0; ahora = r; cambio = 'replaceState'; pinta(); },
    ver(_, b) { b.hidden = true; b.nextElementSibling.hidden = false; },
    leida(_, b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); },
    edad(k, b) { document.querySelectorAll('.edad').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#fh').dataset.n = k; },
    tam(v) { E.grande = v === '1'; guardar(); tamano(); pinta(); },
    finlec(d) { E.hecho[kFam(+d)] = 1; guardar(); if (+d === E.dia && !pila.some(x => /^(sem|edad)/.test(x))) ir('hoy'); else atras(); },
    fin(x) { const [m, id, ok] = x.split('/'), h = hijo(id), i = idx(h, m); E.hecho[kH(h, m)] = i; h[m] = ok === '1' ? i + 1 : i; guardar(); ir('hoy'); },
    sigue() { E.dia++; guardar(); ir('hoy'); },
    reiniciar() { E.dia = 0; E.hecho = {}; guardar(); ir('hoy'); },
    borrar(id) { E.hijos = E.hijos.filter(h => h.id !== +id); guardar(); pila = ['hoy']; ahora = 'hijos'; pinta(); },
    toca(x, b) { const [k, i] = x.split('/'), c = cur(), v = c.sem[k] = c.sem[k] || [], j = v.indexOf(+i); if (j < 0) v.push(+i); else v.splice(j, 1); guardar(); b.setAttribute('aria-pressed', j < 0); },
    nuevoplan() { planes().push({}); guardar(); ir('plan/' + (planes().length - 1)); },
    borraplan(i) { planes().splice(+i, 1); guardar(); pila = ['hoy', 'maestro']; ahora = 'planes'; pinta(); },
    copiar(x) { copiar(x === 'cur' ? textoCur() : textoPlan(planes()[+x])); }
  };
  Object.assign(A, C.A, W.A);
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, k = a.indexOf(':'); A[k < 0 ? a : a.slice(0, k)](k < 0 ? '' : a.slice(k + 1), b); });
  document.addEventListener('input', e => { const g = e.target.dataset.g; if (!g) return; const r = g.split('.'); let o = E; for (const k of r.slice(0, -1)) o = o[k]; o[r.at(-1)] = e.target.value; guardar(); });
  document.addEventListener('submit', e => {
    e.preventDefault(); if (e.target.dataset.f) return C.enviar(); const id = e.target.dataset.id, h = id === 'nuevo' ? null : hijo(id), n = +(e.target.dataset.n || (h && h.nivel) || 0), nom = $('#nom').value.trim();
    if (!n) return aviso('Toque la edad de su hijo.');
    if (h) { if (h.nivel !== n) { h.lec = 0; h.num = 0; for (const m of ['lec', 'num']) delete E.hecho[kH(h, m)]; } h.nombre = nom; h.nivel = n; } else E.hijos.push({ id: E.sig++, nombre: nom, nivel: n, lec: 0, num: 0 });
    const primero = !h && E.hijos.length === 1; guardar(); pila = primero ? [] : ['hoy']; ahora = primero ? 'hoy' : 'hijos'; donde = 0; pinta();
  });
  tamano(); pinta();
})();
