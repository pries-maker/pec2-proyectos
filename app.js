/* ============================================================
   Proyectos · PEC2 · Estudio
   Lógica de la aplicación (sin dependencias externas)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Utilidades ---------- */

  const $ = (sel, raiz) => (raiz || document).querySelector(sel);
  const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));

  function esc(texto) {
    return String(texto == null ? '' : texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function mezclar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function letra(i) {
    return String.fromCharCode(97 + i);
  }

  function nombreTema(id) {
    const t = TEMARIO.find((x) => x.id === id);
    return t ? t.nombre : id;
  }

  function etiquetaCortaTema(id) {
    const t = TEMARIO.find((x) => x.id === id);
    if (!t) return id;
    const m = t.nombre.match(/^Tema\s+(\d+)/i);
    if (m) return 'Tema ' + m[1];
    return t.nombre;
  }

  function formatearTiempo(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return (h ? String(h).padStart(2, '0') + ':' : '') + String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  function dosDecimales(n) {
    return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
  }

  const NOMBRES_MODO = { reales: 'Solo preguntas reales', mixto: 'Reales + preguntas IA' };

  /* ---------- Estado ---------- */

  const estado = {
    tab: 'temario',
    temaActivo: TEMARIO.length ? TEMARIO[0].id : null,
    configTest: { tema: 'todos', modo: 'reales', numero: 20 },
    test: null,
    configSim: { incluirIA: false },
    sim: null,
  };

  let intervaloReloj = null;

  /* ---------- Pestañas ---------- */

  function cambiarTab(tab) {
    estado.tab = tab;
    $$('.pestana').forEach((b) => {
      const activa = b.dataset.tab === tab;
      b.classList.toggle('activa', activa);
      b.setAttribute('aria-selected', activa ? 'true' : 'false');
    });
    $$('.vista').forEach((v) => {
      const activa = v.id === 'vista-' + tab;
      v.hidden = !activa;
      v.classList.toggle('activa', activa);
    });
  }

  /* ============================================================
     TEMARIO
     ============================================================ */

  function pintarMenuTemas() {
    const cont = $('#lista-temas');
    cont.innerHTML = TEMARIO.map((t) => {
      const m = t.nombre.match(/^Tema\s+(\d+)/i);
      const num = m ? m[1] : '·';
      const corto = t.nombre.replace(/^Tema\s+\d+\s*·\s*/i, '');
      const nP = PREGUNTAS.filter((p) => p.tema === t.id).length;
      return (
        '<div class="tema-fila">' +
        '<button class="tema-boton' + (t.id === estado.temaActivo ? ' activo' : '') + '" data-tema="' + esc(t.id) + '">' +
        '<span class="tema-num">' + esc(num) + '</span><span>' + esc(corto) + '</span></button>' +
        '<button class="tema-ver" data-ver="' + esc(t.id) + '" title="Ver todas las preguntas de ' + esc(corto) + '">Ver preguntas (' + nP + ')</button>' +
        '</div>'
      );
    }).join('');
    $('#total-preguntas').textContent = PREGUNTAS.length;
  }

  function pintarTema(id) {
    const t = TEMARIO.find((x) => x.id === id);
    if (!t) return;
    estado.temaActivo = id;
    const cont = $('#contenido-tema');
    cont.innerHTML =
      '<header class="tema-cabecera"><h2>' + esc(t.nombre) + '</h2>' +
      '<p class="tema-intro">' + esc(t.intro) + '</p></header>' +
      t.secciones.map((s) =>
        '<section class="seccion-tema"><h3>' + esc(s.titulo) + '</h3><ul>' +
        s.puntos.map((p) => '<li>' + esc(p) + '</li>').join('') +
        '</ul></section>'
      ).join('');
    pintarMenuTemas();
  }

  function pintarRepasoTema(id) {
    const t = TEMARIO.find((x) => x.id === id);
    if (!t) return;
    const ps = PREGUNTAS.filter((p) => p.tema === id).sort((a, b) => {
      const [ta, na] = a.num.split('.').map(Number);
      const [tb, nb] = b.num.split('.').map(Number);
      return ta - tb || na - nb;
    });
    const cont = $('#contenido-tema');
    cont.innerHTML =
      '<header class="tema-cabecera"><h2>' + esc(t.nombre) + ' — Todas las preguntas</h2>' +
      '<p class="tema-intro">' + ps.length + ' preguntas del banco. Respuesta correcta y explicación incluida.</p></header>' +
      '<div class="repaso-tema">' +
      ps.map((p, idx) => {
        const corr = p.correctas.map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
        return (
          '<div class="repaso-item">' +
          '<div class="repaso-num">' + esc(p.num) + '</div>' +
          '<div class="repaso-pregunta">' + esc(p.pregunta) + '</div>' +
          '<div class="repaso-opciones">' + p.opciones.map((o, i) => {
            const esCorrecta = p.correctas.includes(i);
            return '<span class="repaso-opcion ' + (esCorrecta ? 'correcta' : '') + '">' +
              letra(i) + ') ' + esc(o) + (esCorrecta ? ' ✔' : '') + '</span>';
          }).join(' ') + '</div>' +
          '<div class="repaso-correcta"><strong>Respuesta correcta:</strong> ' + esc(corr) + '</div>' +
          (p.explicacion ? '<div class="repaso-explicacion"><strong>Por qué:</strong> ' + esc(p.explicacion) + '</div>' : '') +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '<div class="panel-acciones" style="margin-top:20px">' +
      '<button class="boton boton-secundario" id="btn-ver-temario">Volver al temario</button>' +
      '</div>';
    conectarRepasoTema();
  }

  function conectarRepasoTema() {
    const btn = $('#btn-ver-temario');
    if (btn) {
      btn.addEventListener('click', () => {
        pintarTema(estado.temaActivo);
      });
    }
  }

  /* ============================================================
     TEST POR TEMAS
     ============================================================ */

  function preguntasFiltradas(tema, modo) {
    return PREGUNTAS.filter(
      (p) => (tema === 'todos' || p.tema === tema) && (modo === 'mixto' || p.origen === 'real')
    );
  }

  function iniciarTest(preguntas, titulo) {
    estado.test = {
      titulo: titulo,
      preguntas: preguntas,
      indice: 0,
      respuestas: {},
      comprobada: false,
      marcas: {},
      saltadas: {},
      terminado: false,
    };
    pintarTests();
  }

  function pintarTests() {
    const raiz = $('#tests-root');
    if (!estado.test) {
      raiz.innerHTML = vistaConfigTest();
      conectarConfigTest();
      return;
    }
    if (estado.test.terminado) {
      raiz.innerHTML = vistaResultadoTest();
      conectarResultadoTest();
      return;
    }
    raiz.innerHTML = vistaPreguntaTest();
    conectarPreguntaTest();
  }

  function vistaConfigTest() {
    const c = estado.configTest;
    const disponibles = preguntasFiltradas(c.tema, c.modo).length;
    const temas = [{ id: 'todos', nombre: 'Todos los temas' }].concat(
      TEMARIO.map((t) => ({ id: t.id, nombre: t.nombre }))
    );
    return (
      '<div class="panel-config">' +
      '<h2>Tests por tema</h2>' +
      '<p class="panel-sub">Elige el tema y si quieres practicar solo con preguntas reales o combinarlas con preguntas generadas por IA.</p>' +
      '<div class="campo"><span class="campo-etiqueta">Tema</span><div class="opciones-config" id="cfg-tema">' +
      temas.map((t) => '<button class="chip-opcion' + (c.tema === t.id ? ' activa' : '') + '" data-valor="' + esc(t.id) + '">' + esc(t.nombre) + '</button>').join('') +
      '</div></div>' +
      '<div class="campo"><span class="campo-etiqueta">Tipo de preguntas</span><div class="opciones-config" id="cfg-modo">' +
      Object.keys(NOMBRES_MODO).map((m) => '<button class="chip-opcion' + (c.modo === m ? ' activa' : '') + '" data-valor="' + esc(m) + '">' + esc(NOMBRES_MODO[m]) + '</button>').join('') +
      '</div><p class="nota-campo">Las preguntas IA cubren los mismos temas con otro enfoque; están marcadas con la etiqueta <span class="chip chip-ia">IA</span>.</p></div>' +
      '<div class="campo"><span class="campo-etiqueta">Número de preguntas</span><div class="opciones-config" id="cfg-numero">' +
      ['10', '20', '30', 'todas'].map((n) => '<button class="chip-opcion' + (String(c.numero) === n ? ' activa' : '') + '" data-valor="' + esc(n) + '">' + (n === 'todas' ? 'Todas' : n) + '</button>').join('') +
      '</div><p class="nota-campo">Hay <strong>' + disponibles + '</strong> preguntas disponibles con esta configuración.</p></div>' +
      '<div class="panel-acciones"><button class="boton boton-primario" id="btn-empezar-test"' + (disponibles === 0 ? ' disabled' : '') + '>Empezar test</button></div>' +
      '</div>'
    );
  }

  function conectarConfigTest() {
    const c = estado.configTest;
    const grupo = (id, clave, convertir) => {
      const cont = $('#' + id);
      if (!cont) return;
      cont.addEventListener('click', (ev) => {
        const b = ev.target.closest('.chip-opcion');
        if (!b) return;
        c[clave] = convertir(b.dataset.valor);
        pintarTests();
      });
    };
    grupo('cfg-tema', 'tema', (v) => v);
    grupo('cfg-modo', 'modo', (v) => v);
    grupo('cfg-numero', 'numero', (v) => (v === 'todas' ? 'todas' : parseInt(v, 10)));
    const btn = $('#btn-empezar-test');
    if (btn) {
      btn.addEventListener('click', () => {
        const pool = preguntasFiltradas(c.tema, c.modo);
        const n = c.numero === 'todas' ? pool.length : Math.min(c.numero, pool.length);
        const seleccion = mezclar(pool).slice(0, n);
        iniciarTest(seleccion, 'Test de repaso');
      });
    }
  }

  function vistaPreguntaTest() {
    const t = estado.test;
    const p = t.preguntas[t.indice];
    const respuesta = t.respuestas[p.id] || [];
    const comp = t.comprobada;
    const marca = t.marcas[p.id];
    const n = t.preguntas.length;

    let claseFeedback = '';
    let tituloFeedback = '';
    let textoFeedback = '';
    if (comp) {
      if (marca === 'ok') { claseFeedback = 'ok'; tituloFeedback = 'Correcto'; }
      else if (marca === 'parcial') { claseFeedback = 'parcial'; tituloFeedback = 'Parcialmente correcto'; }
      else { claseFeedback = 'fallo'; tituloFeedback = 'Incorrecto'; }
      textoFeedback = p.explicacion || '';
    }

    const opcionesHtml = p.opciones.map((o, i) => {
      const sel = respuesta.includes(i);
      let clase = 'opcion';
      if (sel) clase += ' seleccionada';
      if (comp) {
        clase += ' bloqueada';
        if (p.correctas.includes(i)) clase += ' correcta';
        else if (sel) clase += ' incorrecta';
      }
      const tipo = p.tipo === 'multiple' ? 'checkbox' : 'radio';
      const esCorrecta = p.correctas.includes(i);
      const marcaRes = comp && esCorrecta ? '<span class="marca-resultado">correcta</span>' :
        (comp && sel ? '<span class="marca-resultado">tu respuesta</span>' : '');
      // Nota breve por opción; la explicación completa se muestra una sola vez abajo
      let textoExplicacion = '';
      if (comp) {
        if (esCorrecta && i === p.correctas[0]) {
          textoExplicacion = '<div class="nota-opcion ok">✔ Opción correcta</div>';
        } else if (sel && !esCorrecta) {
          textoExplicacion = '<div class="nota-opcion no">✘ Esta opción no es la correcta</div>';
        }
      }
      return (
        '<label class="' + clase + '">' +
        '<input type="' + tipo + '" name="opcion-' + esc(p.id) + '" value="' + i + '"' + (sel ? ' checked' : '') + (comp ? ' disabled' : '') + '>' +
        '<span class="letra">' + letra(i) + '</span><span>' + esc(o) + '</span>' + marcaRes + '</label>' + textoExplicacion
      );
    }).join('');

    const esUltima = t.indice === n - 1;

    // Feedback general claro y no contradictorio
    let feedbackGeneral = '';
    if (comp) {
      const miResp = respuesta.map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
      const respCorrecta = p.correctas.map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
      if (marca === 'ok') {
        feedbackGeneral = '<div class="feedback-resultado ok">' +
          '<strong>✔ Correcto</strong><br>' +
          'Tu respuesta: ' + esc(miResp) + '<br>' +
          'Por qué: ' + esc(textoFeedback) +
          '</div>';
      } else if (marca === 'parcial') {
        feedbackGeneral = '<div class="feedback-resultado parcial">' +
          '<strong>⚠ Parcialmente correcto</strong><br>' +
          'Tu respuesta: ' + esc(miResp) + '<br>' +
          'Respuesta completa correcta: ' + esc(respCorrecta) + '<br>' +
          'Por qué: ' + esc(textoFeedback) +
          '</div>';
      } else {
        feedbackGeneral = '<div class="feedback-resultado fallo">' +
          '<strong>✗ Incorrecto</strong><br>' +
          'Tu respuesta: ' + esc(miResp || 'sin responder') + '<br>' +
          'Respuesta correcta: ' + esc(respCorrecta) + '<br>' +
          'Por qué: ' + esc(textoFeedback) +
          '</div>';
      }
    }

    return (
      '<div class="quiz-envoltorio">' +
      '<div class="quiz-barra">' +
      '<div class="grupo"><span class="chip chip-contador">Pregunta ' + (t.indice + 1) + ' de ' + n + '</span>' +
      '<span class="chip chip-tema">' + esc(etiquetaCortaTema(p.tema)) + '</span>' +
      (p.origen === 'ia' ? '<span class="chip chip-ia">IA</span>' : '<span class="chip chip-real">Banco real</span>') +
      (p.tipo === 'multiple' ? '<span class="chip chip-multiple">Respuesta múltiple</span>' : '') +
      '</div>' +
      '<button class="boton boton-secundario" id="btn-salir-test">Salir</button>' +
      '</div>' +
      '<div class="progreso"><div class="progreso-barra" style="width:' + (((t.indice) / n) * 100).toFixed(1) + '%"></div></div>' +
      '<div class="tarjeta-pregunta">' +
      '<div class="pregunta-meta"></div>' +
      '<p class="pregunta-texto">' + esc(p.pregunta) + '</p>' +
      '<div class="opciones" id="opciones-pregunta">' + opcionesHtml + '</div>' +
      (comp ? feedbackGeneral : '') +
      '<div class="quiz-acciones">' +
      '<span class="nota-campo">' + (p.tipo === 'multiple' ? 'Selecciona todas las opciones correctas.' : 'Selecciona una opción.') + '</span>' +
      '<div class="derecha">' +
      (comp
        ? '<button class="boton boton-secundario" id="btn-anterior-test"' + (t.indice === 0 ? ' disabled' : '') + '>Anterior</button>' +
          '<button class="boton boton-primario" id="btn-siguiente-test">' + (esUltima ? 'Ver resultados' : 'Siguiente') + '</button>'
        : '<button class="boton boton-primario" id="btn-comprobar-test"' + (respuesta.length === 0 ? ' disabled' : '') + '>Comprobar</button>' +
          '<button class="boton boton-secundario" id="btn-saltar-test">Saltar pregunta</button>') +
      '</div></div></div></div>'
    );
  }

  function conectarPreguntaTest() {
    const t = estado.test;
    const p = t.preguntas[t.indice];

    $$('#opciones-pregunta input').forEach((input) => {
      input.addEventListener('change', () => {
        let resp = t.respuestas[p.id] || [];
        const v = parseInt(input.value, 10);
        if (p.tipo === 'multiple') {
          resp = resp.includes(v) ? resp.filter((x) => x !== v) : resp.concat([v]);
        } else {
          resp = [v];
        }
        t.respuestas[p.id] = resp;
        $$('#opciones-pregunta .opcion').forEach((lab) => {
          const inp = lab.querySelector('input');
          lab.classList.toggle('seleccionada', inp.checked);
        });
        const btn = $('#btn-comprobar-test');
        if (btn) btn.disabled = resp.length === 0;
      });
    });

    const comprobar = $('#btn-comprobar-test');
    if (comprobar) {
      comprobar.addEventListener('click', () => {
        const resp = t.respuestas[p.id] || [];
        const correctas = p.correctas;
        const hits = resp.filter((i) => correctas.includes(i)).length;
        const fallos = resp.filter((i) => !correctas.includes(i)).length;
        let marca;
        if (hits === correctas.length && fallos === 0) marca = 'ok';
        else if (p.tipo === 'multiple' && hits > 0 && fallos === 0) marca = 'parcial';
        else marca = 'fallo';
        t.marcas[p.id] = marca;
        t.comprobada = true;
        pintarTests();
      });
    }

    const siguiente = $('#btn-siguiente-test');
    if (siguiente) {
      siguiente.addEventListener('click', () => {
        if (t.indice === t.preguntas.length - 1) {
          t.terminado = true;
        } else {
          t.indice++;
          t.comprobada = false;
        }
        pintarTests();
      });
    }

    const anterior = $('#btn-anterior-test');
    if (anterior) {
      anterior.addEventListener('click', () => {
        if (t.indice > 0) {
          t.indice--;
          t.comprobada = false;
          pintarTests();
        }
      });
    }

    const salir = $('#btn-salir-test');
    if (salir) {
      salir.addEventListener('click', () => {
        if (confirm('¿Salir del test? Se perderá el progreso.')) {
          estado.test = null;
          pintarTests();
        }
      });
    }

    const saltar = $('#btn-saltar-test');
    if (saltar) {
      saltar.addEventListener('click', () => {
        t.saltadas[p.id] = true;
        if (t.indice === t.preguntas.length - 1) {
          t.terminado = true;
        } else {
          t.indice++;
          t.comprobada = false;
        }
        pintarTests();
      });
    }
  }

  function vistaResultadoTest() {
    const t = estado.test;
    const total = t.preguntas.length;
    const ok = Object.values(t.marcas).filter((m) => m === 'ok').length;
    const parcial = Object.values(t.marcas).filter((m) => m === 'parcial').length;
    const fallo = Object.values(t.marcas).filter((m) => m === 'fallo').length;
    const saltadas = Object.keys(t.saltadas).length;
    const respondidas = total - saltadas;
    const pct = respondidas ? (ok / respondidas) * 100 : 0;
    const fallidas = t.preguntas.filter((p) => !t.saltadas[p.id] && t.marcas[p.id] !== 'ok');
    const listaSaltadas = t.preguntas.filter((p) => t.saltadas[p.id]);

    return (
      '<div class="resultado-panel">' +
      '<h2>Resultado del test</h2>' +
      '<p class="resultado-sub">' + esc(t.titulo) + ' · ' + total + ' preguntas</p>' +
      '<div class="marcador-grande">' +
      '<div class="nota-circulo" style="--pct:' + pct.toFixed(1) + '"><div class="valor">' + (respondidas ? ok + '/' + respondidas : '—') + '<small>' + (respondidas ? 'correctas' : 'sin responder') + '</small></div></div>' +
      '<div class="marcador-datos">' +
      '<div class="dato"><div class="n" style="color:var(--verde)">' + ok + '</div><div class="e">Correctas</div></div>' +
      '<div class="dato"><div class="n" style="color:var(--ambar)">' + parcial + '</div><div class="e">Parciales</div></div>' +
      '<div class="dato"><div class="n" style="color:var(--rojo)">' + fallo + '</div><div class="e">Falladas</div></div>' +
      '<div class="dato"><div class="n">' + saltadas + '</div><div class="e">Saltadas</div></div>' +
      '</div></div>' +
      (fallidas.length
        ? '<div class="revision"><h3>Preguntas a repasar</h3>' + fallidas.map((p) => {
            const resp = (t.respuestas[p.id] || []).map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
            const corr = p.correctas.map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
            return '<div class="revision-item"><div class="rp">' + esc(p.pregunta) + '</div>' +
              '<div class="rr">Tu respuesta: <b class="no">' + esc(resp || 'sin responder') + '</b><br>Correcta: <b class="ok">' + esc(corr) + '</b></div>' +
              (p.explicacion ? '<div class="ex">' + esc(p.explicacion) + '</div>' : '') + '</div>';
          }).join('') + '</div>'
        : '<p class="aviso" style="background:var(--verde-fondo);border-color:#bfe3ce;color:#175d3b">' +
          (saltadas ? 'No hay preguntas falladas. Revisa las preguntas saltadas.' : '¡Todo correcto! Buen trabajo.') +
          '</p>') +
      (listaSaltadas.length
        ? '<div class="revision"><h3>Preguntas saltadas</h3>' + listaSaltadas.map((p) => {
            const corr = p.correctas.map((i) => letra(i) + ') ' + p.opciones[i]).join(' · ');
            return '<div class="revision-item"><div class="rp">' + esc(p.pregunta) + '</div>' +
              '<div class="rr">Sin responder<br>Correcta: <b class="ok">' + esc(corr) + '</b></div>' +
              (p.explicacion ? '<div class="ex">' + esc(p.explicacion) + '</div>' : '') + '</div>';
          }).join('') + '</div>'
        : '') +
      '<div class="panel-acciones">' +
      (fallidas.length ? '<button class="boton boton-secundario" id="btn-repetir-fallos">Repetir fallos</button>' : '') +
      (listaSaltadas.length ? '<button class="boton boton-secundario" id="btn-repetir-saltadas">Repetir saltadas</button>' : '') +
      '<button class="boton boton-secundario" id="btn-nuevo-test">Nuevo test</button>' +
      '<button class="boton boton-primario" id="btn-ir-simulacro">Ir al simulacro</button>' +
      '</div></div>'
    );
  }

  function conectarResultadoTest() {
    const t = estado.test;
    const fallos = t.preguntas.filter((p) => !t.saltadas[p.id] && t.marcas[p.id] !== 'ok');
    const repetir = $('#btn-repetir-fallos');
    if (repetir) {
      repetir.addEventListener('click', () => iniciarTest(mezclar(fallos), 'Repaso de fallos'));
    }
    const repetirSaltadas = $('#btn-repetir-saltadas');
    if (repetirSaltadas) {
      repetirSaltadas.addEventListener('click', () => {
        const saltadas = t.preguntas.filter((p) => t.saltadas[p.id]);
        iniciarTest(mezclar(saltadas), 'Repaso de saltadas');
      });
    }
    const nuevo = $('#btn-nuevo-test');
    if (nuevo) {
      nuevo.addEventListener('click', () => { estado.test = null; pintarTests(); });
    }
    const irSim = $('#btn-ir-simulacro');
    if (irSim) {
      irSim.addEventListener('click', () => cambiarTab('simulacro'));
    }
  }

  /* ============================================================
     SIMULACRO
     ============================================================ */

  function muestraSimulacro(incluirIA) {
    const pool = PREGUNTAS.filter((p) => incluirIA || p.origen === 'real');
    const TOTAL = 40;
    if (pool.length <= TOTAL) return mezclar(pool);

    const porTema = {};
    pool.forEach((p) => { (porTema[p.tema] = porTema[p.tema] || []).push(p); });
    const temas = Object.keys(porTema);
    const cuotas = {};
    let asignadas = 0;

    // reparto proporcional, mínimo 4 por tema con banco suficiente
    const totalPool = pool.length;
    temas.forEach((t) => {
      cuotas[t] = Math.max(4, Math.round((porTema[t].length / totalPool) * TOTAL));
      asignadas += cuotas[t];
    });
    // ajustar hasta 40
    while (asignadas > TOTAL) {
      const t = temas.filter((x) => cuotas[x] > 4).sort((a, b) => cuotas[b] - cuotas[a])[0];
      if (!t) break;
      cuotas[t]--; asignadas--;
    }
    while (asignadas < TOTAL) {
      const t = temas.slice().sort((a, b) => (cuotas[a] / porTema[a].length) - (cuotas[b] / porTema[b].length))[0];
      if (cuotas[t] >= porTema[t].length) break;
      cuotas[t]++; asignadas++;
    }

    let seleccion = [];
    temas.forEach((t) => {
      seleccion = seleccion.concat(mezclar(porTema[t]).slice(0, Math.min(cuotas[t], porTema[t].length)));
    });
    // completar si alguna cuota no se pudo cubrir
    if (seleccion.length < TOTAL) {
      const usadas = new Set(seleccion.map((p) => p.id));
      const resto = mezclar(pool.filter((p) => !usadas.has(p.id)));
      seleccion = seleccion.concat(resto.slice(0, TOTAL - seleccion.length));
    }
    return mezclar(seleccion).slice(0, TOTAL);
  }

  function iniciarSimulacro() {
    const preguntas = muestraSimulacro(estado.configSim.incluirIA);
    estado.sim = {
      preguntas: preguntas,
      indice: 0,
      respuestas: {},
      marcadas: {},
      inicio: Date.now(),
      enviado: false,
      resultado: null,
    };
    arrancarReloj();
    pintarSimulacro();
  }

  function arrancarReloj() {
    pararReloj();
    intervaloReloj = setInterval(() => {
      const el = $('#cronometro');
      if (el && estado.sim && !estado.sim.enviado) {
        el.textContent = '⏱ ' + formatearTiempo(Date.now() - estado.sim.inicio);
      }
    }, 1000);
  }

  function pararReloj() {
    if (intervaloReloj) { clearInterval(intervaloReloj); intervaloReloj = null; }
  }

  function pintarSimulacro() {
    const raiz = $('#simulacro-root');
    if (!estado.sim) {
      raiz.innerHTML = vistaConfigSim();
      const chk = $('#chk-incluir-ia');
      if (chk) chk.addEventListener('change', () => { estado.configSim.incluirIA = chk.checked; });
      const btn = $('#btn-empezar-sim');
      if (btn) btn.addEventListener('click', () => {
        if (estado.sim) { /* noop */ }
        iniciarSimulacro();
      });
      return;
    }
    if (estado.sim.enviado) {
      raiz.innerHTML = vistaResultadoSim();
      conectarResultadoSim();
      return;
    }
    raiz.innerHTML = vistaPreguntaSim();
    conectarPreguntaSim();
  }

  function vistaConfigSim() {
    const nReales = PREGUNTAS.filter((p) => p.origen === 'real').length;
    const nIA = PREGUNTAS.length - nReales;
    return (
      '<div class="panel-config">' +
      '<h2>Simulacro de examen</h2>' +
      '<p class="panel-sub">40 preguntas del banco, con la penalización del examen: cada respuesta incorrecta resta <strong>1/n</strong> (n = número de opciones). Puede haber preguntas de respuesta múltiple.</p>' +
      '<div class="campo"><span class="campo-etiqueta">Banco de preguntas</span>' +
      '<label class="interruptor" for="chk-incluir-ia"><input type="checkbox" id="chk-incluir-ia"' + (estado.configSim.incluirIA ? ' checked' : '') + '>' +
      '<span>Incluir también preguntas generadas por IA <small>' + nReales + ' reales · ' + nIA + ' IA disponibles</small></span></label>' +
      '</div>' +
      '<div class="aviso">En las preguntas de respuesta múltiple: puntuación = aciertos / nº de correctas − fallos / nº de opciones. En las de opción única: +1 si aciertas, −1/n si fallas y 0 si la dejas en blanco.</div>' +
      '<div class="panel-acciones"><button class="boton boton-primario" id="btn-empezar-sim">Comenzar simulacro</button></div>' +
      '</div>'
    );
  }

  function vistaPreguntaSim() {
    const s = estado.sim;
    const p = s.preguntas[s.indice];
    const respuesta = s.respuestas[p.id] || [];
    const n = s.preguntas.length;

    const opcionesHtml = p.opciones.map((o, i) => {
      const sel = respuesta.includes(i);
      const tipo = p.tipo === 'multiple' ? 'checkbox' : 'radio';
      return (
        '<label class="opcion' + (sel ? ' seleccionada' : '') + '">' +
        '<input type="' + tipo + '" name="sim-opcion-' + esc(p.id) + '" value="' + i + '"' + (sel ? ' checked' : '') + '>' +
        '<span class="letra">' + letra(i) + '</span><span>' + esc(o) + '</span></label>'
      );
    }).join('');

    const paleta = s.preguntas.map((q, i) => {
      const clases = ['paleta-boton'];
      if ((s.respuestas[q.id] || []).length) clases.push('respondida');
      if (i === s.indice) clases.push('actual');
      if (s.marcadas[q.id]) clases.push('marcada');
      return '<button class="' + clases.join(' ') + '" data-ir="' + i + '" title="Pregunta ' + (i + 1) + '">' + (i + 1) + '</button>';
    }).join('');

    const respondidas = s.preguntas.filter((q) => (s.respuestas[q.id] || []).length).length;

    return (
      '<div class="quiz-envoltorio">' +
      '<div class="sim-barra">' +
      '<div class="grupo"><span class="chip chip-contador">Pregunta ' + (s.indice + 1) + ' de ' + n + '</span>' +
      '<span class="chip chip-tema">' + esc(etiquetaCortaTema(p.tema)) + '</span>' +
      (p.origen === 'ia' ? '<span class="chip chip-ia">IA</span>' : '<span class="chip chip-real">Banco real</span>') +
      (p.tipo === 'multiple' ? '<span class="chip chip-multiple">Respuesta múltiple</span>' : '') +
      '</div>' +
      '<div class="grupo"><span class="cronometro" id="cronometro">⏱ ' + formatearTiempo(Date.now() - s.inicio) + '</span>' +
      '<button class="boton boton-secundario" id="btn-entregar-sim">Entregar</button></div>' +
      '</div>' +
      '<div class="paleta" aria-label="Navegación por preguntas">' + paleta + '</div>' +
      '<div class="tarjeta-pregunta">' +
      '<p class="pregunta-texto">' + esc(p.pregunta) + '</p>' +
      '<div class="opciones" id="opciones-sim">' + opcionesHtml + '</div>' +
      '<div class="sim-navegacion">' +
      '<button class="boton boton-secundario" id="btn-sim-anterior"' + (s.indice === 0 ? ' disabled' : '') + '>Anterior</button>' +
      '<button class="marcar-boton' + (s.marcadas[p.id] ? ' activa' : '') + '" id="btn-marcar">' + (s.marcadas[p.id] ? '★ Marcada' : '☆ Marcar para revisar') + '</button>' +
      '<span class="espacio"></span>' +
      '<span class="nota-campo" style="margin:0">' + respondidas + '/' + n + ' respondidas</span>' +
      '<button class="boton boton-primario" id="btn-sim-siguiente">' + (s.indice === n - 1 ? 'Ir al final' : 'Siguiente') + '</button>' +
      '</div></div></div>'
    );
  }

  function conectarPreguntaSim() {
    const s = estado.sim;
    const p = s.preguntas[s.indice];

    $$('#opciones-sim input').forEach((input) => {
      input.addEventListener('change', () => {
        let resp = s.respuestas[p.id] || [];
        const v = parseInt(input.value, 10);
        if (p.tipo === 'multiple') {
          resp = resp.includes(v) ? resp.filter((x) => x !== v) : resp.concat([v]);
        } else {
          resp = [v];
        }
        s.respuestas[p.id] = resp;
        $$('#opciones-sim .opcion').forEach((lab) => {
          lab.classList.toggle('seleccionada', lab.querySelector('input').checked);
        });
        // actualizar paleta y contador sin repintar la pregunta
        const botonPaleta = $('.paleta-boton[data-ir="' + s.indice + '"]');
        if (botonPaleta) botonPaleta.classList.toggle('respondida', resp.length > 0);
        const contador = $('.sim-navegacion .nota-campo');
        if (contador) {
          const respondidas = s.preguntas.filter((q) => (s.respuestas[q.id] || []).length).length;
          contador.textContent = respondidas + '/' + s.preguntas.length + ' respondidas';
        }
      });
    });

    const ir = $('#btn-sim-siguiente');
    if (ir) ir.addEventListener('click', () => {
      if (s.indice === s.preguntas.length - 1) {
        mostrarResumenEntrega();
      } else {
        s.indice++;
        pintarSimulacro();
      }
    });

    const ante = $('#btn-sim-anterior');
    if (ante) ante.addEventListener('click', () => { if (s.indice > 0) { s.indice--; pintarSimulacro(); } });

    const marcar = $('#btn-marcar');
    if (marcar) marcar.addEventListener('click', () => {
      s.marcadas[p.id] = !s.marcadas[p.id];
      pintarSimulacro();
    });

    $$('.paleta-boton').forEach((b) => b.addEventListener('click', () => {
      s.indice = parseInt(b.dataset.ir, 10);
      pintarSimulacro();
    }));

    const entregar = $('#btn-entregar-sim');
    if (entregar) entregar.addEventListener('click', mostrarResumenEntrega);
  }

  function mostrarResumenEntrega() {
    const s = estado.sim;
    const respondidas = s.preguntas.filter((q) => (s.respuestas[q.id] || []).length).length;
    const sinResponder = s.preguntas.length - respondidas;
    if (confirm('¿Entregar el simulacro?\n\nRespondidas: ' + respondidas + '\nSin responder: ' + sinResponder + '\n\nLas no respondidas no restan.')) {
      entregarSimulacro();
    }
  }

  function puntuar(p, sel) {
    if (!sel || !sel.length) return 0;
    const n = p.opciones.length;
    if (p.tipo === 'unica') {
      return p.correctas.includes(sel[0]) ? 1 : -1 / n;
    }
    const k = p.correctas.length;
    const hits = sel.filter((i) => p.correctas.includes(i)).length;
    const misses = sel.filter((i) => !p.correctas.includes(i)).length;
    return hits / k - misses / n;
  }

  function entregarSimulacro() {
    const s = estado.sim;
    s.enviado = true;
    const detalle = s.preguntas.map((p) => {
      const sel = s.respuestas[p.id] || [];
      return { id: p.id, puntos: puntuar(p, sel), seleccion: sel };
    });
    const total = detalle.reduce((acc, d) => acc + d.puntos, 0);
    const porTema = {};
    TEMARIO.forEach((t) => { porTema[t.id] = { puntos: 0, n: 0 }; });
    s.preguntas.forEach((p) => {
      const d = detalle.find((x) => x.id === p.id);
      porTema[p.tema] = porTema[p.tema] || { puntos: 0, n: 0 };
      porTema[p.tema].puntos += d.puntos;
      porTema[p.tema].n++;
    });
    s.resultado = {
      total: total,
      detalle: detalle,
      porTema: porTema,
      aciertos: s.preguntas.filter((p) => {
        const d = detalle.find((x) => x.id === p.id);
        return d.seleccion.length && d.seleccion.slice().sort().join(',') === p.correctas.slice().sort().join(',');
      }).length,
      fallos: s.preguntas.filter((p) => {
        const d = detalle.find((x) => x.id === p.id);
        return d.seleccion.length && d.seleccion.slice().sort().join(',') !== p.correctas.slice().sort().join(',');
      }).length,
      enBlanco: s.preguntas.filter((p) => !(s.respuestas[p.id] || []).length).length,
      duracion: Date.now() - s.inicio,
    };
    pararReloj();
    pintarSimulacro();
  }

  function vistaResultadoSim() {
    const s = estado.sim;
    const r = s.resultado;
    const maximo = s.preguntas.length;
    const pct = maximo ? Math.max(0, (r.total / maximo) * 100) : 0;
    const nota = (r.total / maximo) * 10;

    const desglose = TEMARIO.filter((t) => r.porTema[t.id] && r.porTema[t.id].n).map((t) => {
      const d = r.porTema[t.id];
      const p = d.n ? Math.max(0, (d.puntos / d.n) * 100) : 0;
      return (
        '<div class="desglose-fila"><span>' + esc(t.nombre) + '</span>' +
        '<div class="mini-progreso"><span style="width:' + p.toFixed(1) + '%"></span></div></div>'
      );
    }).join('');

    const revision = s.preguntas.map((p, i) => {
      const d = r.detalle.find((x) => x.id === p.id);
      const sel = d.seleccion;
      const respondida = sel.length > 0;
      const bien = respondida && sel.slice().sort().join(',') === p.correctas.slice().sort().join(',');
      const corr = p.correctas.map((x) => letra(x) + ') ' + p.opciones[x]).join(' · ');
      const tuyo = sel.map((x) => letra(x) + ') ' + p.opciones[x]).join(' · ');
      return (
        '<div class="revision-item">' +
        '<div class="rp">' + (i + 1) + '. ' + esc(p.pregunta) + '</div>' +
        '<div class="rr">Tu respuesta: <b class="' + (bien ? 'ok' : 'no') + '">' + esc(tuyo || 'en blanco') + '</b>' +
        (bien ? '' : '<br>Correcta: <b class="ok">' + esc(corr) + '</b>') +
        ' <span style="color:var(--tinta-tenue)">· ' + dosDecimales(d.puntos) + ' pts</span></div>' +
        (p.explicacion ? '<div class="ex">' + esc(p.explicacion) + '</div>' : '') +
        '</div>'
      );
    }).join('');

    return (
      '<div class="resultado-panel">' +
      '<h2>Resultado del simulacro</h2>' +
      '<p class="resultado-sub">40 preguntas · realizada en ' + formatearTiempo(r.duracion) + ' · penalización aplicada</p>' +
      '<div class="marcador-grande">' +
      '<div class="nota-circulo" style="--pct:' + pct.toFixed(1) + '"><div class="valor">' + dosDecimales(r.total) + '<small>puntos</small></div></div>' +
      '<div class="marcador-datos">' +
      '<div class="dato"><div class="n">' + dosDecimales(nota) + '</div><div class="e">Nota / 10</div></div>' +
      '<div class="dato"><div class="n" style="color:var(--verde)">' + r.aciertos + '</div><div class="e">Aciertos</div></div>' +
      '<div class="dato"><div class="n" style="color:var(--rojo)">' + r.fallos + '</div><div class="e">Fallos</div></div>' +
      '<div class="dato"><div class="n">' + r.enBlanco + '</div><div class="e">En blanco</div></div>' +
      '</div></div>' +
      '<div class="desglose-temas">' + desglose + '</div>' +
      '<div class="revision"><h3>Revisión pregunta a pregunta</h3>' + revision + '</div>' +
      '<div class="panel-acciones">' +
      '<button class="boton boton-secundario" id="btn-repetir-sim">Otro simulacro</button>' +
      '<button class="boton boton-primario" id="btn-volver-tests">Volver a tests por tema</button>' +
      '</div></div>'
    );
  }

  function conectarResultadoSim() {
    const rep = $('#btn-repetir-sim');
    if (rep) rep.addEventListener('click', () => { estado.sim = null; pintarSimulacro(); });
    const volver = $('#btn-volver-tests');
    if (volver) volver.addEventListener('click', () => cambiarTab('tests'));
  }

  /* ============================================================
     ARRANQUE
     ============================================================ */

  function iniciar() {
    $$('.pestana').forEach((b) => b.addEventListener('click', () => cambiarTab(b.dataset.tab)));

    $('#lista-temas').addEventListener('click', (ev) => {
      const b = ev.target.closest('.tema-boton');
      if (b) pintarTema(b.dataset.tema);
      const vb = ev.target.closest('.tema-ver');
      if (vb) pintarRepasoTema(vb.dataset.ver);
    });

    pintarMenuTemas();
    if (estado.temaActivo) pintarTema(estado.temaActivo);
    pintarTests();
    pintarSimulacro();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
