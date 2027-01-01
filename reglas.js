// Un cuadro de ejemplo para la regla de cada unidad de lectura. Lo que va entre [corchetes] se resalta.
(function (G) {
  const R = {
    2: [
      [['Comienza con mayúscula', '[T]omás tiene un perro'], ['Termina con punto', 'Tomás tiene un perro[.]'], ['Los nombres propios', '[B]olivia, [M]arina, [S]ucre']],
      [['Para preguntar', '[¿]Quién llegó[?]'], ['Para admirarse', '[¡]Qué lindo día[!]']],
      [['Persona', 'la [maestra]'], ['Animal', 'el [burro]'], ['Lugar', 'el [pueblo]'], ['Cosa', 'el [puente]']],
      [['¿Qué hace?', 'Pedro [camina]'], ['¿Qué hacen?', 'Las niñas [cantan]'], ['¿Qué hizo?', 'Mamá [cocinó]']],
      [['1', '[Primero], preparo la tierra'], ['2', '[Después], pongo la semilla'], ['3', '[Al final], la riego']],
      [['¿Cómo es?', 'un árbol [alto]'], ['¿De qué color?', 'una flor [roja]'], ['¿Cuántos?', '[tres] nidos']],
      [['Comienzo', '¿Quién es, y dónde está?'], ['Problema', '¿Qué pasó?'], ['Final', '¿Cómo se arregló?']],
      [['Mire la primera letra', '[a]gua, [b]urro, [c]asa'], ['Si es igual, la segunda', 'p[a]pa, p[e]rro, p[i]so']],
      [['Separa las cosas', 'papa[,] maíz[,] yuca y arroz'], ['Antes de la última', 'va [y], sin coma']],
      [['Raya: alguien habla', '[—]Buenos días.'], ['Dice quién habló', '—Buenos días [—dijo Ana—].']],
      [['Antes de r y de l', '[b]razo, ca[b]le'], ['Después de m', 'ca[mb]io'], ['Después de n', 'i[nv]ierno']],
      [['Regla clara', '[Escuchamos] sin interrumpir'], ['Regla confusa', 'Portarse bien']],
      [['Ayer', 'yo [canté]'], ['Hoy', 'yo [canto]'], ['Mañana', 'yo [cantaré]']],
      [['Tapa', 'Título y nombre'], ['Adentro', 'Una idea en cada página'], ['Al final', 'La fecha']]
    ],
    3: [
      [['¿De quién habla?', 'La persona'], ['¿Qué pasó?', 'El hecho más importante'], ['¿Cómo terminó?', 'El final']],
      [['Idea', '[El agua es valiosa].'], ['Razón', 'Sin ella no hay siembra.'], ['Razón', 'Los animales también la necesitan.']],
      [['Sujeto: ¿quién?', '[La hija menor] terminó la hilera'], ['Predicado: ¿qué hace?', 'La hija menor [terminó la hilera]']],
      [['Fuerza al final', 'cami[ón], ma[má]'], ['Fuerza en la penúltima', '[ár]bol, [lá]piz'], ['Fuerza en la antepenúltima', '[mú]sica, [pá]jaro']],
      [['Una orden por paso', '1. [Mida] la madera'], ['En su orden', '2. [Corte] sobre la línea']],
      [['¿Quién?', 'mi abuelo'], ['¿Cuándo y dónde?', 'ayer, en la plaza'], ['¿Qué pasó?', 'encontró una silla']],
      [['Verso', 'Cada renglón'], ['Estrofa', 'Un grupo de versos'], ['Rima', 'cant[ar], mir[ar]']],
      [['Lea el párrafo', '¿De qué habla todo?'], ['Busque la idea', 'Muchas veces está al comienzo'], ['Dígala corta', 'En una sola oración']],
      [['Añade', '[además], [también]'], ['Cambia', '[pero], [sin embargo]'], ['Da la causa', '[porque], [por eso]']],
      [['Hecho: se comprueba', 'Trabajó ocho horas'], ['Opinión: alguien lo cree', 'Es el mejor trabajo']],
      [['Arriba', 'Lugar y fecha'], ['Saludo', 'Señor director:'], ['Cuerpo', 'Qué pide, y por qué'], ['Abajo', 'Nombre y firma']],
      [['Largo', 'En el momento en que llegó la lluvia'], ['Corto', '[Cuando] llovió']],
      [['Pregunta cerrada', '¿Le gustó? Responden «sí»'], ['Pregunta abierta', '¿[Cómo] lo hizo? Cuentan más']],
      [['Comienzo', 'Diga de qué va a hablar'], ['Medio', 'Tres ideas, con un ejemplo'], ['Final', 'Repita la más importante']]
    ],
    4: [
      [['Idea principal', 'Lo que el autor defiende'], ['Razones', 'Por qué lo dice'], ['Pruebas', 'Hechos que lo muestran']],
      [['Introducción', 'La idea'], ['Desarrollo', 'Una razón en cada párrafo'], ['Conclusión', 'Lo que se debe hacer']],
      [['Lo de afuera', 'Sus manos, su voz'], ['Lo que hace', 'Comparte el pan'], ['Lo de adentro', 'Es generosa']],
      [['Lo que creo', 'Una oración clara'], ['Por qué', 'La Biblia, la razón, los hechos'], ['Lo que otros dicen', 'Se responde con respeto']],
      [['Quiénes', 'Nombres completos'], ['Qué acuerdan', 'Cosa, cantidad y fecha'], ['Si no se cumple', 'Qué se hará'], ['Firmas', 'De todos']],
      [['Pregunta', '¿Qué quiero saber?'], ['Fuente', '¿Quién lo dice? ¿Cuándo?'], ['Nota', 'Con mis palabras']],
      [['Borrador', 'Escriba sin detenerse'], ['Revisión', 'Ordene y quite lo que sobra'], ['Limpio', 'Copie, y ponga las fuentes']],
      [['Palabra', 'Pueblo'], ['Clase', 'es un [grupo de personas]'], ['Diferencia', 'que [comparte] tierra, lengua e historia']],
      [['En qué se parecen', '[ambos], [igual que]'], ['En qué no', '[en cambio], [mientras que]']],
      [['Causa', '[porque], [debido a]'], ['Consecuencia', '[por eso], [entonces]']],
      [['Resumir', 'Con mis palabras, más corto'], ['Citar', 'Palabras exactas, entre [«»]']],
      [['¿A quién obliga?', 'A todos, o a algunos'], ['¿Qué manda?', '[debe], [puede], [no puede]'], ['¿Y si no se cumple?', 'La sanción']],
      [['Necesidad', 'Qué falta'], ['Plan', 'Quién, qué y cuándo'], ['Cuentas', 'Cuánto cuesta'], ['Revisión', 'Qué se logró']],
      [['Saludo', 'A quién se habla'], ['Gracias', 'A quién le debo'], ['Mensaje', 'Una sola idea'], ['Despedida', 'Corta']]
    ]
  };
  G.REGLA = (n, k) => `<table class="regla"><tbody>${R[n][k].map(([a, b]) => `<tr><th>${a}</th><td>${b.replace(/\[([^\]]+)\]/g, '<mark>$1</mark>')}</td></tr>`).join('')}</tbody></table>`;
})(window);
