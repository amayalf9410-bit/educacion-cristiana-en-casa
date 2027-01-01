// Todas las materias: portada de materias, cada materia con sus temas, cada tema listo para enseñar, y qué enseñar a cada edad.
window.MATERIAS = function (u) {
  'use strict';
  const { E, esc, fila, cubre, NIV, guardar, revela } = u, $ = s => document.querySelector(s), C = window.CURSOS, de = id => { const m = C.find(x => x.id === id); if (!m) throw new Error('materia'); return m; };
  const GRUPO = [['Para comenzar', 'Lo que sostiene todo lo demás.', ['fundamentos', 'escuela', 'cuaderno', 'hogar', 'principios']], ['Las seis materias de cada semana', 'Con estas tiene una escuela completa.', ['biblia', 'lenguaje', 'aritmetica', 'historia', 'geografia', 'ciencias']], ['Para la vida y el trabajo', 'Una vez por semana, o cuando surja la ocasión.', ['economia', 'civica', 'oficios', 'cuerpo']], ['Para completar', 'Hermosura, pensamiento y movimiento.', ['literatura', 'algebra', 'musica', 'arte', 'fisica']]].map(g => [g[0], g[1], g[2].filter(i => C.some(m => m.id === i))]);
  const clave = (m, n) => 'tm-' + m.id + '-' + m.tm[n].t, hecho = (m, n) => (E.temas || []).includes(clave(m, n)), van = m => m.tm.filter((_, n) => hecho(m, n)).length, TOTAL = C.reduce((n, m) => n + m.tm.length, 0);
  const limpia = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), plano = s => s.replace(/<[^>]+>/g, '');
  const verso = v => v.map(x => `<blockquote class="verso">${x.t}<cite><button data-a="ir:cap/${x.a}">${x.r}</button></cite></blockquote>`).join('');
  const cuerpo = c => { let h = '', en = 0; for (const p of c) { if (p.t === 'li' && !en) { h += '<ul class="lista">'; en = 1; } if (p.t !== 'li' && en) { h += '</ul>'; en = 0; } h += `<${p.t}>${p.h}</${p.t}>`; } return h + (en ? '</ul>' : ''); };
  const ficha = m => `<button data-a="ir:materia/${m.id}">${MINI(m.i)}<span><b>${m.t}</b><i>${m.f}</i><small>${van(m) ? `${van(m)} de ${m.tm.length} temas vistos` : m.tm.length + ' temas'}</small></span></button>`;
  const IDX = C.flatMap(m => m.tm.map((t, n) => ({ m, n, t, a: limpia(t.t), b: limpia(m.t + ' ' + t.c.map(p => plano(p.h)).join(' ') + ' ' + t.a) })));
  // Busca por comienzo de palabra; primero los que la tienen en el título
  function halla(q) { const p = limpia(q).split(/[^a-z0-9ñ]+/).filter(x => x.length > 1).map(x => new RegExp('(^|[^a-z0-9])' + x)); return p.length ? IDX.map(x => ({ x, k: p.every(r => r.test(x.a)) ? 2 : p.every(r => r.test(x.a + ' ' + x.b)) ? 1 : 0 })).filter(y => y.k).sort((a, b) => b.k - a.k).map(y => y.x) : []; }
  const filas = L => `<div class="grupo">${L.map(x => fila(`ir:tm/${x.m.id}/${x.n}`, MINI(x.t.i), x.t.t, x.m.t, { si: hecho(x.m, x.n), estado: 1 })).join('')}</div>`;
  window.TEMAS = q => { const r = halla(q).slice(0, 5); return r.length ? `<h2>En los temas para enseñar</h2>${filas(r)}` : ''; };
  const lista = q => { const r = halla(q); return q.trim().length < 2 ? '' : r.length ? `<p class="suave">${r.length === 1 ? 'Un tema' : r.length + ' temas'}</p>${filas(r.slice(0, 30))}` : `<p class="intro">No hay temas con «${esc(q.trim())}». Pruebe con una palabra más corta, como «agua» o «ahorro».</p>`; };
  let q0 = '';
  document.addEventListener('input', e => { if (e.target.id !== 'qm') return; q0 = e.target.value; $('#rm').innerHTML = lista(q0); $('#gm').hidden = q0.trim().length > 1; });
  const edades = (n, r) => `<div class="chips edch">${[1, 2, 3, 4].map(k => `<button data-a="${r}/${k}"${k === n ? ' class="si" aria-current="true"' : ''}>${NIV[k]}</button>`).join('')}</div>`;
  const P = {
    materias: () => ({ t: 'Todas las materias', h: `${cubre('m-materias', 'Todas las materias', `${C.length} materias y ${TOTAL} temas listos para enseñar, con preguntas, respuestas y una actividad.`)}
      <label class="busca">${ICONO.lupa}<input id="qm" type="search" autocomplete="off" maxlength="60" placeholder="Busque un tema: agua, ahorro, orar…" aria-label="Buscar un tema" value="${esc(q0)}"></label><div id="rm" aria-live="polite">${lista(q0)}</div>
      <div id="gm"${q0.trim().length > 1 ? ' hidden' : ''}>${GRUPO.map((g, i) => `<div class="titulo gt"><h2>${g[0]}</h2><p>${g[1]}</p></div><div class="mats${i ? '' : ' par2'}">${g[2].map(id => ficha(de(id))).join('')}</div>`).join('')}
      <div class="titulo gt"><h2>Qué enseñar a cada edad</h2><p>Todas las materias en una sola hoja, para planear el año.</p></div>${edades(0, 'ir:alcance')}</div>` }),
    materia(id) {
      const m = de(id), otra = C[(C.indexOf(m) + 1) % C.length];
      return { t: m.t, h: `${cubre(m.i, m.t, m.f)}<div class="mcab"><div><p class="para">${m.p}</p>${verso(m.v)}</div><div class="mpal"><h2>Palabras para estudiar</h2><p class="suave">Toque una para ver su significado.</p><div class="chips">${m.w.map(w => `<button data-a="ir:pal/${w[1]}">${w[0][0].toUpperCase() + w[0].slice(1)}</button>`).join('')}</div></div></div>
        <div class="titulo"><h2>Los temas, en orden</h2></div><ol class="temas">${m.tm.map((t, n) => `<li><button data-a="ir:tm/${m.id}/${n}"${hecho(m, n) ? ' class="si"' : ''}><i>${hecho(m, n) ? ICONO.hecho : n + 1}</i><span><b>${t.t}</b><small>${hecho(m, n) ? 'Visto' : plano(t.c[0].h).split(/(?<=[.?!])\s/)[0]}</small></span>${MINI(t.i)}</button></li>`).join('')}</ol>
        <div class="titulo"><h2>Qué se espera a cada edad</h2></div><dl class="alc">${m.e.map((x, k) => `<div><dt>${NIV[k + 1]}</dt><dd>${x}</dd></div>`).join('')}</dl>
        <div class="pie-lec dos"><button class="bot claro" data-a="ir:materias">Todas las materias</button><button class="bot" data-a="paso:materia/${otra.id}">Siguiente: ${otra.t}</button></div>` };
    },
    tm(id, n) {
      const m = de(id), t = m.tm[n = +n]; if (!t) throw new Error('tema'); const s = m.tm[n + 1], v = hecho(m, n);
      return { t: m.t, h: `<article class="lec tema"><p class="ruta2"><button data-a="ir:materia/${m.id}">${m.t}</button> Tema ${n + 1} de ${m.tm.length}</p><h1>${t.t}</h1><div class="doble"><div>${FOTO(t.i, '', 0)}${verso(t.v)}</div><div class="texto">${cuerpo(t.c)}</div></div>
        <h2>Pregunte</h2><p class="suave noimp">Espere la respuesta de su hijo. Después toque para comparar.</p>${t.q.map(q => `<div class="preg"><p>${q[0]}</p>${revela('Ver respuesta', q[1])}</div>`).join('')}
        <h2>Hagan juntos</h2><div class="tarea texto">${t.a}</div><h2>En el cuaderno</h2><dl class="alc cua"><div><dt>${NIV[1]}</dt><dd>Un dibujo del tema y una palabra debajo.</dd></div><div><dt>${NIV[2]}</dt><dd>El versículo copiado y tres oraciones propias.</dd></div><div><dt>${NIV[3]}</dt><dd>La idea principal, dos razones y un ejemplo de la casa.</dd></div><div><dt>${NIV[4]}</dt><dd>Una página con su opinión, sostenida con la Biblia.</dd></div></dl>
        <div class="pie-lec dos noimp"><button class="bot${v ? ' claro' : ''}" data-a="tvisto:${m.id}/${n}" aria-pressed="${v}">${v ? 'Visto. Tocar para quitar' : 'Ya lo enseñamos'}</button>${s ? `<button class="bot claro" data-a="paso:tm/${m.id}/${n + 1}">Siguiente: ${s.t}</button>` : `<button class="bot claro" data-a="ir:materias">Ver otras materias</button>`}</div><button class="ver noimp" data-a="imprimir">Imprimir este tema</button></article>` };
    },
    alcance(k) {
      k = +k; if (!NIV[k]) throw new Error('edad');
      return { t: 'Plan por edad', h: `<div class="lec"><h1>De ${NIV[k]}</h1><p class="intro">Lo que conviene enseñar en el año, materia por materia. Avance según lo que su hijo ya domina: la edad es solo una guía.</p></div><div class="noimp">${edades(k, 'paso:alcance')}</div>${GRUPO.map(g => `<div class="titulo"><h2>${g[0]}</h2></div><div class="grupo plano">${g[2].map(id => { const m = de(id); return fila('ir:materia/' + id, MINI(m.i), m.t, m.e[k - 1]); }).join('')}</div>`).join('')}<div class="pie-lec noimp"><button class="bot claro" data-a="imprimir">Imprimir este plan</button></div>` };
    }
  };
  const portada = () => `<section class="ancho mport"><div class="mp1"><h2>${C.length} materias para toda la escuela en casa</h2><p>Escoja un tema y enséñelo hoy. Cada uno trae la explicación, el versículo, preguntas con respuesta y algo para hacer juntos.</p><button class="bot" data-a="ir:materias">Ver los ${TOTAL} temas</button></div><div class="mp2">${C.map(m => `<button data-a="ir:materia/${m.id}">${MINI(m.i)}<b>${m.t}</b><small>${m.tm.length}</small></button>`).join('')}</div></section>`;
  return { P, portada, A: { tvisto(x, b) { const [id, n] = x.split('/'), k = clave(de(id), n); E.temas = (E.temas || []).filter(y => y !== k); const si = b.getAttribute('aria-pressed') !== 'true'; if (si) E.temas.push(k); guardar(); b.setAttribute('aria-pressed', si); b.classList.toggle('claro', si); b.textContent = si ? 'Visto. Tocar para quitar' : 'Ya lo enseñamos'; } } };
};
