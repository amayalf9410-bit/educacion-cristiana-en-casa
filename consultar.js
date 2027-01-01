// Consultar: Biblia Reina-Valera 1960 y Diccionario Webster de 1828. Los archivos grandes se cargan solo cuando hacen falta.
window.CONSULTAR = function (u) {
  'use strict';
  const { esc, fila, icono, cubre, revela, repinta, E, guardar, ruta, ir } = u, $ = s => document.querySelector(s), hoja = $('#hoja');
  const MAPA = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u', ñ: 'n' };
  // Cambia letra por letra, sin cambiar el largo: así se puede marcar en el texto original lo encontrado.
  const norm = s => s.toLowerCase().replace(/[áéíóúüñ]/g, c => MAPA[c]).replace(/[^a-z0-9]/g, ' ');
  const limpia = s => norm(s).trim().replace(/ +/g, ' ');

  // ---- Cargar archivos ----
  const pedidos = {};
  const cargar = f => pedidos[f] || (pedidos[f] = new Promise((ok, mal) => { const s = document.createElement('script'); s.src = f; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); delete pedidos[f]; mal(new Error(f)); }; document.head.append(s); }));
  const LB = 'biblia/lista.js', LD = 'dic/lista.js';
  const espera = (t, m, f) => { const r = ruta(); cargar(f).then(() => { if (ruta() === r) repinta(); }, () => { const c = $('#carga'); if (c) c.textContent = 'No se pudo abrir esta parte. Vuelva e intente otra vez.'; }); return { t, m, h: '<p class="intro" id="carga" role="status">Abriendo…</p>' }; };
  const marca = (t, a, b) => esc(t.slice(0, a)) + '<mark>' + esc(t.slice(a, b)) + '</mark>' + esc(t.slice(b));

  // ---- Biblia ----
  const biblia = [], bNorm = []; let busca = 0, q0 = '', masDe = null, verB = 0;
  window.BIB = (n, c) => { biblia[n] = c.map(x => x.split('\n')); };
  const libroN = l => LIBROS[l][0] === 'Salmos' ? 'Salmo' : LIBROS[l][0], cita = (l, c, v) => `${libroN(l)} ${c}${v ? ':' + v : ''}`;
  const traer = async (l, c, v) => { await cargar(LB); await cargar('biblia/citas.js'); return biblia[l][c - 1][v - 1]; };
  function referencia(q) {
    const m = q.toLowerCase().replace(/[áéíóúüñ]/g, c => MAPA[c]).trim().match(/^((?:[123] ?)?[a-z][a-z ]*?)(?: +(\d+)(?: ?[:., ] ?(\d+))?)?$/); if (!m) return null;
    const n = m[1].replace(/^(san|santo) /, '').replace(/^([123]) ?/, '$1 ').trim(); if (n.length < 3) return null;
    const l = LIBROS.findIndex(b => limpia(b[0]).startsWith(n)); if (l < 0) return null;
    const c = +m[2] || 0; if (c > LIBROS[l][1] || (m[2] && !c)) return null; return { l, c, v: +m[3] || 0 };
  }

  // ---- Diccionario ----
  let D = null, propios = null; const trozos = [];
  window.DIC = (n, a) => { trozos[n] = a; };
  function indice() { if (D) return D; const c = DICL.c.split('\n'), e = DICL.e.split('\n'); D = { c, e, n: c.map(limpia), al: e.map(x => x ? '|' + x.toLowerCase().split('|').map(limpia).join('|') + '|' : ''), i: new Map(c.map((t, i) => [t, i])) }; return D; }
  const trozoDe = i => { const l = DICL.l; let a = 0, b = l.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (l[m] <= i) a = m; else b = m - 1; } return a; };
  const menor = t => { propios = propios || new Set(DICL.p.split(' ')); return t.toLowerCase().replace(/[a-záéíóúüñ]+/g, w => propios.has(w) ? w[0].toUpperCase() + w.slice(1) : w); };
  const bonita = t => { const m = menor(t); return m[0].toUpperCase() + m.slice(1); };
  const palabra = i => `<button class="palabra" data-a="ir:pal/${i}">${esc(bonita(D.c[i]))}</button>`;
  function halla(q) {
    const g = [[], [], [], [], []];
    for (let i = 0; i < D.n.length; i++) {
      const t = D.n[i]; if (t === q) { g[0].push(i); continue; }
      const al = D.al[i];
      if (al.includes('|' + q + '|')) g[1].push(i); else if (t.startsWith(q)) g[2].push(i); else if (q.length > 2 && t.includes(' ' + q)) g[3].push(i); else if (q.length > 2 && al.includes('|' + q)) g[4].push(i);
    }
    g[2].sort((a, b) => D.n[a].length - D.n[b].length); // primero las más cortas: «casa» antes que «casa de campo»
    return [].concat(...g);
  }
  const verbo = q => { const m = q.match(/^(.{2,}?)(o|as?|e|es|an|en|amos|emos|imos|aba[sn]?|abamos|ia[sn]?|iamos|aron|ieron|io|aste|iste|ando|iendo|[ai]d[oa]s?|[aei]ra[sn]?|[aei]re|[aei]remos)$/); if (!m) return []; const r = []; for (let k = m[1]; r.length < 9 && k.length <= q.length; k = q.slice(0, k.length + 1)) { for (const t of /^(i|e$|es$|en$)/.test(m[2]) ? ['er', 'ir', 'ar'] : ['ar', 'er', 'ir']) r.push(k + t); if (k.length >= q.length) break; } return r; };
  const justa = (i, q) => D.n[i] === q || D.al[i].includes('|' + q + '|');
  function hallaDic(txt) {
    indice(); const q = limpia(txt); let r = halla(q), igual = r.some(i => justa(i, q)), k = q;
    if (!igual) for (const x of [q.replace(/ces$/, 'z'), q.replace(/es$/, ''), q.replace(/s$/, ''), q.replace(/as?$/, 'o'), ...verbo(q)]) { const i = x && x !== q ? D.n.indexOf(x) : -1; if (i >= 0) { r = [i, ...r.filter(y => y !== i)]; igual = true; break; } }
    const parecidas = !r.length; while (!r.length && k.length > 2) { k = k.slice(0, -1); r = halla(k); } return { r, igual, parecidas };
  }
  const CLASE = /^((?:sustantivo|verbo|adjetivo|adverbio|participio|preposición|conjunción|interjección|pronombre|artículo|pretérito|prefijo|sufijo|nombre|plural|gerundio)(?: (?:transitivo|intransitivo|reflexivo|impersonal|auxiliar|defectivo|pasivo|activo|presente|pasado|plural|singular|propio|masculino|femenino|colectivo|e intransitivo|o intransitivo|y|o|sustantivo|adjetivo|adverbio|verbo|participio))*)[.,:]? */;
  const IDIOMA = /sajón|latín|lat\.|francés|griego|italiano|español|alemán|holandés|sueco|danés|hebreo|árabe|galés|gótico|irlandés|normando|portugués|armóric|armoric|islandés|ruso|persa|caldeo|siríaco|sánscrito|inglés| y |^de |véase|origen|raíz/i;
  function partes(t) { // clase, origen y texto de un sentido
    let cl = '', or = '', cal = '', m; if ((m = t.match(CLASE))) { cl = m[1]; t = t.slice(m[0].length); }
    if ((m = t.match(/^(\([^()]{1,40}\)) /)) && /^.{0,45}\[/.test(t)) { cal = m[1] + ' '; t = t.slice(m[0].length); }
    if (t[0] === '[') { let n = 0, i = 0; for (; i < t.length; i++) { if (t[i] === '[') n++; else if (t[i] === ']' && !--n) break; } const x = t.slice(1, i); if (i < t.length && IDIOMA.test(x)) { or = x; t = t.slice(i + 1).replace(/^[\s.,;]+/, ''); } }
    return { cl, or, t: (cal + t).trim() };
  }
  const enlaces = s => esc(s).replace(/\{([^{}]+)\}/g, (_, x) => { const k = x.replace(/&amp;/g, '&').replace(/&quot;/g, '"'), i = D.i.get(k); return i === undefined ? menor(k) : `<button class="nexo" data-a="ir:pal/${i}">${esc(menor(k))}</button>`; });
  const deWeb = async i => { await cargar(LD); indice(); const t = trozoDe(i); if (!trozos[t]) await cargar(`dic/${t}.js`); return trozos[t][i - DICL.l[t]]; };
  const corta = (en, re) => { if (re && !en.some(([, ...S]) => S.some(s => re.test(s)))) re = 0; for (const [, ...S] of en) for (const s of S) { const t = partes(s).t.split('\n').find(x => x.replace(/[^a-záéíóúñ]/gi, '').length > 20 && (!re || re.test(x))); if (t) { const p = t.replace(/[{}]/g, '').replace(/^\d+\. ?/, ''); return p.length > 210 ? p.slice(0, p.lastIndexOf(' ', 205)).replace(/[,;:.]$/, '') + '…' : p; } } return ''; };

  // El significado en una o dos líneas, cortado donde termina una idea
  const breve = en => { for (const [, ...S] of en) for (const s of S) { const t = partes(s).t.split('\n').find(x => x.replace(/[^a-záéíóúñ]/gi, '').length > 12); if (!t) continue; const p = t.replace(/[{}]/g, '').replace(/^\d+\. ?/, ''); if (p.length <= 230) return p; const c = p.slice(0, 230), k = Math.max(c.lastIndexOf('. '), c.lastIndexOf('; ')); return k > 50 ? c.slice(0, k) + '.' : c.slice(0, c.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'; } return ''; };
  // Los autores que Webster cita al final («Dryden.») van en letra pequeña
  const conAutor = h => h.replace(/([.!?;»])((?: [A-ZÁÉÍÓÚ][\wáéíóúñ'’]{2,14}\.){1,3})$/, '$1<small class="autor">$2</small>');
  // El retrato de Webster y, a su lado, la lupa: busca solo en el diccionario
  const caja = () => `<div class="vdic">${MINI('webster')}<form data-f="d" role="search"><label class="busca bdic">${ICONO.lupa}<input id="qd" type="search" enterkeyhint="go" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" aria-label="Palabra que busca en el diccionario" placeholder="Busque una palabra"></label></form></div>`;
  const fichas = l => `<div class="chips">${l.map(i => `<button data-a="ir:pal/${i}">${esc(menor(D.c[i]))}</button>`).join('')}</div>`;
  let turno = 0;
  async function rapido() { // responde mientras se escribe, sin salir de la página
    const c = $('#qd'), sal = $('#rd'), cu = $('#cd'); if (!c || !sal) return; const yo = ++turno, q = limpia(c.value); cu.hidden = q.length > 1; sal.hidden = q.length < 2; if (q.length < 2) { sal.innerHTML = ''; return; }
    const H = hallaDic(c.value), i = H.r[0]; if (i === undefined) { sal.innerHTML = '<p class="intro">No está esa palabra. Pruebe con otra, o escríbala en singular.</p>'; return; }
    const otras = H.r.slice(H.parecidas ? 0 : 1, 19), pinta = d => { sal.innerHTML = (H.parecidas ? `<p class="suave">No está «${esc(c.value.trim())}». Estas se parecen:</p>` : `<button class="breve" data-a="ir:pal/${i}"><b>${esc(bonita(D.c[i]))}</b><span>${d}</span><em>Ver el significado completo</em></button>${otras.length ? '<h2>También puede ser</h2>' : ''}`) + fichas(otras); };
    pinta('…'); if (H.parecidas) return; try { const d = breve(await deWeb(i)); if (yo === turno && sal.isConnected) pinta(esc(d)); } catch (e) { if (yo === turno) pinta('Toque para leer.'); }
  }

  // ---- Buscar en los dos libros, con una sola lupa ----
  async function buscar() {
    const yo = ++busca, q = limpia(q0), sal = $('#res'); if (!sal) return; masDe = null;
    if (q.length < 2) { sal.innerHTML = `<h2>Pruebe con esto</h2><div class="chips">${['Juan 3:16', 'Salmo 23', 'familia', 'libertad', 'gobierno', 'amor'].map(x => `<button data-a="pon:${x}">${x}</button>`).join('')}</div>`; return; }
    await Promise.all([cargar(LB), cargar(LD)]).catch(() => 0); if (yo !== busca || !window.LIBROS || !window.DICL) return;
    const ref = referencia(q0), H = hallaDic(q0), dic = ref && ref.c ? [] : H.r, n6 = dic.slice(0, 6);
    sal.innerHTML = `${ref ? `<button class="bot" data-a="ir:${ref.c ? `cap/${ref.l}/${ref.c}${ref.v ? '/' + ref.v : ''}` : `cap/${ref.l}/1`}">${ICONO.biblia}Abrir ${ref.c ? cita(ref.l, ref.c, ref.v) : LIBROS[ref.l][0]}</button>` : ''}
      ${dic.length ? `<h2>En el diccionario</h2>${H.parecidas ? `<p class="suave">No está «${esc(q0.trim())}». Estas se parecen.</p>` : ''}<div id="ld">${n6.map(palabra).join('')}</div>${dic.length > 6 ? '<button class="enlace" data-a="masdic">Ver más palabras</button>' : ''}` : ''}<div id="tms">${TEMAS(q)}</div><div id="rb"></div>`;
    if (ref && ref.c) $('#tms').innerHTML = ''; masDic = () => { $('#ld').innerHTML = dic.slice(0, 60).map(palabra).join(''); };
    if (ref && ref.c) return; const rb = $('#rb'); rb.innerHTML = '<h2>En los versículos de las clases</h2><p class="suave" role="status">Buscando…</p>'; await new Promise(r => setTimeout(r, 350)); if (yo !== busca) return;
    const sec = q.split(' ').join(' +'), frase = new RegExp('(^| )(' + sec + ')(?= |$)'), todas = q.split(' ').map(w => new RegExp('(^| )(' + w + ')')), A = [], B = [];
    for (let l = 0; l < 66; l++) {
      try { await cargar('biblia/citas.js'); } catch (e) { rb.innerHTML = '<p class="intro">No se pudo abrir la Biblia. Intente otra vez.</p>'; return; }
      if (l % 6 === 5) await new Promise(r => setTimeout(r)); if (yo !== busca) return;
      bNorm[l] = bNorm[l] || biblia[l].map(c => c.map(norm));
      bNorm[l].forEach((c, i) => c.forEach((t, j) => { let m = t.match(frase); if (m) A.push([l, i, j, m.index + m[1].length, m[2].length]); else if (todas.every(w => w.test(t))) { m = t.match(todas[0]); B.push([l, i, j, m.index + m[1].length, m[2].length]); } }));
    }
    if (!rb.isConnected) return; const R = A.concat(B); let n = 0;
    rb.innerHTML = `<h2>En los versículos de las clases</h2><a class="bot claro" target="_blank" rel="noopener" href="https://www.biblegateway.com/quicksearch/?quicksearch=${encodeURIComponent(q0.trim())}&amp;version=RVR1960">${ICONO.biblia}Buscar en toda la Biblia</a><p class="suave" role="status">${R.length ? `${R.length === 1 ? 'Un versículo' : R.length.toLocaleString('es-BO') + ' versículos'} con «${esc(q0.trim())}».` : `Ningún versículo tiene «${esc(q0.trim())}». Pruebe con menos palabras.`}</p><div id="lista"></div>`;
    masDe = () => { const v = $('#mas'); if (v) v.remove(); $('#lista').insertAdjacentHTML('beforeend', R.slice(n, n += 30).map(([l, c, v, a, k]) => `<button class="hallado" data-a="ir:cap/${l}/${c + 1}/${v + 1}"><b>${cita(l, c + 1, v + 1)}</b>${marca(biblia[l][c][v], a, a + k)}</button>`).join('') + (n < R.length ? '<button class="bot claro" id="mas" data-a="mas">Ver más versículos</button>' : '')); };
    if (R.length) { masDe(); while (n < verB && n < R.length) masDe(); }
  }
  let masDic = null;

  // ---- Estudio de una palabra ----
  const EST = {
    sabiduría: [[19, 2, 6], [58, 1, 5], [19, 9, 10], '¿De quién viene la sabiduría?|¿En qué se diferencia de saber muchas cosas?|¿Qué decisión de esta semana necesita sabiduría?'],
    libertad: [[47, 5, 13], [42, 8, 32], [46, 3, 17], '¿De dónde viene la libertad verdadera?|¿Para qué se debe usar?|¿Qué me quita la libertad por dentro?'],
    ley: [[18, 19, 7], [44, 13, 10], [19, 6, 23], '¿Quién dio la primera ley?|¿Para qué sirve una ley justa?|¿Qué regla de la casa cuida a todos?'],
    gobierno: [[22, 9, 6], [19, 16, 32], [19, 29, 2], '¿Quién gobierna sobre todo?|¿Por qué es difícil gobernarse uno mismo?|¿Qué me toca gobernar hoy?'],
    carácter: [[19, 22, 1], [41, 16, 10], [44, 5, 4], '¿Con qué se forma el carácter?|¿Por qué vale más que las riquezas?|¿Qué hice bien hoy, sin que nadie me viera?'],
    trabajo: [[19, 14, 23], [50, 3, 23], [0, 2, 15], '¿Quién dio el primer trabajo?|¿Para quién trabajamos?|¿Qué trabajo voy a terminar hoy?'],
    verdad: [[42, 14, 6], [48, 4, 25], [18, 15, 2], '¿Quién es la verdad?|¿Qué daño hace una mentira pequeña?|¿Qué verdad me cuesta decir?'],
    justicia: [[32, 6, 8], [19, 14, 34], [4, 16, 20], '¿Qué pide Dios de cada uno?|¿Qué le pasa a un pueblo sin justicia?|¿A quién debo tratar mejor?'],
    familia: [[0, 18, 19], [18, 128, 3], [5, 24, 15], '¿Para qué formó Dios la familia?|¿Qué se aprende primero en la casa?|¿Cómo voy a servir a mi familia hoy?'],
    propiedad: [[1, 20, 15], [43, 5, 4], [18, 24, 1], '¿De quién son todas las cosas?|¿Por qué robar es malo?|¿Qué cosa prestada debo devolver?'],
    conciencia: [[43, 24, 16], [53, 1, 5], [44, 2, 15], '¿Para qué nos dio Dios la conciencia?|¿Qué pasa si no la escuchamos?|¿De qué me avisa hoy?'],
    unión: [[18, 133, 1], [48, 4, 3], [45, 12, 12], '¿Qué une de verdad a las personas?|¿Hay que ser iguales para estar unidos?|¿Con quién debo hacer las paces?']
  };
  const SENT = { propiedad: /derecho exclusivo|cosa poseída/i }; // qué sentido mostrar cuando no es el primero
  const NEST = Object.keys(EST), DIAV = [[18, 119, 105], [5, 1, 9], [19, 3, 5], [18, 23, 1], [39, 6, 33], [42, 3, 16], [44, 12, 2], [47, 5, 22], [22, 40, 31], [19, 22, 6], [49, 4, 13], [18, 127, 1], [4, 6, 6], [39, 5, 9], [58, 1, 22], [19, 15, 1], [24, 3, 23], [45, 13, 4], [18, 46, 1], [48, 6, 4], [41, 6, 31]];
  const hoyN = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); };
  const guardados = () => E.gua || (E.gua = []), notas = () => E.notas || (E.notas = {});
  const TIT = 'Diccionario de Webster';

  const letras = x => { const s = new Set(); for (const t of D.n) if (t.startsWith(x) && /^[a-z]/.test(t[x.length] || '')) s.add(t[x.length]); return `<div class="abc">${[...s].sort().map(l => `<button data-a="${x ? 'paso' : 'ir'}:abc/${x + l}">${x + l}</button>`).join('')}</div>`; };

  const P = {
    consultar() {
      const g = guardados().length, p = NEST[hoyN() % NEST.length], [l, c, v] = DIAV[hoyN() % DIAV.length];
      return { t: 'Consultar', h: `<header class="cabeza"><h1>Consultar</h1><p>Lea la Biblia, busque el significado de sus palabras y guarde lo que aprende.</p></header><button class="campo-b" data-a="ir:buscar">${ICONO.lupa}Busque una palabra o un versículo</button>
        <div class="libros2"><button data-a="ir:leebib">${FOTO('biblia', '', 0)}<b>Biblia</b><span>Reina-Valera 1960</span></button><button data-a="ir:leedic">${FOTO('webster', '', 0)}<b>Diccionario</b><span>Noah Webster, 1828</span></button></div>
        <button class="vdia" data-a="ir:cap/${l}/${c}/${v}"><small>Versículo de hoy</small><span id="vd">…</span></button>
        <button class="pdia" data-a="ir:estudio/${p}"><small>Palabra de hoy</small><b>${p[0].toUpperCase() + p.slice(1)}</b><span id="pd">…</span></button>
        <div class="titulo"><h2>Estudie una palabra</h2></div><p class="suave">Defina, re-investigue, razone y anote. Es el método de la Sección del Maestro.</p><div class="chips">${NEST.map(x => `<button data-a="ir:estudio/${x}"${notas()[x] ? ' class="si"' : ''}>${x}</button>`).join('')}</div>
        ${g ? `<div class="grupo">${fila('ir:guardados', icono('marca'), 'Mis versículos', g === 1 ? 'Uno guardado' : g + ' guardados')}</div>` : ''}`,
        luego: async () => { const r = ruta(); try { const t = await traer(l, c, v); if (ruta() === r) $('#vd').innerHTML = `${esc(t)} <i>${cita(l, c, v)}</i>`; await cargar(LD); const d = corta(await deWeb(hallaDic(p).r[0]), SENT[p]); if (ruta() === r) $('#pd').textContent = d; } catch (e) { if (ruta() === r) for (const k of ['#vd', '#pd']) if ($(k).textContent === '…') $(k).textContent = 'Toque para leer.'; } } };
    },
    leebib: () => P.biblia(),
    leedic() { if (!window.DICL) return espera(TIT, 'dic', LD); indice();
      const u = (E.pals || []).filter(i => D.c[i]);
      return { t: TIT, m: 'dic', h: `<h1 class="ch">Diccionario de Noah Webster</h1><p class="suave">Escriba una palabra y lea su significado al instante.</p>${caja()}<div id="rd" role="status" hidden></div><div id="cd">${u.length ? `<h2>Las últimas que abrió</h2>${fichas(u)}` : ''}<h2>Para empezar</h2>${fichas(NEST.map(w => hallaDic(w).r[0]))}<h2>Por letra</h2>${letras('')}</div>`, luego: () => { if (matchMedia('(hover: hover)').matches) $('#qd').focus({ preventScroll: true }); } };
    },
    abc(x) {
      if (!window.DICL) return espera(TIT, 'dic', LD); indice(); x = limpia(x);
      const r = []; D.n.forEach((t, i) => { if (t.startsWith(x) && !t.includes(' ')) r.push(i); }); const muchas = r.length > 90 && x.length < 5, just = x.length > 1 ? r.filter(i => D.n[i] === x) : [];
      return { t: TIT, m: 'dic', h: `${caja()}<div id="rd" role="status" hidden></div><div id="cd"><h1 class="ch">Empiezan con «${esc(x)}»</h1>${muchas ? (just.length ? fichas(just) : '') + '<p class="suave">Toque cómo sigue la palabra.</p>' + letras(x) : fichas(r)}<button class="enlace" data-a="${x.length > 1 ? 'paso:abc/' + x.slice(0, -1) : 'paso:leedic'}">Volver a las letras anteriores</button></div>` };
    },
    biblia() {
      if (!window.LIBROS) return espera('Biblia', 'biblia', LB);
      const g = (a, b) => `<div class="libros">${LIBROS.slice(a, b).map((l, i) => `<button data-a="paso:${l[1] === 1 ? `cap/${a + i}/1` : 'libro/' + (a + i)}">${l[0]}</button>`).join('')}</div>`;
      return { t: 'Libros de la Biblia', m: 'biblia', h: `<div class="titulo"><h2>Antiguo Testamento</h2></div>${g(0, 39)}<div class="titulo"><h2>Nuevo Testamento</h2></div>${g(39, 66)}` };
    },
    libro(l) {
      if (!window.LIBROS) return espera('Biblia', 'biblia', LB); const [n, k] = LIBROS[l];
      return { t: n, m: 'biblia', h: `<p class="intro">Toque el capítulo.</p><div class="caps">${Array.from({ length: k }, (_, i) => `<button data-a="paso:cap/${l}/${i + 1}">${i + 1}</button>`).join('')}</div><button class="enlace" data-a="paso:biblia">Escoger otro libro</button>` };
    },
    cap(l, c, v) {
      l = +l; c = +c; if (!window.LIBROS) return espera('Biblia', 'biblia', LB); if (!biblia[l]) return espera('Biblia', 'biblia', 'biblia/citas.js');
      const t = biblia[l][c - 1], k = LIBROS[l][1], an = c > 1 ? [l, c - 1] : l ? [l - 1, LIBROS[l - 1][1]] : 0, si = c < k ? [l, c + 1] : l < 65 ? [l + 1, 1] : 0, g = new Set(guardados().map(x => x.k));
      E.bib = [l, c]; guardar();
      return { t: 'Biblia Reina-Valera 1960', m: 'biblia', ve: v ? '#v' + v : '', h: `<div class="donde"><button data-a="ir:biblia">${libroN(l)}${ICONO.baja}</button><button data-a="ir:libro/${l}">${c}${ICONO.baja}</button>${an ? `<button class="fl" data-a="paso:cap/${an[0]}/${an[1]}" aria-label="Capítulo anterior">${ICONO.atras}</button>` : '<span></span>'}${si ? `<button class="fl" data-a="paso:cap/${si[0]}/${si[1]}" aria-label="Capítulo siguiente">${ICONO.sigue}</button>` : ''}</div><h1 class="ch">${cita(l, c)}</h1>
        ${t.some(x => x) ? '<p class="suave">Versículos de este capítulo que usamos en las clases. Toque uno para estudiarlo.</p>' : '<p class="intro">Lea este capítulo completo con el botón de abajo.</p>'}<div class="capitulo">${t.map((x, i) => !x ? '' : `<p id="v${i + 1}" data-a="vers:${l}/${c}/${i + 1}" class="${+v === i + 1 ? 'este' : ''}${g.has(`${l}/${c}/${i + 1}`) ? ' gua' : ''}"><b>${i + 1}</b> ${esc(x)}</p>`).join('')}</div><a class="bot lee" target="_blank" rel="noopener" href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(cita(l, c))}&amp;version=RVR1960">${ICONO.biblia}Leer ${cita(l, c)} completo</a>${si ? `<div class="pie-lec"><button class="bot" data-a="paso:cap/${si[0]}/${si[1]}">${cita(si[0], si[1])}${ICONO.sigue}</button></div>` : ''}` };
    },
    buscar: () => ({ t: 'Buscar', h: `<h1 class="ch">Buscar en todo</h1><p class="suave">Busca a la vez en la Biblia, en el diccionario y en los temas para enseñar.</p><form data-f="b" role="search"><label class="busca">${ICONO.lupa}<input id="qb" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="60" aria-label="Palabra o versículo" placeholder="ley, familia, Juan 3:16" value="${esc(q0)}"></label></form><div id="res"></div>`, luego: () => { if (!q0) $('#qb').focus(); return buscar(); } }),
    pal(i) {
      i = +i; if (!window.DICL) return espera(TIT, 'dic', LD); indice(); if (!D.c[i]) throw new Error('palabra'); const t = trozoDe(i); if (!trozos[t]) return espera(TIT, 'dic', `dic/${t}.js`);
      const en = trozos[t][i - DICL.l[t]], tit = bonita(D.c[i]); E.pals = [i, ...(E.pals || []).filter(x => x !== i)].slice(0, 8); guardar();
      const h = en.map(([ing, ...S]) => `<section class="sentido">${S.map(s => { const p = partes(s), T = p.t.split('\n').filter(x => x.trim());
        return `${p.cl ? `<p class="clase">${p.cl[0].toUpperCase() + p.cl.slice(1)}</p>` : ''}${T.map(x => `<p>${conAutor(enlaces(x))}</p>`).join('')}${p.or ? revela('Origen de la palabra', enlaces(p.or.replace(/\n/g, ' '))) : ''}`; }).join('')}${ing ? `<p class="ingles">En inglés: <i lang="en">${esc(ing)}</i></p>` : ''}</section>`).join('');
      const nP = en.reduce((n, [, ...S]) => n + S.reduce((k, s) => k + partes(s).t.split('\n').filter(x => x.trim()).length, 0), 0), br = nP > 3 ? breve(en) : '', cl = partes(en[0][1] || '').cl, ings = [...new Set(en.map(x => x[0]).filter(Boolean))].slice(0, 4);
      const cuerpo = br ? `<div class="breve"><small>En pocas palabras</small><span>${esc(br)}</span></div><details class="entero"><summary>Leer el significado completo</summary>${h}</details>` : h;
      return { t: TIT, m: 'dic', h: `${caja()}<div id="rd" role="status" hidden></div><div id="cd"><div class="voz"><h1>${esc(tit)}</h1></div>${br ? `<p class="datos">${cl ? cl[0].toUpperCase() + cl.slice(1) : ''}${cl && ings.length ? ' · ' : ''}${ings.length ? `En inglés: <i lang="en">${esc(ings.join(', '))}</i>` : ''}</p>` : ''}${cuerpo}<div class="pie-lec dos">${i ? `<button class="bot claro chico" data-a="paso:pal/${i - 1}">${esc(bonita(D.c[i - 1]))}</button>` : '<span></span>'}${i < D.c.length - 1 ? `<button class="bot claro chico" data-a="paso:pal/${i + 1}">${esc(bonita(D.c[i + 1]))}</button>` : ''}</div></div>` };
    },
    estudiar: () => ({ t: 'Estudiar una palabra', h: `<h1 class="ch">Estudiar una palabra</h1><p class="suave">Escoja una. Lea qué significa, búsquela en la Biblia, razone y anote.</p><div class="chips">${NEST.map(x => `<button data-a="ir:estudio/${x}"${notas()[x] ? ' class="si"' : ''}>${x}</button>`).join('')}</div>` }),
    estudio(w) {
      const x = EST[w]; if (!x) throw new Error('estudio'); if (!window.DICL) return espera('Estudiar una palabra', '', LD); const i = hallaDic(w).r[0];
      return { t: 'Estudiar una palabra', h: `<div class="lec"><h1>${w[0].toUpperCase() + w.slice(1)}</h1>
        <section class="est"><i>1</i><div><h2>Defina</h2><p id="ed">…</p><button class="ver" data-a="ir:pal/${i}">Leer en Webster</button></div></section>
        <section class="est"><i>2</i><div><h2>Re-Investigue en la Biblia</h2>${x.slice(0, 3).map((r, k) => `<button class="hallado" id="ev${k}" data-a="ir:cap/${r.join('/')}">…</button>`).join('')}<button class="ver" data-a="enbib:${w}">Buscar más</button></div></section>
        <section class="est"><i>3</i><div><h2>Razone</h2><ul class="lista">${x[3].split('|').map(q => `<li>${q}</li>`).join('')}</ul></div></section>
        <section class="est"><i>4</i><div><h2>Anote</h2><label class="campo">Lo que aprendí, y lo que voy a hacer<textarea data-g="notas.${w}" rows="5" maxlength="2000">${esc(notas()[w] || '')}</textarea></label><p class="suave">Se guarda solo. Cópielo también en su cuaderno.</p></div></section></div>`,
        luego: async () => { const r = ruta(); const d = corta(await deWeb(i), SENT[w]); if (ruta() !== r) return; $('#ed').textContent = d; for (let k = 0; k < 3; k++) { const t = await traer(...x[k]); if (ruta() !== r) return; $('#ev' + k).innerHTML = `<b>${cita(...x[k])}</b>${esc(t)}`; } } };
    },
    guardados() { if (!window.LIBROS) return espera('Mis versículos', 'biblia', LB); return { t: 'Mis versículos', m: 'biblia', h: guardados().map(x => `<button class="hallado" data-a="ir:cap/${x.k}"><b>${cita(...x.k.split('/').map(Number))}</b>${esc(x.t)}</button>`).join('') || '<p class="intro">Abra la Biblia, toque un versículo y guárdelo.</p>' }; }
  };

  // ---- Hoja de un versículo ----
  let volver = null;
  function cierra() { if (hoja.hidden) return false; hoja.hidden = true; hoja.innerHTML = ''; if (volver) volver.classList.remove('este'); volver = null; return true; }
  const pintaHoja = (l, c, v) => { const t = biblia[l][c - 1][v - 1], si = guardados().some(x => x.k === `${l}/${c}/${v}`);
    hoja.innerHTML = `<div class="hj"><b>${cita(l, c, v)}</b><button data-a="cierrahoja" aria-label="Cerrar">${ICONO.cerrar}</button></div><p class="suave">Toque una palabra para ver su significado.</p><p class="toca">${esc(t).replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]{3,}/g, w => `<button data-a="signi:${w}">${w}</button>`)}</p><p id="sig" role="status"></p><button class="bot${si ? ' claro' : ''}" data-a="guardav:${l}/${c}/${v}">${ICONO.marca}${si ? 'Quitar de mis versículos' : 'Guardar versículo'}</button>`; };
  const A = {
    mas() { if (masDe) masDe(); verB = Math.max(verB, 30) + 30; }, masdic(_, b) { b.remove(); masDic(); },
    pon(t) { q0 = t; $('#qb').value = t; verB = 0; buscar(); }, enbib(t) { q0 = t; verB = 0; ir('buscar'); },
    vers(x, p) { const [l, c, v] = x.split('/').map(Number); cierra(); volver = p; p.classList.add('este'); pintaHoja(l, c, v); hoja.hidden = false; },
    cierrahoja: cierra,
    async signi(w, b) { const s = $('#sig'); hoja.querySelectorAll('.toca .si').forEach(x => x.classList.remove('si')); b.classList.add('si'); await cargar(LD); const H = hallaDic(w); if (!H.igual) { s.textContent = `«${w}» no está en el diccionario de Webster.`; return; } const i = H.r[0], d = corta(await deWeb(i)); if (b.isConnected && b.classList.contains('si')) s.innerHTML = `<b>${esc(bonita(D.c[i]))}.</b> ${esc(d)} <button class="nexo" data-a="abrepal:${i}">Leer todo</button>`; },
    abrepal(i) { cierra(); ir('pal/' + i); },
    guardav(x) { const g = guardados(), i = g.findIndex(y => y.k === x), [l, c, v] = x.split('/').map(Number); if (i < 0) g.unshift({ k: x, t: biblia[l][c - 1][v - 1] }); else g.splice(i, 1); guardar(); const p = $('#v' + v); if (p) p.classList.toggle('gua', i < 0); pintaHoja(l, c, v); }
  };
  let reloj;
  document.addEventListener('input', e => { if (e.target.id === 'qb') { q0 = e.target.value; verB = 0; clearTimeout(reloj); reloj = setTimeout(buscar, 220); } else if (e.target.id === 'qd') { clearTimeout(reloj); reloj = setTimeout(rapido, 120); } });
  // Dentro del diccionario, la lupa de arriba lleva a la casilla del diccionario y no a la Biblia
  document.addEventListener('click', e => { const c = $('#qd'); if (!c || !e.target.closest('#tope [data-a="ir:buscar"]')) return; e.stopPropagation(); scrollTo(0, 0); c.focus(); c.select(); }, true);
  document.addEventListener('click', e => { if (!hoja.hidden && !hoja.contains(e.target) && e.target.isConnected && !e.target.closest('.capitulo p')) cierra(); });
  return { P, A, cierra, enviar() { clearTimeout(reloj); const c = $('#qd'); if (c) { const H = limpia(c.value).length > 1 ? hallaDic(c.value) : { r: [] }; if (H.r.length && !H.parecidas) { c.blur(); ir('pal/' + H.r[0]); } else rapido(); return; } document.activeElement.blur(); buscar(); } };
};
