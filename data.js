/* ============================================================
   Datos del sitio de estudio - Proyectos GITI (PEC2)
   Banco real: PDFs de tests facilitados por el alumno.
   Preguntas marcadas 'ia': generadas por IA.
   ============================================================ */

const TEMARIO = [
 {
  "id": "t6",
  "nombre": "Tema 6 · Aprovisionamientos",
  "intro": "Gestión de compras y contratación dentro de la ingeniería de desarrollo: cómo se pide una oferta, cómo se compara y se decide, cómo se emite la orden de compra y cómo se activan, inspeccionan y transportan los suministros hasta la obra.",
  "secciones": [
   {
    "titulo": "La gestión de compras en la ingeniería de desarrollo",
    "puntos": [
     "La ingeniería de desarrollo tiene una fase documental (ingeniería de detalle) y una fase de ejecución material: gestión de compras y contratación, supervisión de construcción y montaje y puesta en servicio.",
     "Gestión de compras: conjunto de operaciones necesarias para adquirir y entregar en obra todos los materiales y equipos, conforme a las especificaciones de la ingeniería de detalle, al mínimo coste compatible con la calidad fijada y el plazo adecuado.",
     "En contratos EPC (Engineering, Procurement and Construction) suele existir un departamento de compras con cuatro funciones básicas: Compras, Activación, Inspección y Tráfico."
    ]
   },
   {
    "titulo": "Las cuatro funciones básicas",
    "puntos": [
     "Compras: desde la elección de posibles suministradores hasta la colocación de la orden de compra o pedido y sus cambios posteriores.",
     "Activación: controlar y presionar para cumplir todas las fechas parciales de entrega.",
     "Inspección: control de calidad de materiales y equipos.",
     "Tráfico: transporte de materiales y equipos desde su origen hasta la obra, y su manipulación, almacenamiento, traslado, etc.",
     "Se aplica a equipos y maquinaria, materiales, contratación de construcción y montaje y contratación de instalaciones completas (unidades paquete). Es imprescindible el apoyo de los departamentos técnicos."
    ]
   },
   {
    "titulo": "La petición de ofertas",
    "puntos": [
     "La gestión de compras está subordinada a la ingeniería de detalle: no se puede adquirir lo que no está perfectamente especificado.",
     "Requisición de oferta (request for proposal, RFP): documentos de ingeniería que definen el objeto técnico de la compra: especificación técnica (cantidad, tipo, características, calidad, pruebas), planos y esquemas, y documentos complementarios (envío de planos, piezas de repuesto...).",
     "Petición de oferta (request for quotation, RFQ): carta comercial normalizada (invitation for bid) acompañada de la requisición, las condiciones generales de compra y las condiciones de entrega y otras que inciden en el precio final.",
     "Condiciones generales de compra: fijan responsabilidades sobre transporte, manipulación y seguros, el lugar de entrega y permiten comparar cotizaciones sobre bases iguales. Incluyen Incoterms, plazos de validez, revisión de precios, condiciones de pago, avales, garantías, penalizaciones, embalaje y lista de repuestos recomendados.",
     "Selección de proveedores (vendor list): archivo de doble entrada (por proveedor: historial, cumplimiento, capacidad; por producto). Se solicita oferta, como mínimo, a tres proveedores.",
     "Registro de ofertas (record of tenders): identifica todas las peticiones, fechas y situación; se actualiza constantemente para detectar retrasos en la recepción de cotizaciones."
    ]
   },
   {
    "titulo": "Incoterms 2020 (los citados en el tema)",
    "puntos": [
     "EXW (ex-works): la mercancía se recoge en la fábrica o almacén del vendedor; el vendedor no realiza ningún trámite de transporte ni de exportación.",
     "FOB (free on board): el precio incluye el transporte hasta el medio elegido (barco, tren, avión...) y los gastos aduaneros de exportación.",
     "CIF (cost, insurance and freight): coste, seguro y flete hasta destino.",
     "DAP (delivered at place): entrega en destino, sin despacho de importación.",
     "DDP (delivered duty paid): el comprador no realiza ningún trámite de importación ni tiene responsabilidad; el vendedor asume todo."
    ]
   },
   {
    "titulo": "Análisis, comparación y decisión de compra",
    "puntos": [
     "Doble punto de vista: técnico (lo realizan los especialistas) y económico (departamento de compras).",
     "La comparación económica incluye el precio de compra, las condiciones de operación (consumo de energía...) y el mantenimiento (frecuencia, coste de repuestos...).",
     "Es habitual contactar con los oferentes para aclarar conceptos y se suele usar una tabla de valoración ponderada (calidad técnica, fiabilidad, precio, coste de funcionamiento, servicio técnico, garantías...).",
     "El proceso es caro y complejo, por lo que no se hace para elementos de bajo valor. Las decisiones finales se documentan."
    ]
   },
   {
    "titulo": "La orden de compra",
    "puntos": [
     "Es la culminación de la fase de compras. En muchas ocasiones la propiedad participa activamente y firma las órdenes de compra y contratos.",
     "Documentos principales: requisiciones de compra, requisiciones de oferta (modificadas tras la negociación, con especificación técnica y anejos), condiciones generales del pedido (con garantías y penalizaciones) y cambios de pedido.",
     "Los cambios de pedido pueden deberse a modificaciones de orden técnico, técnico y económico, o cambios de condiciones generales. Existe un registro de órdenes de compra que identifica todas las órdenes y sus modificaciones."
    ]
   },
   {
    "titulo": "Activación de pedidos",
    "puntos": [
     "Objetivo: impulsar, controlar y colaborar con los suministradores para cumplir los plazos de entrega y no retrasar la finalización del proyecto.",
     "Actividades: persecución y registro de planos de vendedores, control interno del circuito de aprobaciones, envío de planos revisados, plan de visitas a fabricantes y sus proveedores, información sobre retrasos, colaboración con inspección y con tráfico, información sobre defectos y sobre posible aplicación de penalizaciones."
    ]
   },
   {
    "titulo": "Inspección de materiales y equipos",
    "puntos": [
     "Objetivo: asegurar que todos los equipos y materiales cumplen las especificaciones, planos, códigos e instrucciones solicitadas.",
     "Actividades: programa de visitas de inspección, recepción y estudio de documentos definitivos, visitas a fabricantes y proveedores, calificación de soldadores y métodos de soldadura, información sobre cambios de diseño y problemas económicos, presencia en pruebas parciales y finales, cumplimiento de normas de seguridad.",
     "Los inspectores no están autorizados a aprobar cambios técnicos ni económicos propuestos por el proveedor: deben transmitirse a los departamentos de ingeniería.",
     "Documentos: informes de progreso de fabricación, informes de inspección final, certificados de aceptación e informes de visita."
    ]
   },
   {
    "titulo": "Tráfico, catálogo mecánico y repuestos",
    "puntos": [
     "Tráfico: controla y supervisa embalaje, manejo, transporte y almacenamiento hasta la obra; está muy condicionado por los Incoterms. Los materiales se suelen dividir en tres grupos: gran volumen y peso (transportes especiales), susceptibles de embarcarse por bloques completos y materiales pequeños o aislados.",
     "En proyectos internacionales el tráfico se encarga además de contactos con organismos oficiales y locales, permisos, importaciones temporales y definitivas, exportaciones, fletes marítimos/aéreos, seguros y asistencia técnica a suministradores.",
     "Catálogo mecánico: colección de documentos que definen equipos y materiales en todos sus aspectos para la operación y el mantenimiento posteriores. Lo elabora el departamento de compras y activación, y comienza desde que se inician las adquisiciones.",
     "Repuestos: recomendados por el suministrador, estudiados por el departamento técnico y aprobados por la propiedad; su seguimiento lo efectúa activación. Suelen pedirse aparte y enviarse a la planta ya terminada para almacenarse."
    ]
   },
   {
    "titulo": "Contratación de obras civiles y montajes",
    "puntos": [
     "Obras civiles: contratación directamente o en nombre de la propiedad. Áreas: movimiento de tierras, infraestructura y urbanización, hormigones, estructuras metálicas, albañilería y acabados.",
     "El procedimiento es similar a la compra de materiales, aunque muchas veces lo gestionan los ingenieros de proyecto con apoyo de los departamentos técnicos, no el departamento de compras.",
     "Actividades: lista de posibles contratistas, comprobación de su carga de trabajo, petición de oferta (planos, especificaciones, mediciones...), análisis y comparación, adjudicación y contratación.",
     "Características del contrato: entrega de la obra (recepción provisional y definitiva), responsabilidades, garantías y penalizaciones, ampliaciones y modificaciones con imputación al responsable que las origina (propiedad, contratista, empresa de ingeniería...).",
     "Montajes: especialidades mecánica, tuberías, eléctrica, aislamientos y calefactados e instrumentación. En las responsabilidades hay que distinguir entre un mal funcionamiento debido al montaje o a defectos del equipo."
    ]
   },
   {
    "titulo": "Unidades paquete",
    "puntos": [
     "Instalación que, por razones de seguridad, complejidad o tradición, se compra como conjunto integrado, con responsabilidad completa del suministrador (tratamiento de agua de calderas, aguas residuales, instalaciones de vapor, manipulación de sólidos, pintura, galvanizados...).",
     "Es un contrato mixto de suministro y montaje con responsabilidad total. Hay que definirlas al comienzo del proyecto y especificar consumos, producción y rendimientos.",
     "Se tratan como un equipo único con un único responsable. El contrato es del tipo «llave en mano» (varios tipos de contrato a la vez), con responsabilidad global de producción y consumos, garantías parciales y totales y transferencia a la propiedad de una unidad lista para funcionar."
    ]
   }
  ]
 },
 {
  "id": "t7",
  "nombre": "Tema 7 · Construcción, montaje y puesta en marcha",
  "intro": "La ejecución material del proyecto, sus protagonistas, la dirección de obra, los modelos de organización de la ejecución, las modificaciones, la terminación mecánica y la puesta en servicio.",
  "secciones": [
   {
    "titulo": "La ejecución material del proyecto",
    "puntos": [
     "Es la etapa en la que el proyecto toma forma física y se materializa en una planta: la más costosa e irreversible.",
     "Suele confiarse a uno o varios contratistas bajo la supervisión de un tercero, habitualmente la empresa de ingeniería.",
     "La estructura mínima de supervisión es el director/a facultativo de obra, con atribuciones legales de auténtica dirección y primera línea de responsabilidad en construcción y montaje. En grandes proyectos industriales pertenece a una empresa de ingeniería y está acompañado de un equipo multidisciplinar."
    ]
   },
   {
    "titulo": "Protagonistas de la obra",
    "puntos": [
     "Propiedad (cliente): decide, aconsejada por la ingeniería, si optar por uno o varios contratistas; paga a los contratistas.",
     "Constructora: única o formada por varios contratistas; se encarga de la realización de la obra. El jefe o jefa de obra la representa, debe ser aceptado por el promotor y está a disposición de la dirección de obra.",
     "Dirección facultativa: supervisa la correcta realización de las obras, tiene la máxima autoridad y responsabilidad. La integran el director/a de obra, el director/a de la ejecución de la obra y el coordinador/a de seguridad y salud.",
     "También intervienen el proyectista, el coordinador de seguridad y salud, las entidades y laboratorios de control de calidad, los proveedores y suministradores, y la administración pública competente."
    ]
   },
   {
    "titulo": "La dirección de obra",
    "puntos": [
     "Es la persona o equipo con titulación adecuada, designada por el promotor, directamente responsable de comprobar y vigilar la correcta realización de las obras.",
     "Es personal, transferible pero no delegable, y se desarrolla a pie de obra.",
     "Responsabilidades: técnica (la obra se ejecuta conforme al proyecto), civil (la obra mantiene buen estado durante la construcción) y penal (prevenir accidentes).",
     "Funciones: asegurar suficiencia de medios personales y materiales, aseguramiento de la calidad a lo largo de todo el proceso constructivo y supervisión del cumplimiento de seguridad y salud.",
     "Actividades de supervisión en campo: organización y coordinación; técnicas (seguridad, vigilancia de medios y métodos, control de calidad, compras locales, cumplimiento de la ingeniería de detalle, propuestas de modificación, precios contradictorios); administración (mediciones, certificaciones, plazos, recepción y almacenamiento, administración de la obra).",
     "Precio contradictorio: precio que surge por errores en los equipos recibidos (cargo al suministrador) o por unidades de obra o tareas no previstas. Su cargo se discute entre ingeniería y contratista y lo aprueba la propiedad."
    ]
   },
   {
    "titulo": "Organización de la obra: contratista único o varios contratistas",
    "puntos": [
     "Contratista único: suele tener una buena organización que le permite controlar todo el programa de construcción. Presenta un plan de obra al director de obra, que debe aprobarlo. La labor de la ingeniería se reduce fundamentalmente a la dirección facultativa.",
     "Varios contratistas: la organización es más compleja; se suele optar por este modelo en proyectos de larga duración. La empresa de ingeniería adquiere más protagonismo: dirección y coordinación de toda la construcción y montaje.",
     "Organigrama típico: director del proyecto, dirección facultativa (director de obra, director de ejecución), coordinador de seguridad y salud, supervisores de obra civil, mecánicos, tuberías, eléctricos, instrumentación, almacén, mediciones y certificaciones, administración, compras en campo, ingeniería de detalle en campo y programación/control de costes."
    ]
   },
   {
    "titulo": "Alternativas para la ejecución del proyecto",
    "puntos": [
     "Protagonistas: grupo promotor, proyectista, contratista. El proyectista (quien redacta el proyecto de construcción) asume responsabilidades ética, civil (económica por daños directos o consecuenciales a su cliente por errores u omisiones) y penal (por daño a personas).",
     "Proyectista: profesional de la propiedad (proyectos pequeños o medianos, tecnología conocida, empresa con experiencia): mínimas ventajas salvo casos concretos; inconvenientes: mayor coste total, personal técnico propio que no atiende a su cometido principal y técnicos de producción que no son los mejores proyectistas.",
     "Proyectista: consultor (contratos independientes con proyectista, contratista general y suministradores). El contratista general es responsable de precios y plazos; la propiedad gestiona y compra directamente los equipos. El consultor redacta documentos, asume la dirección facultativa y el control técnico (a veces de plazos y precios).",
     "EPC (Engineering, Procurement & Construction): el proyectista es una empresa de ingeniería que hace ingeniería básica, de detalle, gestión de compras y construcción. Contratos independientes con proyectista, contratistas y suministradores. El proyectista es responsable de plazos y los contratistas de precios; el proyectista gestiona y la propiedad compra los equipos.",
     "EPCM (Engineering, Procurement and Construction Management): igual que EPC pero la empresa de ingeniería no ejecuta la construcción, solo la supervisa (dirección facultativa). Los contratistas individuales por especialidad pueden sustituirse por un contratista general.",
     "Llave en mano (contratista general): un solo contrato y un solo responsable de precio, plazo y calidad. Incluye todo: licencias, ingeniería, suministros, transporte, obras civiles, montajes, asistencia técnica... Es la alternativa más cara y más arriesgada para la propiedad.",
     "Otras alternativas: filial o subsidiaria de una empresa existente y ampliación de una empresa existente."
    ]
   },
   {
    "titulo": "Modificaciones y ampliaciones",
    "puntos": [
     "Modificación: solución alternativa de interés por razones técnicas, económicas o de plazo.",
     "Ampliación: modificación que añade nuevos elementos, con incremento de trabajo y coste.",
     "Pueden proponerlas cualquiera de las partes implicadas. La empresa de ingeniería las valora técnicamente y modifica el proyecto; la propiedad las aprueba y asume el gasto."
    ]
   },
   {
    "titulo": "Terminación y aceptación mecánica",
    "puntos": [
     "Terminación mecánica: instalación lista para iniciar las pruebas.",
     "Aceptación mecánica = recepción provisional. Consecuencias: finaliza el período de construcción y montaje, se fijan las fechas para el cumplimiento de plazos y para posibles penalizaciones, y es el punto de partida para los plazos de garantía de equipos.",
     "En contratos «llave en mano» suele producirse en ese momento la transferencia de propiedad de la instalación. Comienzan a contar los plazos de garantía hasta la recepción definitiva.",
     "Recepción provisional y definitiva: la provisional al terminar la puesta en servicio; la definitiva tras el período de garantía."
    ]
   },
   {
    "titulo": "La puesta en servicio",
    "puntos": [
     "Tres fases consecutivas: 1) Pruebas (operaciones preliminares, recambios...); 2) Puesta en marcha (totalidad de la planta en circuitos cerrados, tan largos como sea posible, con agua y aire o nitrógeno); 3) Puesta en operación (primero por secciones, con materias primas, análisis de laboratorio y comparación con las condiciones teóricas planificadas).",
     "Al final: recepción definitiva (aceptación final) y garantías.",
     "El jefe de operación se ocupa de la planificación y presupuesto de la puesta en servicio, los recursos, manuales y personal de operación, operaciones preliminares, pruebas, hojas de registro, puesta en marcha, manual de mantenimiento (catálogo mecánico), personal de mantenimiento, laboratorios y administración de la planta."
    ]
   }
  ]
 },
 {
  "id": "t8",
  "nombre": "Tema 8 · Seguridad y salud en el proyecto",
  "intro": "Marco legal de prevención de riesgos laborales en obras de construcción (LPRL y RD 1627/1997), coordinadores de seguridad y salud, estudio y estudio básico, plan de seguridad y salud, libro de incidencias, paralización de trabajos y derechos de los trabajadores (material T08 + L04).",
  "secciones": [
   {
    "titulo": "Legislación",
    "puntos": [
     "Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (LPRL): establece el cuerpo básico de garantías y responsabilidades para proteger la salud de los trabajadores frente a los riesgos derivados de las condiciones de trabajo.",
     "RD 1627/1997, de 24 de octubre: disposiciones mínimas de seguridad y salud en las obras de construcción. Transpone la Directiva 92/57/CEE. Es la norma clave en la actividad proyectual.",
     "Otras normas: RD 486/1997 (lugares de trabajo), RD 485/1997 (señalización), RD 1215/1997 (equipos de trabajo), RD 773/1997 (equipos de protección individual), RD 1000/2010 (visado colegial obligatorio) y RD 171/2004 (coordinación de actividades empresariales).",
     "El Anexo I del RD 1627/97 recoge una lista no exhaustiva de actividades (excavaciones, movimiento de tierras, construcción, montaje/desmontaje de prefabricados, acondicionamiento e instalaciones, transformación, rehabilitación, reparación, desmantelamiento, derribo, mantenimiento, conservación, saneamiento...).",
     "El Anexo II recoge los trabajos con riesgos especiales: sepultamiento, hundimiento y caída en altura; agentes químicos o biológicos especialmente graves; radiaciones ionizantes; ahogamiento por inmersión; excavaciones en túneles, pozos y movimientos de tierra subterráneos; inmersión con equipo subacuático; cajones de aire comprimido; explosivos; montaje/desmontaje de elementos pesados."
    ]
   },
   {
    "titulo": "Definiciones del RD 1627/97",
    "puntos": [
     "Promotor: cualquier persona física o jurídica por cuenta de la cual se realiza la obra.",
     "Proyectista: autor o autores encargados por el promotor de la totalidad o parte del proyecto.",
     "Coordinador durante la elaboración del proyecto: técnico competente designado por el promotor para coordinar la aplicación de las normas, principios y medidas preventivas durante la redacción.",
     "Coordinador durante la ejecución: técnico competente integrado en la dirección facultativa, designado por el promotor para las tareas preventivas concretas en seguridad y salud laboral.",
     "Dirección facultativa: técnico o técnicos competentes designados por el promotor para la dirección, control y ejecución de la obra.",
     "Contratista, subcontratista y trabajador autónomo: quien asume contractualmente la ejecución ante el promotor, quien la asume ante el contratista y quien trabaja sin contrato laboral, respectivamente. Si el autónomo emplea a trabajadores por cuenta ajena, se le considera contratista o subcontratista."
    ]
   },
   {
    "titulo": "Coordinadores de seguridad y salud",
    "puntos": [
     "En la elaboración del proyecto: obligatorio cuando intervienen varios proyectistas. Puede ser uno de ellos si cumple los requisitos. Si se incorporan proyectistas durante la redacción, debe designarse entonces.",
     "En la ejecución: obligatorio cuando interviene más de una empresa, o una empresa y trabajadores autónomos, o diversos autónomos, antes del inicio o tan pronto se constate. Es independiente de que coincidan en el tiempo.",
     "El promotor no puede delegar ni transmitir esta designación, ni siquiera por contrato. La designación de coordinadores no exime al promotor de sus responsabilidades.",
     "Funciones del coordinador de ejecución: coordinar la aplicación de los principios preventivos en las decisiones técnicas y organizativas; estimar el tiempo requerido; coordinar las actividades de contratistas, subcontratistas y autónomos; aprobar el plan de seguridad y sus modificaciones; organizar la coordinación de actividades empresariales; coordinar el control de métodos de trabajo; adoptar medidas de acceso restringido a la obra."
    ]
   },
   {
    "titulo": "Estudio de seguridad y salud",
    "puntos": [
     "Obligatorio cuando se da alguno de estos supuestos: presupuesto de ejecución por contrata (PEC) igual o superior a 75 millones de pesetas (450.759,08 €); duración estimada > 30 días laborables empleando en algún momento a más de 20 trabajadores simultáneamente; volumen de obra estimado (suma de días de trabajo × trabajadores) > 500; obras de túneles, galerías, conducciones subterráneas y presas.",
     "El PEC = (PEM + GG + BI) × (1 + IVA).",
     "Lo elabora un técnico competente designado por el promotor; si existe coordinador en fase de proyecto, le corresponde elaborarlo o hacer que se elabore bajo su responsabilidad.",
     "Contenido: Memoria (procedimientos, equipos y medios auxiliares; riesgos evitables y medidas correctoras; riesgos no evitados y medidas preventivas; servicios sanitarios, higiénicos, de descanso y alojamiento), Pliego de condiciones particulares, Planos, Mediciones y Presupuesto.",
     "El presupuesto del estudio se incorpora al presupuesto general de la obra como un capítulo más; no incluye los costes exigidos por la correcta ejecución profesional de los trabajos."
    ]
   },
   {
    "titulo": "Estudio básico de seguridad y salud",
    "puntos": [
     "Cuando no se alcanzan los umbrales anteriores. Es obligatorio igualmente (la obligación recae en el promotor).",
     "Lo elabora el técnico competente designado por el promotor, o el coordinador en su caso.",
     "Contenido: normas de seguridad aplicables; riesgos evitables y medidas correctoras; riesgos no eliminables y medidas preventivas; medidas específicas para trabajos con riesgos especiales del Anexo II; previsiones para trabajos posteriores.",
     "Es un documento exclusivamente descriptivo, sin presupuesto, y debe ser lo suficientemente detallado para permitir elaborar el plan de seguridad."
    ]
   },
   {
    "titulo": "Plan de seguridad y salud en el trabajo",
    "puntos": [
     "Es requisito indispensable para poder iniciar los trabajos. Lo elabora cada contratista, en aplicación del estudio o estudio básico, para analizar, estudiar, desarrollar y complementar sus previsiones según su propio sistema de ejecución. Entrega a subcontratistas y autónomos la parte que les corresponda (libro de subcontratación).",
     "Medidas alternativas: el plan puede incluir propuestas del contratista si aportan justificación técnica, no disminuyen los niveles de protección y, en planes basados en un estudio, incluyen valoración económica que no reduzca el importe total.",
     "Aprobación: coordinador de seguridad y salud durante la ejecución, antes de iniciarse la obra; si no existe, la dirección facultativa; en obras públicas, los órganos rectores de la administración adjudicataria previo informe del coordinador.",
     "Instrumento básico de ordenación: identificación de riesgos evitables, evaluación de los no eliminables y planificación preventiva. Constituye la evaluación general de riesgos de la obra.",
     "Modificación: por cambios en el proceso, materiales, diseño, organización, equipos, incidentes o cambio de contratista (el entrante debe elaborar su propio plan). La aprueba el coordinador de ejecución o, en su defecto, la dirección facultativa."
    ]
   },
   {
    "titulo": "Libro de incidencias",
    "puntos": [
     "Debe haber uno por centro de trabajo, con hojas por duplicado, y un único ejemplar por obra.",
     "Lo facilita el colegio profesional al que pertenezca el técnico que aprobó el plan de seguridad y salud o, en obras públicas, la oficina de supervisión de proyectos u órgano equivalente.",
     "Se mantiene en la obra en poder del coordinador de ejecución o, en su caso, de la dirección facultativa.",
     "Pueden anotar: dirección facultativa, contratistas, subcontratistas y autónomos, personas u órganos con responsabilidades preventivas de las empresas, representantes de los trabajadores y técnicos de los órganos especializados de las administraciones.",
     "Tras la anotación, el coordinador o la dirección facultativa remite copia a la Inspección de Trabajo y Seguridad Social en el plazo de 24 horas. Las anotaciones se notifican al contratista afectado y a los representantes de sus trabajadores."
    ]
   },
   {
    "titulo": "Paralización de los trabajos y derechos de los trabajadores",
    "puntos": [
     "Pueden paralizar por riesgo grave e inminente: los representantes legales de los trabajadores o delegados de prevención (art. 21 LPRL) y el inspector de trabajo (art. 44 LPRL).",
     "El coordinador de ejecución o cualquier persona de la dirección facultativa, ante incumplimiento de medidas de seguridad, advierte al contratista dejando constancia en el libro; ante riesgo grave e inminente puede disponer la paralización de los tajos o de toda la obra, dando cuenta a la Inspección, a los contratistas afectados y a los representantes de los trabajadores.",
     "Derechos de los trabajadores: información (previa al inicio, clara, continua y actualizada), consulta y participación, formación, y vigilancia de la salud.",
     "El trabajador debe usar correctamente los equipos de protección; la protección colectiva prevalece sobre la individual.",
     "Comité de Seguridad y Salud: órgano paritario y colegiado de participación para la consulta regular de las actuaciones preventivas de la empresa."
    ]
   },
   {
    "titulo": "Visado e información a la autoridad laboral",
    "puntos": [
     "El estudio o estudio básico debe acompañar al proyecto para el visado colegial y para la licencia municipal y demás autorizaciones.",
     "En proyectos públicos, la oficina de supervisión de proyectos hace declaración expresa sobre la inclusión del estudio o estudio básico.",
     "Antes del comienzo de los trabajos se comunica la apertura del centro de trabajo a la autoridad laboral, incluyendo el plan de seguridad y salud. El plan debe estar a disposición permanente de la Inspección de Trabajo y de los técnicos de las administraciones."
    ]
   }
  ]
 },
 {
  "id": "t9",
  "nombre": "Tema 9 · Atribuciones, normativa y tramitación",
  "intro": "Atribuciones profesionales del ingeniero industrial y técnico, ejercicio profesional en España y en la UE, legislación y normativa aplicable a proyectos, normalización y tramitación de proyectos (visado, licencias y resoluciones).",
  "secciones": [
   {
    "titulo": "El ingeniero industrial y técnico",
    "puntos": [
     "Atribuciones Profesionales (reservas de actividad): la orden CIN/311/2009 vincula el acceso a la profesión regulada de Ingeniero Industrial a los que obtengan la graduación de máster (BOE 29/1/2009).",
     "El Grado de Ingeniería en Tecnologías Industriales NO faculta para el acceso a la profesión regulada de Ingeniero Técnico Industrial (BOE 15/1/2009).",
     "Reserva de actividad para los Ingenieros Industriales: Decreto de 18 de septiembre de 1935, Gaceta de Madrid n.º 263, de 20-5-1935. Estas atribuciones no se entienden en la jurisprudencia como exclusivas.",
     "Reserva de actividad para los Ingenieros Técnicos Industriales: Art. 1º del Real Decreto-Ley 37/1977, de 13 de junio, vinculada a la Ley 12/1986."
    ]
   },
   {
    "titulo": "El ejercicio profesional en España y en la UE",
    "puntos": [
     "Puede ejercerse como persona física (ejercicio libre) o jurídica (empresas de ingeniería).",
     "Requisitos: colegiación en el colegio profesional correspondiente (obligatoria en España, salvo funcionarios de AAPP), póliza de responsabilidad civil, impuestos (IVA e IRPF) y visado de los trabajos que lo requieran.",
     "Visión Europea: en España, Portugal, Italia y Grecia el título da acceso a la profesión, pero no en Bélgica, Finlandia, Holanda, Suecia y Reino Unido.",
     "Responsabilidad Civil: quien por acción u omisión causa daños interviniendo culpa o negligencia está obligado a reparar el daño.",
     "Responsabilidad Penal: quien causa daños personales interviniendo culpa o imprudencia puede recibir sanciones económicas y/o privación de libertad; no puede cubrirse con pólizas de seguro.",
     "Colegios Profesionales: entidades de derecho público sin ánimo de lucro para defender los intereses de la profesión y autoregularla. La colegiación es obligatoria en España, salvo funcionarios que actúen para las AAPP.",
     "Visado: reconocimiento por parte del colegio sobre la identidad y habilitación del firmante, cubriendo también la corrección e integridad formal de los documentos."
    ]
   },
   {
    "titulo": "Legislación y normativa en los proyectos",
    "puntos": [
     "Niveles de administración implicados: Europea, Nacional, Autonómica y Local; no hay homogeneidad en las dos últimas.",
     "En la mayoría de casos se aplica vía un esquema de permisos o licencias.",
     "Jerarquía nacional: Ley (orgánica o no), Real Decreto (carácter general), Orden Ministerial (carácter particular), Resolución (carácter ejecutivo). Las CCAA mantienen la misma estructura.",
     "Todas las disposiciones tienen dos partes: Expositiva (justificativa) y Dispositiva (conceptos de obligado cumplimiento).",
     "Deben publicarse en los Diarios Oficiales respectivos (Comunidad Europea, Estado, Comunidad Autónoma).",
     "Normativa técnica: Reglamentos (obligatorios), Instrucciones (guías de seguridad), PPT Generales, Normas (no obligatorias a priori), Recomendaciones y Colecciones oficiales."
    ]
   },
   {
    "titulo": "Normalización",
    "puntos": [
     "La normalización debe responder a necesidades reales y repetitivas.",
     "Una norma sólo es útil cuando se aplica, y se aplica cuando ayuda a resolver un problema.",
     "Si se normaliza un elemento, también deben normalizarse todos los relacionados tecnológicamente.",
     "La normalización debe representar un estado de equilibrio entre exigencias técnicas y realidad del país.",
     "Ha de ser abierta y estable, pero revisada periódicamente según el progreso técnico y económico."
    ]
   },
   {
    "titulo": "La tramitación de los proyectos",
    "puntos": [
     "Se tramitan únicamente cuando se requieren autorizaciones por cambios de uso del entorno, del suelo o afectación a la vida colectiva.",
     "Ante quién se tramitan: órganos de la administración.",
     "Tipos de resolución: favorable automática (si cumple todas las disposiciones) o discrecional (autorización o concesión).",
     "Entes que participan: peticionario, órgano de la Administración competente, unidades de otras Administraciones Públicas, personas afectadas.",
     "Fases: visado del proyecto (si procede), presentación y comprobación de documentación, confrontación, información pública, petición y formulación de informes, resolución.",
     "Visado: obligatorio solo en supuestos del artículo 2 del RD 1000/2010; comprueba al menos la identidad y habilitación profesional del autor y la corrección e integridad formal de la documentación.",
     "Contra resolución desfavorable cabe Recurso Ordinario y, tras agotar la vía administrativa, Recurso Contencioso-Administrativo.",
     "Licencias: Licencia de Obra (municipal), Licencia de actividades e instalaciones (apertura) y Licencia de primera ocupación y funcionamiento."
    ]
   }
  ]
 },
 {
  "id": "t10",
  "nombre": "Tema 10 · Alcance, tiempo y coste",
  "intro": "Planificación mediante la Estructura de Descomposición del Proyecto (EDP), programación con Gantt y PERT/CPM (AON), camino crítico, holguras y relación entre alcance, duración y coste.",
  "secciones": [
   {
    "titulo": "Planificación del proyecto y EDP",
    "puntos": [
     "El éxito de la gestión del proyecto se define por alcanzar sus objetivos en plazo, en coste, al nivel de alcance deseado, usando los recursos con efectividad y eficiencia y con aceptación del cliente.",
     "Alcance del producto: características y funciones que definen un producto o resultado. Alcance del proyecto: trabajo que debe realizarse para entregar ese producto con esas características. El alcance del proyecto es mayor que el del producto (incluye también el trabajo de gestión).",
     "Requisito: condición necesaria sobre el contenido, forma o funcionalidad de un producto o servicio.",
     "Entregable: resultado o elemento que puede medirse, es tangible o comprobable y debe producirse para completar el proyecto o una parte de él.",
     "EDP (Estructura de Descomposición del Proyecto): descomposición del proyecto en elementos de trabajo representados en estructura de árbol. Es básica para planificación, estimación de costes, calendario, línea base, control y seguimiento.",
     "Características: aspecto gráfico, orientada a entregables, creada por el equipo y los stakeholders, ayuda a entender el proyecto, define el número de entregables, muestra la jerarquía completa, facilita la comunicación, es muy importante, reutilizable y NO muestra dependencias temporales.",
     "Regla del 100%: cada elemento representa la agregación de los subordinados; cada subordinado pertenece solo a un elemento superior; entregables únicos y diferentes para evitar duplicidades. Excesivos niveles dificultan el control.",
     "Producto: una herramienta de planificación, NO de programación temporal."
    ]
   },
   {
    "titulo": "Paquetes de trabajo y diccionario de la EDP",
    "puntos": [
     "El nivel de detalle de la planificación depende de la complejidad, el tamaño, la incertidumbre y los requisitos internos: «no planifiques con más detalle del que serás capaz de monitorizar».",
     "Características de un paquete de trabajo: es una subdivisión natural del trabajo total, su alcance es único y no duplicado, lo puede desarrollar una persona u organización con plena responsabilidad, se ejecuta en un período determinado con fechas programadas y se le puede (debe) asignar un presupuesto.",
     "Diccionario de la EDP: documento que describe cada componente con su alcance, entregables, actividades e hitos; puede incluir organización responsable, fechas, recursos, estimación de coste, número de cargo, información del contrato, requisitos de calidad y referencias técnicas.",
     "Criterios para identificar el paquete: ¿se puede estimar esfuerzo y coste?, ¿hay más de un responsable?, ¿hay más de un entregable?, ¿hay vacíos temporales?, ¿se pueden aplicar criterios de aceptación antes de terminar?",
     "En toda EDP debe aparecer un paquete de Dirección de Proyecto al segundo nivel, con gestión de alcance, tiempos y costes, y habitualmente riesgos, calidad, grupos de interés y comunicaciones."
    ]
   },
   {
    "titulo": "Programación: actividades, duraciones y precedencias",
    "puntos": [
     "Una actividad es la ejecución de una tarea que exige recursos (mano de obra, maquinaria, materiales...) durante un tiempo para obtener resultados.",
     "Cada paquete de trabajo debe tener asignados esfuerzo, recursos, duración y costes. La duración suele estar condicionada por los recursos (actividades condicionadas por el esfuerzo).",
     "Estimación de duraciones: por medias, distribución beta (T esperado = (a + 4m + b)/6 con estimaciones optimista a, probable m y pesimista b), paramétricas, experiencia, brainstorming...",
     "Relaciones de precedencia: F-C (el final de una marca el comienzo de otra), C-C (comienzan a la vez), F-F (finalizan a la vez), C-F (como F-C pero invertida). Puede haber desfases o lags (p. ej. FC+3).",
     "El modelo se representa con diagramas de Gantt o redes de precedencias AOA (Activities on Arrows) y AON (Activities on Nodes)."
    ]
   },
   {
    "titulo": "Gantt y PERT/CPM",
    "puntos": [
     "Gantt: lista de actividades y calendario; cada actividad es una barra proporcional a su duración, cuya posición indica inicio y fin. Ventajas: fácil de comprender, base para planificación de recursos, muestra el progreso y permite apreciar la holgura. Inconvenientes: adecuado para proyectos relativamente pequeños (menos de 100 actividades), no muestra bien la incertidumbre de duraciones ni múltiples dependencias ni la lógica en proyectos complejos.",
     "PERT (Program Evaluation and Review Technique) y CPM (Critical Path Method) surgen hacia 1958 (Marina de EE. UU. y DuPont) para planificar y controlar grandes proyectos militares e industriales. Representan actividades como flechas (AOA) o como nodos (AON).",
     "En AON cada nodo suele mostrar: nombre y código de actividad, duración, ES (earlier start), EF (earlier finish), LS (latest start), LF (latest finish).",
     "Reglas de la red AON: todos los nodos salvo el final tienen al menos un sucesor; todos salvo el inicial tienen al menos un predecesor; solo hay un nodo inicial y un nodo final; toda flecha tiene nodo inicial y final; una flecha es solo una relación de precedencia y su longitud no depende de la duración; no se permiten bucles.",
     "Una programación correcta permite conocer la duración total, el camino crítico y subcrítico, la fecha de comienzo de cada actividad y las holguras.",
     "Margen total (MT): tiempo que se puede retrasar la finalización de una actividad sin retrasar la finalización del proyecto = LS − ES = LF − EF. Margen libre (ML): tiempo que se puede retrasar sin retrasar el comienzo de cualquier sucesora ni la finalización del proyecto = mín(ES de sucesoras) − EF.",
     "Las actividades del camino crítico tienen margen total cero. Un retraso en ellas retrasa el proyecto."
    ]
   },
   {
    "titulo": "Planificación, programación y coste",
    "puntos": [
     "La asignación de recursos materiales y humanos a las actividades implica costes; la suma de los costes de todas las actividades conforma el coste del proyecto.",
     "El plazo puede reducirse con mejoras productivas u optimización de recursos (compresión o crashing), pero normalmente reducir la duración exige aumentar el coste (horas extra, recursos más capacitados y caros...). Estas reducciones tienen límites que dependen de cada proyecto y organización.",
     "Alcance, duración y coste están íntimamente relacionados: es la triple restricción del proyecto."
    ]
   }
  ]
 }
];

const PREGUNTAS = [
 {
  "id": "r-6-1",
  "num": "6.1",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La gestión de compras y contratación de un proyecto se lleva a cabo durante:",
  "opciones": [
   "Ingeniería básica",
   "Ingeniería de detalle",
   "Se realiza durante todo el proyecto",
   "Ingeniería de desarrollo"
  ],
  "correctas": [
   3
  ],
  "explicacion": "La gestión de compras y contratación se lleva a cabo en la ingeniería de desarrollo, que es la fase donde se detallan todos los aspectos técnicos y se definen los suministros necesarios."
 },
 {
  "id": "r-6-10",
  "num": "6.10",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La requisición de oferta se denomina en inglés:",
  "opciones": [
   "RFQ",
   "RFP",
   "RFO",
   "OR"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La requisición de oferta se denomina en inglés RFP (request for proposal); la petición de oferta es la RFQ (request for quotation). El T06 lo distingue expresamente."
 },
 {
  "id": "r-6-11",
  "num": "6.11",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Cuando se solicita formalmente el precio detallado del suministro a comprar, se habla de:",
  "opciones": [
   "RFI",
   "RFP",
   "IFB",
   "EPC"
  ],
  "correctas": [
   2
  ],
  "explicacion": "Cuando se solicita formalmente el precio detallado del suministro, se habla de IFB (Invitation for Bid)."
 },
 {
  "id": "r-6-12",
  "num": "6.12",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La documentación técnica de lo que se quiere comprar está en:",
  "opciones": [
   "La documentación 'As-built'",
   "La requisición de oferta",
   "La ingeniería de detalle",
   "La ingeniería básica"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La documentación técnica de lo que se quiere comprar está en la requisición de oferta, que define el objeto técnico de la compra."
 },
 {
  "id": "r-6-13",
  "num": "6.13",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La requisición de oferta es:",
  "opciones": [
   "Otra acepción, más enérgica, para la solicitud de oferta",
   "Una solicitud de oferta de bienes o servicios acompañada de documentación técnica precisa para definir lo que se adquiere",
   "Una parte de la solicitud de oferta, que incluye la documentación técnica de lo que se desea adquirir, cantidades, calidades, etc",
   "La solicitud al departamento de compras para que dé entrada en el registro de ofertas a la respuesta de un proveedor",
   "El documento que se emite cuando se debe reclamar una oferta a un suministrador que aún no la ha entregado"
  ],
  "correctas": [
   2
  ],
  "explicacion": "La requisición de oferta es una parte de la solicitud de oferta que incluye la documentación técnica de lo que se desea adquirir, cantidades, calidades, etc."
 },
 {
  "id": "r-6-14",
  "num": "6.14",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Determine qué no es necesario que incluya una requisición de oferta:",
  "opciones": [
   "Todas las anteriores son necesarias",
   "Piezas de repuestos",
   "Pruebas a las que se va a someter",
   "Precio orientativo del producto"
  ],
  "correctas": [
   3
  ],
  "explicacion": "No es necesario incluir el precio orientativo del producto en una requisición de oferta; esta se centra en las especificaciones técnicas."
 },
 {
  "id": "r-6-15",
  "num": "6.15",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Entre los documentos que configuran la petición de oferta, se encuentran:",
  "opciones": [
   "La requisición y petición de oferta",
   "La selección de proveedores y las condiciones generales de compra",
   "El registro de ofertas",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "Entre los documentos de la petición de oferta se encuentran la requisición, la petición de oferta, la selección de proveedores, las condiciones generales de compra y el registro de ofertas."
 },
 {
  "id": "r-6-16",
  "num": "6.16",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "La petición de oferta (puede tener más de una correcta):",
  "opciones": [
   "Se efectúa inmediatamente antes de la selección de proveedores",
   "Está subordinada a la ingeniería de detalle",
   "No incluye la requisición de oferta",
   "No es objeto de control especial",
   "Debe incluir las condiciones generales de compra"
  ],
  "correctas": [
   1,
   4
  ],
  "explicacion": "La petición de oferta está subordinada a la ingeniería de detalle y debe incluir las condiciones generales de compra. El resto de afirmaciones no describe el procedimiento de la petición de oferta."
 },
 {
  "id": "r-6-17",
  "num": "6.17",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El registro de oferta se conoce en inglés como:",
  "opciones": [
   "VL",
   "OR",
   "OL",
   "TL"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El registro de oferta se conoce en inglés como OR (Order Register)."
 },
 {
  "id": "r-6-18",
  "num": "6.18",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el proceso de selección de proveedores, lo más conveniente y aconsejable, de ser posible, siempre es quedarse con un único proveedor:",
  "opciones": [
   "No, para evitar posibles desabastecimientos",
   "Sí, para evitar falta de homogeneidad",
   "No, para conseguir rappels mayores",
   "Sí, para obtener ventajas económicas"
  ],
  "correctas": [
   0
  ],
  "explicacion": "No es conveniente quedarse con un único proveedor para evitar posibles desabastecimientos y tener capacidad de negociación."
 },
 {
  "id": "r-6-19",
  "num": "6.19",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El análisis y comparación de las ofertas:",
  "opciones": [
   "Se realiza exclusivamente por departamentos técnicos",
   "Lo realiza el departamento de compras",
   "Lo realiza la dirección del proyecto",
   "Se realiza tanto por departamentos de ingeniería como de compras"
  ],
  "correctas": [
   3
  ],
  "explicacion": "El análisis y comparación de ofertas se realiza tanto por departamentos de ingeniería (técnico) como de compras (económico)."
 },
 {
  "id": "r-6-2",
  "num": "6.2",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La gestión de compras de un proyecto tiene varias funciones, denominadas:",
  "opciones": [
   "Compras, activación, calidad y tráfico",
   "Ninguna de las anteriores",
   "Compras, activación, inspección y transporte",
   "Compras, control, inspección y transporte"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Las cuatro funciones básicas de compras son: Compras, Activación, Inspección y Tráfico. No incluye Aprovisionamiento como función básica."
 },
 {
  "id": "r-6-20",
  "num": "6.20",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El rappel tiene que ver con:",
  "opciones": [
   "Ninguna de las otras respuestas es correcta",
   "Las garantías 'de primera llamada' sobre los productos comprados",
   "Los seguros ante incidentes en los procesos de compras",
   "Descuentos que se aplican a operaciones en función del volumen de las mismas"
  ],
  "correctas": [
   3
  ],
  "explicacion": "El rappel son descuentos que se aplican a operaciones en función del volumen de las mismas."
 },
 {
  "id": "r-6-21",
  "num": "6.21",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Las condiciones generales de compra incluyen (respuesta múltiple):",
  "opciones": [
   "Garantías hipotecarias",
   "Seguros de transportes",
   "Pacto de retrocesión",
   "Lista de proveedores",
   "Condiciones de pago"
  ],
  "correctas": [
   1,
   4
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, las respuestas correctas son «Seguros de transportes» y «Condiciones de pago»."
 },
 {
  "id": "r-6-22",
  "num": "6.22",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los principales documentos que conforman la orden de compra son:",
  "opciones": [
   "Las requisiciones de compra y las condiciones generales del pedido",
   "Las requisiciones de compra y las especificaciones técnicas",
   "Las requisiciones de compra, las garantías y las modificaciones",
   "Las requisiciones de compra y los cambios de pedido (técnico o económico)"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Las requisiciones de compra y las condiciones generales del pedido»."
 },
 {
  "id": "r-6-23",
  "num": "6.23",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La orden de compra o pedido:",
  "opciones": [
   "Es siempre una decisión de la empresa de ingeniería",
   "Raramente es modificada en el curso del proyecto",
   "No es objeto de control especial",
   "Es siempre una decisión de la Propiedad",
   "Incluye la requisición de compra"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Incluye la requisición de compra»."
 },
 {
  "id": "r-6-24",
  "num": "6.24",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Indique cuál o cuáles de las siguientes afirmaciones NO son ciertas, relativas a las penalizaciones por retrasos en la entrega de mercancías (seleccione una o más):",
  "opciones": [
   "Se especifican en la requisición de oferta",
   "Vienen determinadas por la ley",
   "No vienen determinadas por la ley, pero las cantidades a aplicar son estándar en cada sector",
   "Han de ser aceptadas por el vendedor"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "Según el T06, la requisición de oferta es el documento técnico de ingeniería (especificación, planos, datos complementarios), así que las penalizaciones no se especifican ahí: se fijan en las condiciones generales de compra y se recogen en el pedido. Por eso no son ciertas a) «Se especifican en la requisición de oferta», b) «Vienen determinadas por la ley» ni c) «...las cantidades a aplicar son estándar en cada sector» (se negocian en cada contrato). Sí es cierta d): el vendedor las acepta al aceptar el pedido."
 },
 {
  "id": "r-6-25",
  "num": "6.25",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Se le ha adjudicado un contrato con un cliente en el que Ud. debe subcontratar varios paquetes de trabajo a varios contratistas. ¿Cuál de las siguientes afirmaciones relativas al alcance contractual de sus subcontratistas es correcta?",
  "opciones": [
   "Ninguna de las otras respuestas es válida",
   "La propiedad debe aprobar todos los subcontratos que Ud. pretenda desarrollar",
   "Puede precisar establecer alcances contractuales diferentes para cada subcontratista",
   "Los subcontratistas deben tener el mismo tipo de contrato que el que Ud. posee con su cliente",
   "El alcance contractual de su contrato con su cliente debe proporcionarse a sus subcontratistas"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Puede precisar establecer alcances contractuales diferentes para cada subcontratista»."
 },
 {
  "id": "r-6-26",
  "num": "6.26",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿En qué tipo de negociación de contrato el contratista está menos interesado en controlar los costes?",
  "opciones": [
   "Coste más incentivo fijo",
   "Coste más porcentaje del coste",
   "Coste más incentivos",
   "Tiempo y materiales",
   "Precio fijo más incentivo fijo firme"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Coste más porcentaje del coste», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-6-27",
  "num": "6.27",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La función de activación en la gestión de compras tiene por objeto:",
  "opciones": [
   "La colocación de órdenes de compra o pedidos",
   "Controlar y presionar para cumplir con las fechas parciales de los plazos de entrega",
   "Control de calidad de materiales y métodos de trabajo",
   "Todas son correctas"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Controlar y presionar para cumplir con las fechas parciales de los plazos de entrega»."
 },
 {
  "id": "r-6-28",
  "num": "6.28",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "La activación de compras incluye, entre otras actividades (respuesta múltiple):",
  "opciones": [
   "Recepción y estudio de especificaciones",
   "Información sobre posibles cambios de diseño",
   "Presencia en pruebas especiales",
   "Persecución de plazos de vendedores",
   "Control interno del circuito de aprobación de pedidos"
  ],
  "correctas": [
   3,
   4
  ],
  "explicacion": "En el T06, la activación incluye la persecución de plazos de vendedores y el control interno del circuito de aprobaciones de pedidos. La recepción de especificaciones, la información sobre cambios de diseño y la presencia en pruebas son actividades de inspección."
 },
 {
  "id": "r-6-29",
  "num": "6.29",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Indique cuál o cuáles de las siguientes actividades NO son típicas de la activación de pedidos (seleccione una o más):",
  "opciones": [
   "Estudio de los medios de transporte más adecuados",
   "Información sobre posible aplicación de penalizaciones",
   "Planificación de pruebas de aceptación final",
   "Información sobre posibles retrasos"
  ],
  "correctas": [
   0,
   2
  ],
  "explicacion": "Las actividades de estudio de medios de transporte corresponden a Tráfico, y la planificación de pruebas de aceptación final a Inspección; por eso no son típicas de la activación de pedidos."
 },
 {
  "id": "r-6-3",
  "num": "6.3",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes NO es una función básica de compras?",
  "opciones": [
   "Compras",
   "Tráfico",
   "Aprovisionamiento",
   "Inspección"
  ],
  "correctas": [
   2
  ],
  "explicacion": "Aprovisionamiento no es una función básica de compras; las cuatro son Compras, Activación, Inspección y Tráfico."
 },
 {
  "id": "r-6-30",
  "num": "6.30",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué actividad no se corresponde con la activación de pedidos?",
  "opciones": [
   "Control interno del circuito de aprobaciones",
   "Envío a los suministradores de planos revisados",
   "Establecimiento del plan de visitas a fabricantes y sus proveedores",
   "Información sobre posibles retrasos",
   "Informar sobre posibles cambios de diseño y/o materiales"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Establecimiento del plan de visitas a fabricantes y sus proveedores», que es justamente la que no se ajusta al temario. Es función de Inspección."
 },
 {
  "id": "r-6-31",
  "num": "6.31",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El personal de inspecciones puede llevar a cabo labores de activación cuando visita al proveedor:",
  "opciones": [
   "Sí, de hecho es habitual",
   "Sí, porque así se tiene más información",
   "No, son funciones separadas",
   "No, de hecho la activación va antes de la inspección"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «No, son funciones separadas»."
 },
 {
  "id": "r-6-32",
  "num": "6.32",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las labores de inspección y de activación de pedidos son:",
  "opciones": [
   "La misma cosa, realizada por la misma persona en los mismos momentos",
   "Actividades típicas de la fase IV, cuando se está probando la instalación",
   "Labores realizadas con proveedores, la activación en la fase III y la inspección en la fase IV",
   "Actividades de la fase III, pero realizadas por personas diferentes con objetivos distintos",
   "Actividades que realiza el cliente para asegurarse de que se le suministrarán los productos en tiempo y forma"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Actividades de la fase III, pero realizadas por personas diferentes con objetivos distintos»."
 },
 {
  "id": "r-6-33",
  "num": "6.33",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "La inspección de materiales y equipos incluye, entre otras actividades (respuesta múltiple):",
  "opciones": [
   "Establecimiento programa de visitas",
   "Envío a suministradores de planos revisados",
   "Estudio e información sobre penalidades aplicables",
   "Preparación documentación necesaria para el transporte",
   "Visitas a fabricantes y sus proveedores"
  ],
  "correctas": [
   0,
   4
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, las respuestas correctas son «Establecimiento programa de visitas» y «Visitas a fabricantes y sus proveedores»."
 },
 {
  "id": "r-6-34",
  "num": "6.34",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los certificados de aceptación de producto son responsabilidad de:",
  "opciones": [
   "Tráfico",
   "Activación",
   "Inspección",
   "Todos los otros juntos"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Inspección»."
 },
 {
  "id": "r-6-35",
  "num": "6.35",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Entre las actividades principales de la función tráfico destacan:",
  "opciones": [
   "Obtención de permisos",
   "Persecución de planes de vendedores",
   "Visitas a fabricantes y sus proveedores",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Obtención de permisos»."
 },
 {
  "id": "r-6-36",
  "num": "6.36",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el caso de un INCOTERM EXW, ¿qué responsabilidad posterior a la entrega en su punto de producción tiene el proveedor del bien?",
  "opciones": [
   "Toda",
   "Ninguna",
   "Parcial, hasta la salida del país",
   "Parcial, hasta el transporte marítimo"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Ninguna»."
 },
 {
  "id": "r-6-37",
  "num": "6.37",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Cuando los materiales y equipos de un proyecto han de recogerse en la fábrica o almacén del vendedor, sin ningún trámite de transporte o exportación, ¿qué Incoterm se aplica?",
  "opciones": [
   "EXW",
   "FOB",
   "CIF",
   "CFR",
   "Ninguno de los anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «EXW»."
 },
 {
  "id": "r-6-38",
  "num": "6.38",
  "tema": "t6",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Las condiciones de entrega C.I.F. incluyen, además del coste (respuesta múltiple):",
  "opciones": [
   "La instalación",
   "La fabricación",
   "Los seguros de transporte",
   "La financiación",
   "Los fletes"
  ],
  "correctas": [
   2,
   4
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, las respuestas correctas son «Los seguros de transporte» y «Los fletes»."
 },
 {
  "id": "r-6-39",
  "num": "6.39",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En las compras entre distintos países con flete marítimo, los pedidos:",
  "opciones": [
   "Se entregan en el puerto de origen",
   "Se entregan en el puerto de destino",
   "Se entregan de acuerdo a los tratados entre países",
   "Se entregan según lo que se defina en los términos de compra"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Se entregan según lo que se defina en los términos de compra»."
 },
 {
  "id": "r-6-4",
  "num": "6.4",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes no es una función básica de la gestión de compras?",
  "opciones": [
   "Contratación",
   "Inspección",
   "Activación",
   "Tráfico"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Contratación no es una función básica de la gestión de compras; las cuatro funciones son Compras, Activación, Inspección y Tráfico."
 },
 {
  "id": "r-6-40",
  "num": "6.40",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Una unidad paquete es:",
  "opciones": [
   "Instalaciones completas, que incluyen sus propios equipos e instalaciones, así como el montaje, etc",
   "Las máquinas o equipos que son suministrados por contratistas externos al proyecto, con la obligación de mantenimiento",
   "No existe ese concepto",
   "Como su nombre indica, se suministra en un formato de paquete",
   "Equipos situados fuera del límite de suministros (LS) del contratista principal"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Instalaciones completas, que incluyen sus propios equipos e instalaciones, así como el montaje, etc»."
 },
 {
  "id": "r-6-41",
  "num": "6.41",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Una unidad paquete es (versión 2):",
  "opciones": [
   "Un equipo perfectamente embalado para su transporte a obra",
   "Un conjunto integrado de equipos de responsabilidad del suministrador",
   "Un conjunto de equipos que la propiedad tiene que ensamblar en uno",
   "El set de materiales necesarios para el montaje de un equipo especial"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Un conjunto integrado de equipos de responsabilidad del suministrador»."
 },
 {
  "id": "r-6-42",
  "num": "6.42",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Una unidad paquete es (versión 3):",
  "opciones": [
   "Un elemento que es responsabilidad de varios suministradores de modo solidario",
   "Un sistema que la propiedad debe integrar en sus sistemas como una caja negra o paquete",
   "Conjunto integrado de equipos e instalaciones que realizan una operación funcional completa, integrada y garantizable",
   "Un elemento o sistema complejo y del que depende el sistema completo",
   "Un sistema que se suministra en un contenedor"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «Conjunto integrado de equipos e instalaciones que realizan una operación funcional completa, integrada y garantizable»."
 },
 {
  "id": "r-6-43",
  "num": "6.43",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién es el responsable de recopilar el catálogo mecánico?",
  "opciones": [
   "El Departamento de Compras",
   "Los departamentos técnicos correspondientes",
   "El Director del Proyecto",
   "Todos los anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «El Departamento de Compras»."
 },
 {
  "id": "r-6-44",
  "num": "6.44",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La compra de repuestos de la maquinaria a utilizar en la explotación se aprueba por:",
  "opciones": [
   "El suministrador",
   "La empresa consultora / departamento técnico",
   "La propiedad",
   "La empresa de ingeniería"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión de compras y aprovisionamientos, la respuesta correcta es «La propiedad»."
 },
 {
  "id": "r-6-5",
  "num": "6.5",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La gestión de compras:",
  "opciones": [
   "Incluye la gestión de la construcción y montaje de los equipos",
   "Se encarga de adquirir y entregar en obra materiales y equipos",
   "Parte de los planos diseñados en la ingeniería de detalle",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La gestión de compras se encarga de adquirir y entregar en obra todos los materiales y equipos necesarios, conforme a las especificaciones de la ingeniería de detalle."
 },
 {
  "id": "r-6-6",
  "num": "6.6",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La gestión de compras sirve fundamentalmente para:",
  "opciones": [
   "Definir el objetivo del proyecto",
   "Calcular los costes indirectos",
   "Adquirir los materiales y equipos del proyecto",
   "Conocer el coste de la inversión",
   "Preparar la lista de proveedores"
  ],
  "correctas": [
   2
  ],
  "explicacion": "La gestión de compras sirve fundamentalmente para adquirir los materiales y equipos del proyecto al mínimo coste compatible con la calidad y el plazo."
 },
 {
  "id": "r-6-7",
  "num": "6.7",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la gestión de compras de un proyecto llevada a cabo por una empresa con un gran departamento de compras, ¿es necesario que participen otras personas externas al departamento?",
  "opciones": [
   "Únicamente si los productos a adquirir son complejos",
   "Siempre ha de intervenir el departamento técnico",
   "Normalmente no, ya que si el departamento es grande contará con técnicos cualificados",
   "Depende de la relación existente entre los departamentos técnico y de compras"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Siempre ha de intervenir el departamento técnico, ya que la gestión de compras está subordinada a la ingeniería de detalle y no se puede adquirir lo que no está perfectamente especificado."
 },
 {
  "id": "r-6-8",
  "num": "6.8",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La gestión de la contratación de obras civiles es común que sea realizada por:",
  "opciones": [
   "La Propiedad del proyecto",
   "Los ingenieros de proyecto",
   "Ninguna de las anteriores",
   "El Departamento Técnico correspondiente"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La gestión de la contratación de obras civiles es común que sea realizada por la Propiedad del proyecto, aunque muchas veces los ingenieros de proyecto la gestionan con apoyo de departamentos técnicos."
 },
 {
  "id": "r-6-9",
  "num": "6.9",
  "tema": "t6",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los elementos significativos a comprar en la fase III del ciclo de vida del proyecto se definen:",
  "opciones": [
   "Lo define el cliente, que es quien paga el sistema que se construye, antes de la compra efectiva",
   "En la fase I",
   "En la fase II",
   "Solo se define antes o en la fase III cuando quien compra es la entidad que desarrolla el proyecto",
   "En la propia fase III"
  ],
  "correctas": [
   2
  ],
  "explicacion": "Los elementos significativos a comprar en la fase III se definen en la fase II, cuando se tienen las especificaciones técnicas detalladas."
 },
 {
  "id": "ia-IA-6-01",
  "num": "IA-6-01",
  "tema": "t6",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "¿Cuáles de las siguientes son funciones básicas del departamento de compras en un proyecto EPC?",
  "opciones": [
   "Compras",
   "Activación",
   "Inspección",
   "Tráfico",
   "Contratación"
  ],
  "correctas": [
   0,
   1,
   2,
   3
  ],
  "explicacion": "Las cuatro funciones básicas son Compras, Activación, Inspección y Tráfico. La contratación es otra actividad del aprovisionamiento, pero no una de las cuatro funciones básicas"
 },
 {
  "id": "ia-IA-6-02",
  "num": "IA-6-02",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "En una compra pactada DDP (delivered duty paid), ¿quién asume los trámites de importación y los derechos de aduana?",
  "opciones": [
   "El comprador",
   "El vendedor",
   "Se reparten al 50 %",
   "El transportista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En DDP el comprador no realiza ningún trámite ni tiene responsabilidad: el vendedor asume los trámites de importación y los derechos"
 },
 {
  "id": "ia-IA-6-03",
  "num": "IA-6-03",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "¿Cuál es el objetivo de la función de inspección de materiales y equipos?",
  "opciones": [
   "Asegurar que todos los equipos y materiales cumplen las especificaciones, planos, códigos e instrucciones solicitadas",
   "Negociar los precios con los proveedores",
   "Organizar el transporte hasta la obra",
   "Aprobar las modificaciones de precio del suministrador"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La inspección es el control de calidad: asegura que equipos y materiales cumplen las especificaciones, planos, códigos e instrucciones. Los cambios técnicos o económicos propuestos por el proveedor deben trasladarse a ingeniería"
 },
 {
  "id": "ia-IA-6-04",
  "num": "IA-6-04",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Un inspector detecta que el proveedor propone sustituir un material por otro más económico. ¿Cómo debe actuar?",
  "opciones": [
   "Aprobarlo si mejora el coste",
   "Rechazarlo siempre sin más trámite",
   "Informar al departamento de ingeniería correspondiente para que lo estudie y, si procede, lo apruebe",
   "Remitirlo directamente a la propiedad"
  ],
  "correctas": [
   2
  ],
  "explicacion": "Los inspectores no están autorizados a aprobar cambios técnicos ni económicos del proveedor: deben transmitirse a los departamentos de ingeniería correspondientes"
 },
 {
  "id": "ia-IA-6-05",
  "num": "IA-6-05",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Las piezas de repuesto de una instalación industrial son aprobadas por:",
  "opciones": [
   "El suministrador",
   "La propiedad",
   "El jefe de obra",
   "El inspector de materiales"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El suministrador las recomienda y el departamento técnico las estudia, pero la aprobación corresponde a la propiedad. El seguimiento lo efectúa el departamento de activación"
 },
 {
  "id": "ia-IA-6-06",
  "num": "IA-6-06",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La petición de ofertas está subordinada a:",
  "opciones": [
   "La ingeniería básica",
   "La ingeniería de detalle",
   "El plan de obra",
   "La inspección de materiales"
  ],
  "correctas": [
   1
  ],
  "explicacion": "No se puede adquirir lo que no está perfectamente especificado: la gestión de compras está subordinada a la ingeniería de detalle"
 },
 {
  "id": "ia-IA-6-07",
  "num": "IA-6-07",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "¿Qué Incoterm deja prácticamente toda la responsabilidad en el comprador desde la fábrica del vendedor?",
  "opciones": [
   "DDP",
   "CIF",
   "EXW",
   "FOB"
  ],
  "correctas": [
   2
  ],
  "explicacion": "EXW (ex-works): la mercancía se recoge en la fábrica o almacén del vendedor, que no realiza ningún trámite de transporte o exportación. DDP es el extremo opuesto"
 },
 {
  "id": "ia-IA-6-08",
  "num": "IA-6-08",
  "tema": "t6",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El catálogo mecánico de una instalación:",
  "opciones": [
   "Lo elabora el departamento de compras y activación, y su elaboración comienza con las adquisiciones",
   "Lo redacta el contratista al finalizar la obra",
   "Lo aprueba el coordinador de seguridad y salud",
   "Solo contiene los planos de montaje provisionales"
  ],
  "correctas": [
   0
  ],
  "explicacion": "El catálogo mecánico es la colección de documentos de equipos y materiales necesarios para la operación y el mantenimiento posteriores; lo elabora compras y activación desde que se inician las adquisiciones"
 },
 {
  "id": "r-7-1",
  "num": "7.1",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La ejecución material del proyecto se inicia con:",
  "opciones": [
   "El estudio de viabilidad",
   "La gestión de compras",
   "Las pruebas",
   "La ingeniería básica",
   "La construcción y el montaje"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La construcción y el montaje»."
 },
 {
  "id": "r-7-10",
  "num": "7.10",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El contrato de montaje mecánico es un contrato de:",
  "opciones": [
   "Mixto",
   "Servicios",
   "De consultoría",
   "De obras",
   "Suministros"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «De obras»."
 },
 {
  "id": "r-7-11",
  "num": "7.11",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quiénes son los principales protagonistas de la obra en un proyecto clásico?",
  "opciones": [
   "La propiedad, el director facultativo y el constructor",
   "La propiedad, el director de proyecto y los contratistas",
   "El cliente, el director de proyecto y el constructor",
   "El cliente, la empresa de ingeniería y los contratistas"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La propiedad, el director facultativo y el constructor»."
 },
 {
  "id": "r-7-12",
  "num": "7.12",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Identifique los principales protagonistas de la obra (seleccione una o más):",
  "opciones": [
   "Todas las anteriores",
   "La propiedad",
   "La constructora",
   "La ingeniería",
   "El colegio de ingenieros",
   "La administración pública competente",
   "La dirección facultativa"
  ],
  "correctas": [
   1,
   2,
   6
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «La propiedad», «La constructora» y «La dirección facultativa»."
 },
 {
  "id": "r-7-14",
  "num": "7.14",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién es el agente que forma parte de la dirección facultativa y asume el control de la construcción y su calidad?",
  "opciones": [
   "Director/a de ejecución de la obra",
   "Constructor/a",
   "Director/a de la obra",
   "Promotor/a"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Director/a de ejecución de la obra»."
 },
 {
  "id": "r-7-15",
  "num": "7.15",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién asume contractualmente el compromiso de ejecutar las obras?",
  "opciones": [
   "El promotor/a",
   "El director/a de la obra",
   "El constructor/a",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El constructor/a»."
 },
 {
  "id": "r-7-16",
  "num": "7.16",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Entre el proyectista y el director de proyecto, quien tiene más responsabilidad legal ante daños en el proyecto es:",
  "opciones": [
   "Ninguno de los dos",
   "Los dos por igual",
   "El director de proyecto",
   "El proyectista"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El proyectista»."
 },
 {
  "id": "r-7-17",
  "num": "7.17",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El mejor proyectista es quien:",
  "opciones": [
   "Tiene experiencia como técnico de producción",
   "Conoce su campo y busca revisión crítica de su trabajo",
   "Conoce su campo y ofrece consejo a otros menos experimentados",
   "Tiene experiencia en la gestión de ese tipo de instalaciones"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Conoce su campo y busca revisión crítica de su trabajo»."
 },
 {
  "id": "r-7-18",
  "num": "7.18",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién tiene la autoridad más alta durante la ejecución de la obra?",
  "opciones": [
   "La dirección facultativa",
   "El jefe o la jefa de obra",
   "La constructora",
   "La propiedad",
   "La empresa de ingeniería"
  ],
  "correctas": [
   3
  ],
  "explicacion": "El T07 atribuye a la Propiedad la máxima autoridad y responsabilidad en la obra: decide el tipo de contratista, paga y supervisa la correcta realización de las obras."
 },
 {
  "id": "r-7-19",
  "num": "7.19",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la fase de construcción y montaje de un proyecto, la mínima estructura de supervisión en cuanto a personal es:",
  "opciones": [
   "El director del proyecto",
   "El colegio profesional",
   "El director facultativo",
   "Ninguna de las otras opciones"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El director facultativo»."
 },
 {
  "id": "r-7-2",
  "num": "7.2",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuándo arranca la ejecución material del proyecto?",
  "opciones": [
   "Cuando se disponga de los planos as built",
   "Cuando arranca la gestión de compras",
   "Tras la firma de aceptación del anteproyecto",
   "Una vez se ha garantizado la viabilidad del proyecto",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Ninguna de las anteriores». Arranca con la construcción y el montaje."
 },
 {
  "id": "r-7-20",
  "num": "7.20",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El responsable por parte de la constructora durante la fase de Construcción y Montaje es:",
  "opciones": [
   "Un Director Técnico por cada contrata",
   "Un Jefe de Obra por cada contrata",
   "No hay responsable en la obra, el jefe es el Director Facultativo",
   "Ninguna de las otras opciones es correcta"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Un Jefe de Obra por cada contrata»."
 },
 {
  "id": "r-7-21",
  "num": "7.21",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién sería la persona que representa a la constructora durante el desarrollo de la obra?",
  "opciones": [
   "El/la director/a de ejecución de la obra",
   "El/la director/a facultativo",
   "El/la jefe/a de obra",
   "El/la proyectista",
   "El/la director/a de obra"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El/la jefe/a de obra»."
 },
 {
  "id": "r-7-22",
  "num": "7.22",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El jefe o la jefa de obra:",
  "opciones": [
   "Está a disposición del director/a de obra",
   "Representa a la empresa constructora en la obra",
   "Debe ser aceptado/a por el promotor/a",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Todas las anteriores»."
 },
 {
  "id": "r-7-23",
  "num": "7.23",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Supongamos que forma parte de la dirección de obra de una instalación industrial, ¿a qué funciones se tendría que enfrentar? (versión PEC 24)",
  "opciones": [
   "A la vigilancia de la gestión de compras cumpliendo el presupuesto",
   "Todas las anteriores",
   "Al aseguramiento de la calidad y al cumplimiento de las condiciones de seguridad y salud",
   "Al cálculo de los materiales para que su uso se adecue a lo especificado",
   "Al diseño de los planos as built"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Al aseguramiento de la calidad y al cumplimiento de las condiciones de seguridad y salud». No diseña los planos as built."
 },
 {
  "id": "r-7-24",
  "num": "7.24",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Entre las funciones de la dirección de obra se encuentran (versión Recopilación):",
  "opciones": [
   "El cálculo de los materiales y el cumplimiento de lo especificado",
   "El aseguramiento de la calidad y el cumplimiento de la seguridad y salud",
   "El cumplimiento con el presupuesto y la adecuada gestión de compras",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Todas las anteriores»."
 },
 {
  "id": "r-7-25",
  "num": "7.25",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Entre las funciones habituales de la Dirección Facultativa de la obra se incluyen (respuesta múltiple):",
  "opciones": [
   "Dirección técnica de la obra",
   "Seguridad",
   "Control de plazos y costes",
   "Contratación de suministradores"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Dirección técnica de la obra», «Seguridad» y «Control de plazos y costes»."
 },
 {
  "id": "r-7-26",
  "num": "7.26",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La dirección de obra se encarga de velar para que la obra se realice correctamente y está integrada por el director facultativo, el director de ejecución de la obra y el coordinador de seguridad y salud:",
  "opciones": [
   "Verdadero",
   "Falso"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Falso». Es la Dirección Facultativa la integrada por el director de obra, el director de ejecución y el coordinador de SSL."
 },
 {
  "id": "r-7-28",
  "num": "7.28",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La relación entre la Dirección de Obra y la Dirección Facultativa de la Obra es:",
  "opciones": [
   "La dirección del proyecto depende del director del proyecto y la dirección facultativa de la propiedad",
   "Son figuras con diferentes responsabilidades, si bien pueden confluir en la misma persona",
   "El director de la obra pertenece a la propiedad y la Dirección Facultativa a la Administración Pública",
   "Son figuras distintas y deben estar ostentadas por personas diferentes",
   "Completa, son la misma figura siempre y tienen la misma responsabilidad"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Son figuras con diferentes responsabilidades, si bien pueden confluir en la misma persona»."
 },
 {
  "id": "r-7-29",
  "num": "7.29",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El Director Técnico de la Obra forma parte de:",
  "opciones": [
   "La Dirección Facultativa en proyectos de construcción",
   "La Dirección Facultativa",
   "El Comité de Control de Cambios",
   "El Comité de dirección del proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La Dirección Facultativa»."
 },
 {
  "id": "r-7-3",
  "num": "7.3",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El desarrollo de la obra, con los criterios del proyecto tradicional, incluye (respuesta múltiple):",
  "opciones": [
   "Anteproyecto",
   "Posible revisión del proyecto",
   "Negociaciones para la construcción",
   "Planificación y control de costes"
  ],
  "correctas": [
   1,
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Posible revisión del proyecto» y «Negociaciones para la construcción»."
 },
 {
  "id": "r-7-30",
  "num": "7.30",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El Director de Obra:",
  "opciones": [
   "Depende del Director Facultativo de la Obra",
   "Es el interlocutor con la Propiedad en la Obra",
   "Tiene capacidad para aprobar cambios técnicos",
   "Todas las anteriores son ciertas"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Es el interlocutor con la Propiedad en la Obra»."
 },
 {
  "id": "r-7-31",
  "num": "7.31",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa es:",
  "opciones": [
   "Colegiada",
   "Delegable",
   "Transferible",
   "Inalterable"
  ],
  "correctas": [
   2
  ],
  "explicacion": "La Dirección Facultativa es personal y transferible, pero no delegable (T07). Por eso la opción que recoge una característica real es «Transferible»."
 },
 {
  "id": "r-7-32",
  "num": "7.32",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa en una obra es:",
  "opciones": [
   "Delegable",
   "Transferible hacia cualesquiera otros agentes",
   "Transferible entre titulados de la misma especialidad",
   "Delegable solo entre titulados con atribuciones legales",
   "Transferible únicamente cuando la Administración lo apruebe"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Transferible entre titulados de la misma especialidad». Nota: en algunos test de esta asignatura se enseña que es personal/indelegable, pero sustituible/transferible ante colegio o administración entre titulados competentes de la misma especialidad."
 },
 {
  "id": "r-7-33",
  "num": "7.33",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Entre las características de la Dirección Facultativa de la obra están:",
  "opciones": [
   "Es personal pero delegable",
   "Es transferible",
   "Puede compartirse",
   "Se desarrolla en la oficina de la ingeniería"
  ],
  "correctas": [
   1,
   2
  ],
  "explicacion": "El T07 señala que la Dirección Facultativa es transferible (aunque no delegable) y puede compartirse, al estar formada por el director de obra, el director de ejecución y el coordinador de seguridad y salud."
 },
 {
  "id": "r-7-34",
  "num": "7.34",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa de la Obra (y por tanto sus responsabilidades) NO puede:",
  "opciones": [
   "Compartirse",
   "Delegarse",
   "Transferirse",
   "Mitigarse en ámbitos civiles"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Delegarse», que es justamente la que no se ajusta al temario. Y tampoco transferirse libremente: en el test suele darse por clave c o b."
 },
 {
  "id": "r-7-35",
  "num": "7.35",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa es personal e intransferible:",
  "opciones": [
   "Verdadero",
   "Falso"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Es falso: la Dirección Facultativa es personal, pero transferible (no delegable), según el T07."
 },
 {
  "id": "r-7-36",
  "num": "7.36",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa tiene responsabilidades:",
  "opciones": [
   "Técnica y Administrativa",
   "Técnica y Civil",
   "Administrativa y Penal",
   "Administrativa y Civil"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Técnica y Civil»."
 },
 {
  "id": "r-7-37",
  "num": "7.37",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Dirección Facultativa de una obra supone asumir responsabilidades (versión 2):",
  "opciones": [
   "Técnicas, civiles y penales",
   "Civiles, sociales y penales",
   "Sociales, penales y técnicas",
   "Ninguna de las anteriores es del todo correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Técnicas, civiles y penales»."
 },
 {
  "id": "r-7-38",
  "num": "7.38",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Señale cuál de las siguientes afirmaciones es falsa:",
  "opciones": [
   "La dirección facultativa es personal e intransferible",
   "La dirección facultativa es exigible en las obras con proyecto",
   "La dirección facultativa ostenta la responsabilidad penal",
   "La dirección facultativa es designada por el promotor",
   "El/la coordinador/a de seguridad y salud forma parte de la dirección facultativa"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La dirección facultativa ostenta la responsabilidad penal», que es justamente la que no se ajusta al temario. La responsabilidad penal es estrictamente personal por delito; en otros apuntes se matiza que en e solo el CSS en fase de ejecución forma parte de la DF."
 },
 {
  "id": "r-7-39",
  "num": "7.39",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opciones": [
   "La dirección facultativa se desarrolla a pie de obra",
   "El gasto de cualquier modificación al proyecto tiene que aprobarlo la propiedad",
   "El Director Facultativo firma las Certificaciones de Obra",
   "No es necesaria la figura del Director Facultativo en una obra"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «No es necesaria la figura del Director Facultativo en una obra», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-7-4",
  "num": "7.4",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indicar en qué fase del proyecto la rectificación de errores y defectos es, por lo general, más costosa:",
  "opciones": [
   "Ingeniería de detalle",
   "Gestión de compras y contratación",
   "Construcción y montaje en campo",
   "Depende del tipo de proyecto"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Construcción y montaje en campo»."
 },
 {
  "id": "r-7-40",
  "num": "7.40",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Durante el desarrollo de la obra, la responsabilidad de realizar las certificaciones es de:",
  "opciones": [
   "Del contratista / Jefe de Obra",
   "De la Dirección Facultativa de la Obra",
   "De la propiedad",
   "Del jefe de proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «De la Dirección Facultativa de la Obra»."
 },
 {
  "id": "r-7-41",
  "num": "7.41",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La responsabilidad de ejecutar el proyecto conforme a la normativa vigente es:",
  "opciones": [
   "De todos simultáneamente",
   "De la propiedad",
   "Del proyectista",
   "De la DF de Obra",
   "Responsabilidad del Contratista principal"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «De todos simultáneamente»."
 },
 {
  "id": "r-7-42",
  "num": "7.42",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La seguridad de la obra es responsabilidad fundamental de:",
  "opciones": [
   "El contratista general",
   "La supervisión en campo",
   "La Propiedad",
   "La constructora de obra civil",
   "El director facultativo de la obra"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El contratista general»."
 },
 {
  "id": "r-7-43",
  "num": "7.43",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los entes de vigilancia y control para un proyecto son:",
  "opciones": [
   "Parte de la estructura del cliente",
   "Parte del equipo de desarrollo en la fase de ejecución",
   "Miembros natos de la dirección del proyecto en la fase de construcción",
   "Parte de la dirección facultativa",
   "Agentes externos"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Agentes externos»."
 },
 {
  "id": "r-7-44",
  "num": "7.44",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los precios contradictorios surgen cuando:",
  "opciones": [
   "Aparece una unidad de obra nueva no existente con anterioridad en el presupuesto",
   "El proveedor sustituye un equipo por otro o un método de trabajo por otro",
   "El contratista no está de acuerdo con la valoración expresada por la dirección facultativa en relación a una certificación",
   "El cliente no acepta un precio de un suministrador y pide a la DF que resuelva las diferencias",
   "En cualquier caso en el que exista una discrepancia entre un suministrador y su cliente"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Aparece una unidad de obra nueva no existente con anterioridad en el presupuesto»."
 },
 {
  "id": "r-7-45",
  "num": "7.45",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los precios contradictorios se deben, generalmente, a:",
  "opciones": [
   "Errores en Ingeniería Básica",
   "Poca calidad de la Ingeniería de Detalle",
   "Cambios vinculados a la DF",
   "Cambios derivados de la legislación"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Poca calidad de la Ingeniería de Detalle»."
 },
 {
  "id": "r-7-46",
  "num": "7.46",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién propone la primera versión de un precio contradictorio?",
  "opciones": [
   "El Colegio Profesional",
   "La propiedad",
   "El Jefe de Obra",
   "El Coordinador de SSL"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El Jefe de Obra»."
 },
 {
  "id": "r-7-47",
  "num": "7.47",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La aprobación de un precio contradictorio es responsabilidad de:",
  "opciones": [
   "El contratista",
   "El coordinador de Seguridad y Salud Laboral",
   "El proyectista",
   "La Dirección Facultativa"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La Dirección Facultativa»."
 },
 {
  "id": "r-7-48",
  "num": "7.48",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Supongamos que está trabajando como empleado/a de una constructora y durante el desarrollo de la obra aparecen tareas no previstas:",
  "opciones": [
   "El cargo de estas tareas será asumido por la propiedad",
   "El cargo de estas tareas será asumido a partes iguales entre la ingeniería y la empresa contratista",
   "El cargo de estas tareas será asumido por la empresa constructora",
   "El cargo de estas tareas será discutido entre la ingeniería y la empresa contratista"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El cargo de estas tareas será discutido entre la ingeniería y la empresa contratista», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-7-49",
  "num": "7.49",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Entre las principales actividades de la supervisión en campo se encuentran (seleccione una o más):",
  "opciones": [
   "El cumplimiento de la seguridad en la obra",
   "La coordinación con representantes de la propiedad",
   "El control del cumplimiento de los plazos",
   "La realización del inventario ambiental",
   "La aprobación de los precios contradictorios",
   "El almacenamiento de los equipos"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «El cumplimiento de la seguridad en la obra», «La coordinación con representantes de la propiedad» y «El control del cumplimiento de los plazos»."
 },
 {
  "id": "r-7-5",
  "num": "7.5",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de los siguientes documentos NO pertenece a la fase de construcción y montaje del proyecto?",
  "opciones": [
   "Planos de obra",
   "Listas de proveedores",
   "Informes de recepción (almacén)",
   "Informes de progreso (civil y montaje)"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Listas de proveedores», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-7-50",
  "num": "7.50",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Las principales funciones y actividades de la supervisión en campo son (respuesta múltiple):",
  "opciones": [
   "Informativas",
   "Técnicas",
   "Comerciales",
   "Organización y coordinación",
   "Motivación del equipo"
  ],
  "correctas": [
   0,
   1,
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Informativas», «Técnicas» y «Organización y coordinación»."
 },
 {
  "id": "r-7-51",
  "num": "7.51",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En los grandes proyectos industriales, la gestión real de dirección y supervisión se suele encomendar a:",
  "opciones": [
   "El director facultativo de obra",
   "El jefe de obra de la empresa constructora",
   "La empresa de ingeniería",
   "El director de la construcción del contratista general",
   "El supervisor de ingeniería civil"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La empresa de ingeniería»."
 },
 {
  "id": "r-7-52",
  "num": "7.52",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los supervisores de construcción y montaje:",
  "opciones": [
   "Dependen de los Ingenieros Residentes",
   "Son Ingenieros Residentes",
   "Dependen del Director de Obra",
   "Dependen del Jefe de Obra"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Dependen de los Ingenieros Residentes»."
 },
 {
  "id": "r-7-53",
  "num": "7.53",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Los supervisores de construcción y montaje (versión 2, respuesta múltiple):",
  "opciones": [
   "Son técnicos especializados en temas generales",
   "Desconocen la ingeniería de detalle",
   "Varían según el tipo de proyecto",
   "Vigilan los trabajos y controlan su calidad",
   "Comunican verbalmente a la Propiedad cualquier anomalía"
  ],
  "correctas": [
   2,
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Varían según el tipo de proyecto» y «Vigilan los trabajos y controlan su calidad»."
 },
 {
  "id": "r-7-54",
  "num": "7.54",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el caso de contratista único, dentro de la etapa de supervisión de la construcción y montaje de un proyecto (señalar la afirmación que NO es correcta):",
  "opciones": [
   "La empresa de ingeniería tiene toda la razón de ser",
   "La empresa de ingeniería vigilará el cumplimiento de las etapas del plan de obra",
   "Esta organización es poco utilizada en grandes proyectos industriales",
   "Esta organización es muy utilizada en proyectos de edificación"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Con contratista único, la coordinación y el control del plan de obra recaen en el contratista general; la empresa de ingeniería reduce su papel, por lo que la afirmación de que 'tiene toda la razón de ser' es la que NO es correcta."
 },
 {
  "id": "r-7-55",
  "num": "7.55",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La terminación mecánica (o aceptación mecánica):",
  "opciones": [
   "Comienza la fase de compras / Finaliza la ingeniería de detalle",
   "El cliente aprueba la ingeniería de detalle / Comienzan montajes eléctricos",
   "Finaliza el periodo de construcción y montaje y comienza la Puesta en Servicio",
   "El proyecto se traspasa a la Propiedad porque se ha finalizado"
  ],
  "correctas": [
   2
  ],
  "explicacion": "La terminación mecánica coincide con el final del período de construcción y montaje y con el inicio de la puesta en servicio."
 },
 {
  "id": "r-7-56",
  "num": "7.56",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La terminación mecánica del proyecto supone (versión 2):",
  "opciones": [
   "El comienzo del período de Garantía",
   "El comienzo de la transferencia de custodia sobre la obra",
   "El comienzo de la etapa de puesta en servicio",
   "Todas las anteriores"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El comienzo de la etapa de puesta en servicio»."
 },
 {
  "id": "r-7-57",
  "num": "7.57",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La puesta en servicio de un proyecto:",
  "opciones": [
   "Es su puesta en operación",
   "Es la fase más costosa de una planta industrial",
   "Incluye la ingeniería, la gestión de compras, construcción y las pruebas",
   "Incluye la puesta en marcha y la puesta en operación",
   "Incluye las pruebas, la puesta en marcha y la puesta en operación"
  ],
  "correctas": [
   4
  ],
  "explicacion": "La puesta en servicio comprende las pruebas, la puesta en marcha y la puesta en operación; no se limita a la puesta en operación."
 },
 {
  "id": "r-7-58",
  "num": "7.58",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes etapas NO pertenece a la Puesta en Servicio?",
  "opciones": [
   "Pruebas",
   "Puesta en Marcha",
   "Preparación de As-Built",
   "Puesta en Operación"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Preparación de As-Built», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-7-59",
  "num": "7.59",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opciones": [
   "El Director de obra suele ser también el Director Facultativo",
   "La empresa de ingeniería suele ser la alternativa más frecuente para la realización del proyecto",
   "La puesta en marcha y la puesta en operación son equivalentes",
   "Los protagonistas de la obra son la propiedad, el Director Facultativo y el constructor"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La puesta en marcha y la puesta en operación son equivalentes», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-7-6",
  "num": "7.6",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El estudio de las condiciones locales antes del comienzo de las obras incluye (respuesta múltiple):",
  "opciones": [
   "Organización de contratista general",
   "Análisis de la mano de obra disponible",
   "Condiciones de transporte de los equipos",
   "Facilidad de alojamiento",
   "Permisos de transporte del Ministerio de Obras Públicas"
  ],
  "correctas": [
   1,
   2,
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Análisis de la mano de obra disponible», «Condiciones de transporte de los equipos» y «Facilidad de alojamiento»."
 },
 {
  "id": "r-7-60",
  "num": "7.60",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Suponga que desea invertir en un proyecto de una instalación industrial; tras estudiar el presupuesto descubre que la etapa más costosa será la de puesta en servicio. ¿Decidirá invertir?",
  "opciones": [
   "Sí, porque es síntoma de que se tomarán el tiempo necesario para que todo funcione a la perfección",
   "Sí, porque de acuerdo a su experiencia es la etapa más costosa por el coste de las licencias",
   "No, porque la puesta en servicio nunca debe superar el 3 % del presupuesto total del proyecto",
   "No, porque según su experiencia, la etapa más costosa en este tipo de instalaciones siempre es la de construcción, con lo cual ese presupuesto no le genera confianza",
   "Sí, porque la etapa de puesta en servicio es la más costosa en todos los proyectos de plantas industriales"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «No, porque según su experiencia, la etapa más costosa en este tipo de instalaciones siempre es la de construcción, con lo cual ese presupuesto no le genera confianza»."
 },
 {
  "id": "r-7-61",
  "num": "7.61",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Durante la Puesta en Servicio:",
  "opciones": [
   "Los costes de las reparaciones son a cargo de la propiedad",
   "Los costes de material de proceso son a cargo de la propiedad",
   "Los costes de personal son a cargo de la propiedad",
   "Todos los costes son a cargo de la propiedad"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Los costes de material de proceso son a cargo de la propiedad»."
 },
 {
  "id": "r-7-62",
  "num": "7.62",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las pruebas de rendimiento durante la fase de Puesta en Servicio ocurren:",
  "opciones": [
   "Al final de la etapa de pruebas",
   "Al final de la etapa de Puesta en marcha",
   "Al final de la etapa de Puesta en operación",
   "En cualquier momento de la fase"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Al final de la etapa de Puesta en operación»."
 },
 {
  "id": "r-7-63",
  "num": "7.63",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La responsabilidad sobre la organización de la Puesta en Servicio recae sobre:",
  "opciones": [
   "El Director de la Obra",
   "El Director Facultativo",
   "El Jefe de Obra",
   "El Jefe de Operación"
  ],
  "correctas": [
   3
  ],
  "explicacion": "El Jefe de Operación es quien planifica, presupuesta y organiza la puesta en servicio: recursos, manuales, personal, pruebas y puesta en marcha (T07)."
 },
 {
  "id": "r-7-64",
  "num": "7.64",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los operadores de la instalación durante la fase de Pruebas de rendimiento dependen:",
  "opciones": [
   "Del Jefe de Operación",
   "Del Director Facultativo de la Obra",
   "Del Director de Obra",
   "Ninguna respuesta es correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Del Jefe de Operación»."
 },
 {
  "id": "r-7-65",
  "num": "7.65",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El personal de mantenimiento de la instalación durante la fase de Puesta en Servicio depende:",
  "opciones": [
   "Del Jefe de Operación",
   "Del Director Facultativo de la Obra",
   "Del Director de Obra",
   "Ninguna respuesta es correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "El personal de mantenimiento depende del Jefe de Operación, que gestiona el manual y el personal de mantenimiento dentro de la puesta en servicio (T07)."
 },
 {
  "id": "r-7-66",
  "num": "7.66",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La diferencia entre recepción provisional y recepción definitiva es:",
  "opciones": [
   "La provisional se genera cuando se acaba la construcción y la definitiva después de las pruebas",
   "La provisional se entrega cuando pasa a la propiedad para su uso y la definitiva tras el seguro decenal (10 años)",
   "La provisional transfiere propiedad al contratista y la definitiva la devuelve a la propiedad",
   "La provisional cuando se ha terminado la puesta en servicio y la definitiva tras el periodo de garantía (usualmente un año)",
   "Son dos nombres distintos para el mismo concepto temporal"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «La provisional cuando se ha terminado la puesta en servicio y la definitiva tras el periodo de garantía (usualmente un año)». Usualmente un año."
 },
 {
  "id": "r-7-67",
  "num": "7.67",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Al efectuar la recepción definitiva suelen terminar las garantías de (respuesta múltiple):",
  "opciones": [
   "El suministrador de proceso",
   "El contratista civil",
   "Los suministradores de equipo",
   "La empresa de ingeniería"
  ],
  "correctas": [
   1,
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «El contratista civil» y «Los suministradores de equipo»."
 },
 {
  "id": "r-7-68",
  "num": "7.68",
  "tema": "t7",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "¿En qué alternativa o alternativas para la ejecución del proyecto es la empresa de ingeniería quien gestiona la compra de equipos? (seleccione una o más)",
  "opciones": [
   "Alternativa proyectista-contratista general",
   "Alternativa EPC",
   "Alternativa proyectista-consultor",
   "Todas las respuestas son correctas",
   "Alternativa EPCM"
  ],
  "correctas": [
   1,
   4
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, las respuestas correctas son «Alternativa EPC» y «Alternativa EPCM»."
 },
 {
  "id": "r-7-69",
  "num": "7.69",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La principal diferencia entre un contrato tipo EPC y otro tipo EPCM es que la modalidad EPCM, además de la construcción, se encargará de la supervisión de la construcción:",
  "opciones": [
   "Verdadero",
   "Falso"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Falso». En EPCM no ejecuta la construcción, solo la gestiona/supervisa."
 },
 {
  "id": "r-7-7",
  "num": "7.7",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La responsabilidad del contrato de montajes es _______ que la del de construcción:",
  "opciones": [
   "Mayor",
   "Menor",
   "Igual",
   "Depende"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Menor». O depende del grado de intervención."
 },
 {
  "id": "r-7-70",
  "num": "7.70",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un mecanismo de EPCm en un proyecto significa que la Empresa de Ingeniería:",
  "opciones": [
   "Asesora en la Ingeniería",
   "Asesora en la Supervisión de la Construcción",
   "Asesora en el Montaje en campo de los equipos",
   "Asesora en la compra de Equipos y en la Contratación de Contratistas"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Asesora en la compra de Equipos y en la Contratación de Contratistas»."
 },
 {
  "id": "r-7-71",
  "num": "7.71",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Si somos proyectistas pero también hacemos la Ingeniería de detalle, las compras y la puesta en servicio, somos para el cliente un:",
  "opciones": [
   "EPC",
   "EPCm",
   "Contratista",
   "Solution provider"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «EPC»."
 },
 {
  "id": "r-7-72",
  "num": "7.72",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la fase de Construcción, Montaje y Puesta en Servicio, el Director de Obra de un proyecto en EPC:",
  "opciones": [
   "Depende del Cliente",
   "Depende del Director del Proyecto del EPCista",
   "No depende de nadie pues tiene sus responsabilidades civiles y penales definidas",
   "Depende del Cliente y del Director Técnico del EPCista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Depende del Director del Proyecto del EPCista»."
 },
 {
  "id": "r-7-73",
  "num": "7.73",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un contrato EPC y uno \"Llave en mano\" (Lump Sum Turn Key):",
  "opciones": [
   "Son lo mismo",
   "El Llave en mano es un EPC particular",
   "El EPC es un Llave en mano particular",
   "Se distinguen en quién es responsable de los plazos"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El Llave en mano es un EPC particular»."
 },
 {
  "id": "r-7-74",
  "num": "7.74",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los proyectos llave en mano:",
  "opciones": [
   "Son más rápidos, pero es difícil encontrar financiación externa",
   "Son más rápidos, pero resultan difíciles las modificaciones",
   "Son más seguros y con menor coste para la propiedad",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Son más rápidos, pero resultan difíciles las modificaciones»."
 },
 {
  "id": "r-7-75",
  "num": "7.75",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En un contrato llave en mano están incluidas todas las prestaciones menos:",
  "opciones": [
   "La construcción, pues solo se encarga de la supervisión",
   "La puesta en servicio, por depender siempre de la propiedad",
   "La gestión de compras, pues dependerá de la legislación del país",
   "La viabilidad, dado que es un estudio previo",
   "La instalación de equipos de alta tensión, según el Reglamento de Alta Tensión"
  ],
  "correctas": [
   3
  ],
  "explicacion": "El estudio de viabilidad es un trabajo previo a la ejecución y no forma parte de las prestaciones incluidas en un contrato llave en mano."
 },
 {
  "id": "r-7-8",
  "num": "7.8",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La responsabilidad de un montador ante errores o accidentes durante el montaje es:",
  "opciones": [
   "Transfiere toda la responsabilidad a quien le ha contratado",
   "Ninguna, el montador es meramente un recurso sin responsabilidad",
   "Su responsabilidad depende del grado de participación en la elaboración, especificación, concepción y plan de montaje",
   "Completa, es su responsabilidad y debe hacer frente a ella",
   "Depende de lo acordado con la propiedad"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «Su responsabilidad depende del grado de participación en la elaboración, especificación, concepción y plan de montaje»."
 },
 {
  "id": "r-7-9",
  "num": "7.9",
  "tema": "t7",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En montaje mecánico, el coste de montaje de equipos suele estar muy relacionado con:",
  "opciones": [
   "El peso del equipo a montar",
   "El valor del equipo",
   "La altura a la que se debe montar el equipo",
   "El volumen del equipo",
   "La potencia del equipo"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la construcción, montaje y puesta en servicio, la respuesta correcta es «El peso del equipo a montar»."
 },
 {
  "id": "ia-IA-7-01",
  "num": "IA-7-01",
  "tema": "t7",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "La dirección facultativa de una obra está integrada por (seleccione una o más):",
  "opciones": [
   "El director/a de obra",
   "El director/a de la ejecución de la obra",
   "El coordinador/a de seguridad y salud",
   "El jefe/a de obra"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "La dirección facultativa la forman el director de obra, el director de ejecución y el coordinador de seguridad y salud. El jefe de obra representa a la constructora"
 },
 {
  "id": "ia-IA-7-02",
  "num": "IA-7-02",
  "tema": "t7",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "La aceptación mecánica (terminación mecánica) de la instalación supone (seleccione una o más):",
  "opciones": [
   "El final del período de construcción y montaje",
   "El punto de partida de la puesta en servicio",
   "El inicio de los plazos de garantía de los equipos",
   "En contratos llave en mano, la transferencia de propiedad"
  ],
  "correctas": [
   0,
   1,
   2,
   3
  ],
  "explicacion": "La aceptación mecánica equivale a la recepción provisional: termina construcción y montaje, fija fechas para plazos y penalizaciones, inicia garantías y, en llave en mano, suele transferir la propiedad. La instalación queda lista para iniciar las pruebas"
 },
 {
  "id": "ia-IA-7-03",
  "num": "IA-7-03",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Un precio contradictorio, surgido por unidades de obra no previstas, debe ser aprobado por:",
  "opciones": [
   "El jefe de obra",
   "La dirección facultativa",
   "La propiedad",
   "El coordinador de seguridad y salud"
  ],
  "correctas": [
   2
  ],
  "explicacion": "El cargo se discute entre la ingeniería y el contratista, pero la aprobación final corresponde a la propiedad"
 },
 {
  "id": "ia-IA-7-04",
  "num": "IA-7-04",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "En la modalidad EPC, el proyectista (empresa de ingeniería) es el agente responsable principalmente de:",
  "opciones": [
   "Los precios",
   "Los plazos",
   "La financiación",
   "Las licencias municipales"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En EPC el proyectista es responsable de los plazos y los contratistas de los precios. El proyectista gestiona las compras y la propiedad compra los equipos"
 },
 {
  "id": "ia-IA-7-05",
  "num": "IA-7-05",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Durante la puesta en marcha, la totalidad de la planta se hace funcionar:",
  "opciones": [
   "A plena carga con materias primas reales",
   "En circuitos cerrados, tan largos como sea posible, con agua y aire o nitrógeno",
   "Únicamente con vapor de agua",
   "En vacío y sin fluidos"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La puesta en marcha se realiza en circuitos cerrados, tan largos como sea posible, con agua y aire o nitrógeno; la puesta en operación es la que emplea materias primas reales, primero por secciones"
 },
 {
  "id": "ia-IA-7-06",
  "num": "IA-7-06",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Respecto a la alternativa «llave en mano» (contratista general):",
  "opciones": [
   "La propiedad asume más riesgos",
   "Es la alternativa más barata",
   "Supone un solo contrato y un solo responsable de precio, plazo y calidad, pero es la más cara y arriesgada para la propiedad",
   "Solo incluye la construcción, no la ingeniería"
  ],
  "correctas": [
   2
  ],
  "explicacion": "El contratista general asume un solo contrato con responsabilidad de precio, plazo y calidad e incluye licencias, ingeniería, suministro, transporte, obra civil, montajes y asistencia técnica; es la alternativa más cara y arriesgada para la propiedad"
 },
 {
  "id": "ia-IA-7-07",
  "num": "IA-7-07",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La dirección facultativa de la obra asume responsabilidades:",
  "opciones": [
   "Técnica",
   "Civil",
   "Penal",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "Técnica (la obra se ejecuta conforme al proyecto), civil (buen estado durante la construcción) y penal (prevención de accidentes)"
 },
 {
  "id": "ia-IA-7-08",
  "num": "IA-7-08",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "¿Quién representa a la empresa constructora en la obra y debe ser aceptado por el promotor?",
  "opciones": [
   "El director de ejecución",
   "El jefe de obra",
   "El coordinador de seguridad y salud",
   "El proyectista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El jefe de obra representa a la constructora, debe ser aceptado por el promotor y está a disposición de la dirección de obra"
 },
 {
  "id": "ia-IA-7-09",
  "num": "IA-7-09",
  "tema": "t7",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Si la obra se ejecuta con varios contratistas en lugar de con uno solo:",
  "opciones": [
   "La labor de la ingeniería se reduce a la dirección facultativa",
   "La empresa de ingeniería adquiere más protagonismo, encargándose de la dirección y coordinación de toda la construcción y montaje",
   "Desaparece la dirección facultativa",
   "No cambia nada respecto del caso de contratista único"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Con contratista único, la ingeniería se reduce fundamentalmente a la dirección facultativa; con varios contratistas la organización es más compleja y la ingeniería asume la dirección y coordinación de toda la construcción y montaje"
 },
 {
  "id": "r-8-1",
  "num": "8.1",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál es la Ley de Prevención de Riesgos Laborales?",
  "opciones": [
   "54/2003",
   "39/1997",
   "31/1995",
   "38/1999"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «31/1995»."
 },
 {
  "id": "r-8-10",
  "num": "8.10",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Todas las obras necesitan proyecto?",
  "opciones": [
   "Sí",
   "Depende del número de plantas levantadas o del nivel de tensión de la instalación",
   "No",
   "Depende del número de trabajadores implicados"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «No»."
 },
 {
  "id": "r-8-11",
  "num": "8.11",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opciones": [
   "Se entenderá por prevención el conjunto de actividades o medidas adoptadas o previstas en todas las fases de la actividad de la empresa con el fin de evitar o disminuir los riesgos derivados del trabajo",
   "Las enfermedades del trabajo son mucho menos conocidas que los accidentes del trabajo",
   "Los costes de los accidentes de trabajo se calculan con facilidad",
   "La Higiene Industrial y la Ergonomía son técnicas de Prevención"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Los costes de los accidentes de trabajo se calculan con facilidad», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-12",
  "num": "8.12",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opciones": [
   "Un trabajador debe utilizar correctamente los equipos de protección individual (EPI)",
   "El empresario debe disponer de documentos actualizados sobre evaluación de riesgos",
   "El empresario debe planificar e integrar la prevención en todas las actividades de la empresa",
   "La protección individual siempre es mejor que la protección colectiva"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «La protección individual siempre es mejor que la protección colectiva», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-13",
  "num": "8.13",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes afirmaciones es FALSA?",
  "opciones": [
   "El Comité de Seguridad y Salud es un órgano paritario y colegiado de participación, destinado a la consulta regular y periódica de las actuaciones de la empresa en materia de prevención de riesgos laborales",
   "Combatir un riesgo laboral en el foco donde se produce suele ser más efectivo que combatirlo en el receptor",
   "El coordinador de Seguridad y Salud debe aprobar el Plan de Seguridad y Salud y sus modificaciones",
   "El coordinador de Seguridad y Salud es designado por los Delegados de Prevención"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El coordinador de Seguridad y Salud es designado por los Delegados de Prevención», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-14",
  "num": "8.14",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién tiene la obligación de designar un coordinador en materia de seguridad y salud en una obra?",
  "opciones": [
   "El o la proyectista",
   "Las empresas contratistas o subcontratistas",
   "El promotor o la promotora",
   "El director o la directora facultativa"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El promotor o la promotora»."
 },
 {
  "id": "r-8-15",
  "num": "8.15",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuándo tiene la obligación el promotor de designar un coordinador de seguridad y salud en la fase de elaboración de un proyecto de obra?",
  "opciones": [
   "Cuando intervienen varios proyectistas",
   "En el sector de la construcción",
   "Siempre",
   "Depende del sector industrial donde se clasifica el proyecto",
   "Cuando intervienen varios contratistas"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Cuando intervienen varios proyectistas»."
 },
 {
  "id": "r-8-16",
  "num": "8.16",
  "tema": "t8",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "¿Cuándo es necesario designar un coordinador en la ejecución de la obra? (seleccione una o más)",
  "opciones": [
   "Cuando el presupuesto sea superior a 450 mil €",
   "Cuando intervengan más de una empresa",
   "Cuando intervengan una empresa y trabajadores autónomos",
   "Siempre en el caso de galerías, túneles y excavaciones",
   "Cuando la duración sea superior a 60 días, empleándose en algún momento más de 40 trabajadores"
  ],
  "correctas": [
   1,
   2
  ],
  "explicacion": "En seguridad y salud laboral, las respuestas correctas son «Cuando intervengan más de una empresa» y «Cuando intervengan una empresa y trabajadores autónomos»."
 },
 {
  "id": "r-8-17",
  "num": "8.17",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuántos coordinadores de Seguridad y Salud Laboral puede haber en un proyecto de construcción (si no hay transferencias)?",
  "opciones": [
   "Uno",
   "Dos",
   "Tres",
   "Ninguno"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Dos», que es justamente la que no se ajusta al temario. Fase de proyecto y fase de ejecución."
 },
 {
  "id": "r-8-18",
  "num": "8.18",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En relación a los coordinadores en materia de seguridad y salud: ¿Qué afirmación es falsa?",
  "opciones": [
   "Durante la elaboración del Proyecto de Obra el coordinador podría ser el proyectista",
   "El coordinador durante la Ejecución de la Obra podría ser el coordinador del Proyecto de Obra",
   "El promotor tiene obligación de designar un coordinador en aquellos casos en que se requiera",
   "El promotor podría delegar la designación de la coordinación en determinadas circunstancias"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El promotor podría delegar la designación de la coordinación en determinadas circunstancias», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-19",
  "num": "8.19",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué afirmación es falsa?",
  "opciones": [
   "El promotor tiene la obligación de designar un coordinador cuando en la obra intervengan varios trabajadores autónomos",
   "La designación de coordinadores no exime al promotor de sus responsabilidades",
   "La designación de coordinadores no puede delegarse por el promotor",
   "El coordinador de seguridad y salud en la elaboración y ejecución de la obra no puede ser la misma persona"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El coordinador de seguridad y salud en la elaboración y ejecución de la obra no puede ser la misma persona», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-2",
  "num": "8.2",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El RDL / Ley de 1995 de Prevención de Riesgos Laborales proviene de:",
  "opciones": [
   "Una iniciativa parlamentaria",
   "De la presión de la sociedad",
   "De la transposición de una Directiva comunitaria",
   "De la actualización de una ley anterior"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «De la transposición de una Directiva comunitaria»."
 },
 {
  "id": "r-8-20",
  "num": "8.20",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indique qué afirmación es correcta acerca del coordinador de seguridad y salud durante la elaboración del proyecto y el coordinador durante la ejecución de la obra:",
  "opciones": [
   "Deben ser la misma persona salvo casos justificados",
   "Deben ser técnicos colegiados y formados en prevención de riesgos laborales",
   "Es obligatorio que existan ambos profesionales en todos los proyectos",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Ninguna de las anteriores»."
 },
 {
  "id": "r-8-21",
  "num": "8.21",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El coordinador de SSL (en fase de ejecución) forma parte de:",
  "opciones": [
   "Del promotor",
   "La DFO (Dirección Facultativa de la Obra)",
   "Nada, solo es el Coordinador de SSL",
   "Del contratista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «La DFO (Dirección Facultativa de la Obra)». Dirección Facultativa de la Obra."
 },
 {
  "id": "r-8-22",
  "num": "8.22",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione la opción correcta vinculada con la afirmación: el coordinador de seguridad y salud durante la ejecución de la obra:",
  "opciones": [
   "No puede implicarse en decisiones técnicas del proyecto, pues eso es responsabilidad del director de obra",
   "Tiene entre sus cometidos estimar el tiempo de ejecución de los trabajos o fases de la obra",
   "Tiene entre sus cometidos redactar el Plan de Seguridad y Salud",
   "Todas las anteriores son ciertas"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Entre los cometidos del coordinador de seguridad y salud durante la ejecución está estimar el tiempo de ejecución de los trabajos o fases de la obra. El plan de seguridad lo redacta el contratista, no el coordinador."
 },
 {
  "id": "r-8-23",
  "num": "8.23",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de estas funciones NO es típica del coordinador de seguridad y salud durante la obra?",
  "opciones": [
   "Coordinar el control de métodos de trabajo",
   "Coordinar el acceso de personas a la obra",
   "Coordinar la adquisición de equipos de protección individual de los obreros",
   "Todas las anteriores son ciertas"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Coordinar la adquisición de equipos de protección individual de los obreros», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-24",
  "num": "8.24",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Según el RD 1627/1997, el Estudio de Seguridad y Salud:",
  "opciones": [
   "El contratista está obligado a realizarlo para analizar, estudiar y desarrollar las previsiones del Plan de Seguridad y Salud en el Trabajo",
   "Debe contener Memoria, Pliego de condiciones, Planos, Mediciones y Presupuesto",
   "Debe ser de acceso total a cualquier participante en obra: Dirección Facultativa, representantes de los trabajadores, instituciones, etc",
   "Ninguna de las anteriores",
   "Se debe mantener de forma continua en todos los centros de trabajo, recogiendo cualquier incidencia relativa a la seguridad y salud"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Debe contener Memoria, Pliego de condiciones, Planos, Mediciones y Presupuesto»."
 },
 {
  "id": "r-8-25",
  "num": "8.25",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione el documento que NO está contenido en los que conforman el Estudio de Seguridad y Salud:",
  "opciones": [
   "Memoria",
   "Presupuesto",
   "Estudio con Entidad Propia",
   "Mediciones"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Estudio con Entidad Propia», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-26",
  "num": "8.26",
  "tema": "t8",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El Estudio de Seguridad y Salud:",
  "opciones": [
   "Debe ser breve e incluir qué condiciones debe cumplir el PSS para aprobarse",
   "Contiene las medidas de prevención y protección necesarias en la obra",
   "Forma parte del proyecto",
   "Todas las anteriores"
  ],
  "correctas": [
   1,
   2
  ],
  "explicacion": "En seguridad y salud laboral, las respuestas correctas son «Contiene las medidas de prevención y protección necesarias en la obra» y «Forma parte del proyecto». En opción única, c o b; quien debe ser breve es el Estudio Básico."
 },
 {
  "id": "r-8-27",
  "num": "8.27",
  "tema": "t8",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El presupuesto de Seguridad y Salud (seleccione una o más):",
  "opciones": [
   "Debe ir incorporado al presupuesto general como un capítulo más",
   "Está incluido en el presupuesto de ejecución material",
   "Se considera en los costes indirectos de las unidades de obra del proyecto",
   "Debe cuantificar los gastos previstos para la aplicación y ejecución del Estudio de Seguridad y Salud",
   "Está incluido en el presupuesto de ejecución por contrata"
  ],
  "correctas": [
   0,
   1,
   3
  ],
  "explicacion": "En seguridad y salud laboral, las respuestas correctas son «Debe ir incorporado al presupuesto general como un capítulo más», «Está incluido en el presupuesto de ejecución material» y «Debe cuantificar los gastos previstos para la aplicación y ejecución del Estudio de Seguridad y Salud». Nunca c; al formar parte del PEM, se repercute también en el PEC."
 },
 {
  "id": "r-8-28",
  "num": "8.28",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un proyecto de reforma de una fachada presupuestado en 45.000 €, con duración de 9 días para dos operarios, requiere:",
  "opciones": [
   "Estudio de SSL",
   "Ningún estudio de SSL",
   "Dependiendo de la CCAA, Estudio o Estudio Básico de SSL",
   "Estudio Básico de SSL"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Estudio Básico de SSL»."
 },
 {
  "id": "r-8-29",
  "num": "8.29",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un proyecto de reforma de una galería subterránea presupuestado en 45.000 €, con duración de 9 días para dos operarios, requiere:",
  "opciones": [
   "Estudio de SSL",
   "Ningún estudio de SSL",
   "Dependiendo de la CCAA, Estudio o Estudio Básico de SSL",
   "Estudio Básico de SSL"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Estudio de SSL». Túneles, galerías, conducciones subterráneas y presas siempre exigen Estudio completo."
 },
 {
  "id": "r-8-3",
  "num": "8.3",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El Plan de Prevención de Riesgos Laborales:",
  "opciones": [
   "Integra la actividad preventiva de la empresa",
   "Incluye la estructura organizativa de la empresa",
   "Debe ser conocido por todos los trabajadores de la empresa",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Todas las anteriores»."
 },
 {
  "id": "r-8-30",
  "num": "8.30",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién aprueba el Estudio Básico de SSL?",
  "opciones": [
   "La Inspección de Trabajo",
   "El promotor",
   "El Coordinador de SSL",
   "El Proyectista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El promotor»."
 },
 {
  "id": "r-8-31",
  "num": "8.31",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El Estudio de SSL es de obligado cumplimiento para los contratistas:",
  "opciones": [
   "Sí",
   "Ninguna respuesta es satisfactoria",
   "No, pueden proponer mejoras",
   "Solo en determinadas partes"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «No, pueden proponer mejoras». Siempre que no reduzcan el nivel de protección ni el presupuesto."
 },
 {
  "id": "r-8-32",
  "num": "8.32",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El contratista elabora:",
  "opciones": [
   "El estudio básico de SSL",
   "El estudio de SSL",
   "El plan de SSL",
   "Nada, solo implementa lo que indique el Coordinador de SSL"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El plan de SSL»."
 },
 {
  "id": "r-8-33",
  "num": "8.33",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En una obra con tres contratistas:",
  "opciones": [
   "El plan de seguridad y salud es el mismo para los tres",
   "El plan de seguridad y salud depende de las características de la obra y puede no ser necesario",
   "El plan de seguridad de cada uno de ellos es consecuencia de los distintos estudios de seguridad y salud",
   "Hace falta la elaboración del plan de seguridad y salud para cada uno de ellos",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Hace falta la elaboración del plan de seguridad y salud para cada uno de ellos»."
 },
 {
  "id": "r-8-34",
  "num": "8.34",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué documento es indispensable para poder iniciar los trabajos de construcción?",
  "opciones": [
   "El Plan de Seguridad y Salud en el Trabajo",
   "El Estudio de Seguridad y Salud",
   "El Estudio Básico de Seguridad y Salud",
   "El Plan de Prevención de Riesgos Laborales"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El Plan de Seguridad y Salud en el Trabajo»."
 },
 {
  "id": "r-8-35",
  "num": "8.35",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El plan de SSL lo aprueba:",
  "opciones": [
   "La administración",
   "El coordinador de SSL",
   "El proyectista",
   "El contratista"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El coordinador de SSL». En obras públicas, la Administración previo informe del CSS."
 },
 {
  "id": "r-8-36",
  "num": "8.36",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El plan de SSL una vez aprobado no se puede modificar:",
  "opciones": [
   "No, no se puede",
   "Sí, si la modificación la acepta el coordinador de SSL",
   "Únicamente si el promotor está de acuerdo",
   "Solo cuando la inspección de trabajo lo aprueba"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Sí, si la modificación la acepta el coordinador de SSL», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-37",
  "num": "8.37",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Quién lleva a cabo las medidas de prevención necesarias de un proyecto?",
  "opciones": [
   "La empresa de ingeniería",
   "El promotor",
   "El coordinador durante la fase de ejecución",
   "El cliente",
   "El contratista o los contratistas"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El contratista o los contratistas»."
 },
 {
  "id": "r-8-38",
  "num": "8.38",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las órdenes del coordinador de SSL se inscriben en:",
  "opciones": [
   "Libro de órdenes",
   "Cuaderno de carga",
   "Libro de incidencias",
   "En ningún sitio, no se registran"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Libro de incidencias»."
 },
 {
  "id": "r-8-39",
  "num": "8.39",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El libro de incidencias lo custodia:",
  "opciones": [
   "El Director Técnico de la Obra",
   "El coordinador de SSL",
   "El representante de los trabajadores",
   "El Jefe de Obra"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El coordinador de SSL»."
 },
 {
  "id": "r-8-4",
  "num": "8.4",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los instrumentos esenciales para la gestión y aplicación del PPRL son:",
  "opciones": [
   "Los órganos de representación",
   "La evaluación de riesgos y la planificación de la actividad preventiva",
   "Los recursos humanos, técnicos y económicos",
   "Todas las anteriores"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «La evaluación de riesgos y la planificación de la actividad preventiva»."
 },
 {
  "id": "r-8-40",
  "num": "8.40",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el caso de una obra con promotor privado, el libro de incidencias lo suministra:",
  "opciones": [
   "El Contratista",
   "El Promotor",
   "El coordinador de SSL",
   "El colegio profesional al que pertenezca quien ha aprobado el plan de SSL"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El colegio profesional al que pertenezca quien ha aprobado el plan de SSL»."
 },
 {
  "id": "r-8-41",
  "num": "8.41",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué afirmación NO es correcta sobre el libro de incidencias?",
  "opciones": [
   "En él se anotan los resultados del control y seguimiento del plan de seguridad y salud",
   "Está siempre en propiedad del coordinador en la elaboración del proyecto",
   "La dirección facultativa puede hacer anotaciones en él",
   "En cada centro de trabajo debe haber uno con hojas por duplicado",
   "Los representantes de los trabajadores pueden hacer anotaciones en él"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Está siempre en propiedad del coordinador en la elaboración del proyecto», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-8-42",
  "num": "8.42",
  "tema": "t8",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Según la normativa, ¿quién está autorizado para paralizar los trabajos de una obra? (seleccione una o más)",
  "opciones": [
   "Los representantes legales de los trabajadores",
   "Los contratistas y subcontratistas",
   "Los coordinadores de seguridad y salud",
   "Los delegados de prevención",
   "Los inspectores de trabajo"
  ],
  "correctas": [
   0,
   2,
   3,
   4
  ],
  "explicacion": "En seguridad y salud laboral, las respuestas correctas son «Los representantes legales de los trabajadores», «Los coordinadores de seguridad y salud», «Los delegados de prevención» y «Los inspectores de trabajo»."
 },
 {
  "id": "r-8-5",
  "num": "8.5",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué tres grupos de requisitos se encarga de cumplir la Gestión de Seguridad y Salud del Proyecto?",
  "opciones": [
   "Técnicos, legales y económicos",
   "De organización, legales y de seguridad del cliente",
   "Legales, de seguridad y técnicos",
   "De organización, de control y legales"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Técnicos, legales y económicos»."
 },
 {
  "id": "r-8-6",
  "num": "8.6",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Según un informe de 1989 (Lorent), las principales causas de accidentes mortales en obras temporales o móviles se producen:",
  "opciones": [
   "Después de iniciar la obra",
   "Antes de iniciar la obra",
   "Ninguna de las anteriores",
   "En la fase de explotación",
   "En la fase de ejecución"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Antes de iniciar la obra»."
 },
 {
  "id": "r-8-7",
  "num": "8.7",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Según el informe LORENT:",
  "opciones": [
   "El 63 % de los accidentes se deben a decisiones tomadas antes de obra",
   "El 35 % de las causas de accidentes tienen su origen en la fase de proyecto",
   "El 37 % de los accidentes se deben a la escasa formación de los trabajadores",
   "Todas las anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «El 63 % de los accidentes se deben a decisiones tomadas antes de obra». Y b también es dato real del informe."
 },
 {
  "id": "r-8-8",
  "num": "8.8",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La lista de actividades que requieren la consideración de SSL es:",
  "opciones": [
   "Exhaustiva",
   "No exhaustiva",
   "Vinculante",
   "Orientativa"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «No exhaustiva»."
 },
 {
  "id": "r-8-9",
  "num": "8.9",
  "tema": "t8",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La legislación contempla trabajos especiales que requieren actividad preventiva:",
  "opciones": [
   "No se contemplan",
   "Sí se contemplan",
   "Solo en determinadas obras",
   "Solo para determinados gremios"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En seguridad y salud laboral, la respuesta correcta es «Sí se contemplan»."
 },
 {
  "id": "ia-IA-8-01",
  "num": "IA-8-01",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "¿A partir de qué presupuesto de ejecución por contrata (PEC) es obligatorio el Estudio de Seguridad y Salud?",
  "opciones": [
   "150.000 €",
   "300.000 €",
   "450.759,08 €",
   "1. .000 €"
  ],
  "correctas": [
   2
  ],
  "explicacion": "El umbral legal es de 75 millones de pesetas, es decir, 450.759,08 euros de PEC"
 },
 {
  "id": "ia-IA-8-02",
  "num": "IA-8-02",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Una obra de reforma de una galería subterránea con presupuesto de 100.000 € y 9 días de duración requiere:",
  "opciones": [
   "Estudio Básico de Seguridad y Salud",
   "Estudio de Seguridad y Salud",
   "Ningún documento",
   "Depende exclusivamente de la CCAA"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Túneles, galerías, conducciones subterráneas y presas exigen siempre Estudio de Seguridad y Salud, con independencia del presupuesto y la duración"
 },
 {
  "id": "ia-IA-8-03",
  "num": "IA-8-03",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El Plan de Seguridad y Salud en el trabajo lo elabora:",
  "opciones": [
   "El promotor",
   "Cada contratista",
   "El coordinador de seguridad y salud",
   "La dirección facultativa"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Cada contratista elabora su plan a partir del estudio o estudio básico, adaptándolo a su sistema de ejecución, y lo entrega a subcontratistas y autónomos"
 },
 {
  "id": "ia-IA-8-04",
  "num": "IA-8-04",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "En una obra privada sin coordinador de seguridad y salud en ejecución, ¿quién aprueba el Plan de Seguridad y Salud?",
  "opciones": [
   "El promotor",
   "La dirección facultativa",
   "El contratista",
   "La Inspección de Trabajo"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Si no hay coordinador por no ser necesario, la aprobación la asume la dirección facultativa. En obras públicas la aprueban los órganos rectores de la administración adjudicataria, previo informe del coordinador"
 },
 {
  "id": "ia-IA-8-05",
  "num": "IA-8-05",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El libro de incidencias lo facilita:",
  "opciones": [
   "La Inspección de Trabajo",
   "El colegio profesional al que pertenece el técnico que aprobó el plan (o la oficina de supervisión, en obras públicas)",
   "El contratista adjudicatario",
   "La dirección facultativa"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Lo facilita el colegio profesional del técnico que aprobó el plan de seguridad y salud o, en obras públicas, la oficina de supervisión de proyectos u órgano equivalente. Hay un único ejemplar por obra"
 },
 {
  "id": "ia-IA-8-06",
  "num": "IA-8-06",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Tras una anotación en el libro de incidencias, ¿en qué plazo se remite copia a la Inspección de Trabajo?",
  "opciones": [
   "24 horas",
   "7 días",
   "15 días",
   "1 mes"
  ],
  "correctas": [
   0
  ],
  "explicacion": "El coordinador en ejecución o, en su caso, la dirección facultativa, remite una copia a la Inspección de Trabajo y Seguridad Social en el plazo de 24 horas"
 },
 {
  "id": "ia-IA-8-07",
  "num": "IA-8-07",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La designación de los coordinadores de seguridad y salud por el promotor:",
  "opciones": [
   "Puede delegarse en el contratista",
   "Puede transmitirse por contrato a la ingeniería",
   "No puede delegarse ni transmitirse, ni siquiera por contrato",
   "La asume siempre la dirección facultativa"
  ],
  "correctas": [
   2
  ],
  "explicacion": "Es una obligación indelegable e intransmisible del promotor, aunque la designación de coordinadores no le exime de sus responsabilidades"
 },
 {
  "id": "ia-IA-8-08",
  "num": "IA-8-08",
  "tema": "t8",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "Ante un riesgo grave e inminente, ¿quiénes pueden paralizar los trabajos? (seleccione una o más)",
  "opciones": [
   "Los delegados de prevención o representantes legales de los trabajadores",
   "El inspector de trabajo",
   "El coordinador de seguridad y salud o la dirección facultativa",
   "El jefe del departamento de compras"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "Los representantes legales/delegados de prevención (art. 21 LPRL), los inspectores de trabajo (art. 44 LPRL) y el coordinador o la dirección facultativa ante riesgo grave e inminente (art. 14 RD 1627/97)"
 },
 {
  "id": "ia-IA-8-09",
  "num": "IA-8-09",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "¿Qué documento es requisito indispensable para poder iniciar los trabajos de construcción?",
  "opciones": [
   "El Estudio de Seguridad y Salud",
   "El Plan de Seguridad y Salud",
   "El catálogo mecánico",
   "El libro de subcontratación"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El plan de seguridad y salud, aprobado antes del inicio de la obra, es requisito indispensable para comenzar los trabajos"
 },
 {
  "id": "ia-IA-8-10",
  "num": "IA-8-10",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "En materia de protección, la afirmación correcta es:",
  "opciones": [
   "La protección individual siempre es preferible a la colectiva",
   "La protección colectiva prevalece sobre la individual",
   "Ambas son equivalentes",
   "Solo se admite la protección individual"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Los principios de la acción preventiva dan prioridad a la protección colectiva; los equipos de protección individual son el último recurso"
 },
 {
  "id": "ia-IA-8-11",
  "num": "IA-8-11",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La Ley de Prevención de Riesgos Laborales es la:",
  "opciones": [
   "Ley 31/1995",
   "Ley 39/1997",
   "Ley 54/2003",
   "Ley 38/1999"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Ley 31/1995, de 8 de noviembre, de prevención de riesgos laborales (LPRL)"
 },
 {
  "id": "ia-IA-8-12",
  "num": "IA-8-12",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El Estudio Básico de Seguridad y Salud:",
  "opciones": [
   "Tiene presupuesto propio como el estudio",
   "Es un documento exclusivamente descriptivo, sin presupuesto",
   "Lo elabora el contratista",
   "Solo se exige en obras públicas"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El estudio básico es un documento descriptivo sin presupuesto; debe ser suficientemente detallado para permitir elaborar el plan de seguridad"
 },
 {
  "id": "ia-IA-8-13",
  "num": "IA-8-13",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El Anexo II del RD 1627/1997 recoge:",
  "opciones": [
   "Las actividades incluidas en el ámbito de aplicación",
   "Los trabajos con riesgos especiales",
   "Los documentos que forman el estudio",
   "Los derechos de los trabajadores"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El Anexo I recoge actividades (lista no exhaustiva) y el Anexo II los trabajos con riesgos especiales (caída en altura, agentes químicos graves, radiaciones ionizantes, sumersión, túneles, explosivos, elementos pesados )"
 },
 {
  "id": "ia-IA-8-14",
  "num": "IA-8-14",
  "tema": "t8",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "El Estudio de Seguridad y Salud forma parte del proyecto y acompaña al mismo para (seleccione una o más):",
  "opciones": [
   "El visado del colegio profesional",
   "La licencia municipal",
   "Otras autorizaciones administrativas",
   "El registro de ofertas"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "El estudio (o estudio básico) se incorpora al proyecto para su visado colegial y para la licencia municipal y demás autorizaciones o trámites administrativos; no tiene relación con el registro de ofertas de compras"
 },
 {
  "id": "ia-IA-8-15",
  "num": "IA-8-15",
  "tema": "t8",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "Los derechos de los trabajadores en prevención incluyen (seleccione una o más):",
  "opciones": [
   "Información sobre riesgos y medidas preventivas",
   "Consulta y participación",
   "Formación",
   "Elaborar el estudio de seguridad y salud"
  ],
  "correctas": [
   0,
   1,
   2
  ],
  "explicacion": "Información (previa al inicio de los trabajos, clara y continua), consulta y participación y formación. El estudio de seguridad lo elabora el técnico competente designado por el promotor, no los trabajadores"
 },
 {
  "id": "ia-IA-8-16",
  "num": "IA-8-16",
  "tema": "t8",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El coordinador de seguridad y salud durante la ejecución debe aprobar:",
  "opciones": [
   "El estudio básico",
   "El plan de seguridad y sus modificaciones",
   "El presupuesto del proyecto",
   "La ingeniería de detalle"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El coordinador en ejecución aprueba el plan elaborado por el contratista y sus modificaciones, dejando constancia documental (acta de aprobación)"
 },
 {
  "id": "r-9-1",
  "num": "9.1",
  "tema": "t9",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El nombre de ingeniero, etimológicamente, quiere decir:",
  "opciones": [
   "Persona que posee la capacidad de aplicar su inventiva y conocimientos a múltiples campos",
   "Persona que dispone de la capacidad de discurrir o inventar",
   "Ninguna de las otras respuestas es completamente satisfactoria",
   "Persona con capacidad de realizar aportaciones jocosas",
   "Persona que posee capacidad de discurrir e inventar"
  ],
  "correctas": [
   1,
   4
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, las respuestas correctas son «Persona que dispone de la capacidad de discurrir o inventar» y «Persona que posee capacidad de discurrir e inventar»."
 },
 {
  "id": "r-9-10",
  "num": "9.10",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La profesión de ingeniero/a, ¿está regulada?",
  "opciones": [
   "Sí",
   "Sí, pero depende de cada país",
   "No",
   "No, pero está en tramitación de regularse"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Sí, pero depende de cada país»."
 },
 {
  "id": "r-9-11",
  "num": "9.11",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El ejercicio libre como profesión supone dedicarse fundamentalmente a:",
  "opciones": [
   "Llevar a cabo libremente aquellos trabajos que uno desee",
   "A actividades de asesoramiento y gestión de adquisiciones; diseño o proyecto, dirección de proyectos y obras",
   "A actividades de diseño o proyecto, de dirección de proyectos y obras, actividades de asesoramiento y de gestión de adquisiciones para terceros",
   "Significa disponibilidad total de agenda y selección de clientes"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «A actividades de diseño o proyecto, de dirección de proyectos y obras, actividades de asesoramiento y de gestión de adquisiciones para terceros»."
 },
 {
  "id": "r-9-12",
  "num": "9.12",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los requisitos para poder realizar actividades en el ejercicio libre de la profesión son:",
  "opciones": [
   "Todas las demás excepto la de los aspectos fiscales",
   "Todas las demás excepto la de la colegiación, si se presenta fotocopia compulsada del título",
   "Requisitos legales, como disponer de seguro de responsabilidad civil",
   "Poseer nacionalidad española y un título oficial de Ingeniería Industrial expedido en España",
   "Requisitos fiscales, para poder ser sujeto pasivo de impuestos y tasas",
   "Estar colegiado en un colegio profesional de Ingeniería Industrial",
   "Todas las demás excepto la de la nacionalidad"
  ],
  "correctas": [
   6
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Todas las demás excepto la de la nacionalidad»."
 },
 {
  "id": "r-9-13",
  "num": "9.13",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El código deontológico supone:",
  "opciones": [
   "La guía moral de la actividad a desarrollar",
   "La enumeración de actividades permitidas como Ingeniero Industrial",
   "Es un ideario sobre el tipo de trabajos que se debería aceptar y cuáles no",
   "Aspectos que el Ingeniero Industrial debería tener en cuenta en su actividad diaria"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «La guía moral de la actividad a desarrollar»."
 },
 {
  "id": "r-9-14",
  "num": "9.14",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los aspectos que debe considerar el/la ingeniero/a en el desarrollo de su carrera profesional:",
  "opciones": [
   "Dependerán de sus funciones y de las características de la empresa",
   "Quedarán determinadas por el promotor",
   "Se reflejarán en el código deontológico del ingeniero",
   "Serán evaluados por la dirección del proyecto"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Se reflejarán en el código deontológico del ingeniero»."
 },
 {
  "id": "r-9-15",
  "num": "9.15",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Dentro de la responsabilidad fiscal de los Ingenieros Técnicos Industriales figuran:",
  "opciones": [
   "Pagar el IVA y el IRPF",
   "Suscribir un seguro de responsabilidad civil",
   "Visar proyectos en el colegio oficial",
   "Todas las anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Pagar el IVA y el IRPF»."
 },
 {
  "id": "r-9-17",
  "num": "9.17",
  "tema": "t9",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "La responsabilidad civil ocurre cuando por acción u omisión se ocasiona un daño a bienes o activos cuando interviene (seleccione una o más):",
  "opciones": [
   "Conducta dolosa",
   "Órdenes a cumplir",
   "Mala fe",
   "Negligencia no voluntaria",
   "Culpa"
  ],
  "correctas": [
   0,
   2,
   3,
   4
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, las respuestas correctas son «Conducta dolosa», «Mala fe», «Negligencia no voluntaria» y «Culpa»."
 },
 {
  "id": "r-9-18",
  "num": "9.18",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Para que un ingeniero industrial, en el ejercicio de sus funciones, incurra en responsabilidad civil, se debe poder acreditar:",
  "opciones": [
   "Que ha tenido un comportamiento inapropiado",
   "Habiéndose producido un daño, existe una relación de causalidad entre su acción u omisión y el daño producido",
   "Una demanda por parte de algún interesado contra él",
   "Que ha aplicado unos honorarios profesionales impropios",
   "Que ha cometido un error u omisión"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Habiéndose producido un daño, existe una relación de causalidad entre su acción u omisión y el daño producido»."
 },
 {
  "id": "r-9-19",
  "num": "9.19",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las pólizas de seguros permiten al ingeniero cubrir posibles responsabilidades de naturaleza:",
  "opciones": [
   "Cultural",
   "Fiscal",
   "Todas menos las penales",
   "Administrativa",
   "Todas menos las penales y culturales",
   "Todas menos las fiscales",
   "Penal",
   "Civil"
  ],
  "correctas": [
   7
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Civil»."
 },
 {
  "id": "r-9-2",
  "num": "9.2",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los orígenes de los estudios de Ingeniería Industrial en España se remontan a:",
  "opciones": [
   "A comienzos del XIX, al cambiar la tracción animal por la mecánica; se materializa con la ley de 1857 de instrucción pública",
   "Principios del siglo XX, con el desarrollo industrial",
   "En el siglo XVIII, con los grandes descubrimientos de la transformación de energías",
   "La invasión musulmana del siglo VII"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «A comienzos del XIX, al cambiar la tracción animal por la mecánica; se materializa con la ley de 1857 de instrucción pública»."
 },
 {
  "id": "r-9-20",
  "num": "9.20",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los colegios oficiales:",
  "opciones": [
   "Pueden regular y defender la actividad profesional en el territorio español",
   "Se dedican exclusivamente a visar los proyectos que reciben",
   "Establecen baremos sobre los honorarios profesionales de los Ingenieros",
   "Examinan técnicamente la información presentada en los proyectos"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Pueden regular y defender la actividad profesional en el territorio español»."
 },
 {
  "id": "r-9-21",
  "num": "9.21",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El objetivo de visar los proyectos es comprobar, al menos:",
  "opciones": [
   "Los cálculos de estructuras susceptibles de causar daños personales",
   "Que no existe ningún proyecto previo de las mismas características",
   "La habilitación del firmante y la corrección formal documental",
   "Todas las anteriores"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «La habilitación del firmante y la corrección formal documental»."
 },
 {
  "id": "r-9-22",
  "num": "9.22",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Cada proyecto, independientemente de quienes hayan trabajado en él:",
  "opciones": [
   "Tiene un único responsable, que es el proyectista firmante del proyecto",
   "Puede ser firmado por los técnicos que así lo deseen",
   "Según los ámbitos de responsabilidad de los subproyectos, los técnicos responsables con capacidad legal pueden y deben responsabilizarse de su trabajo firmando el elemento del mismo que le competa",
   "En realidad no hay responsabilidad legal alguna"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Según los ámbitos de responsabilidad de los subproyectos, los técnicos responsables con capacidad legal pueden y deben responsabilizarse de su trabajo firmando el elemento del mismo que le competa»."
 },
 {
  "id": "r-9-23",
  "num": "9.23",
  "tema": "t9",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "El equipo redactor del proyecto (seleccione una o más):",
  "opciones": [
   "Ninguna de las otras respuestas es correcta",
   "Apoya en las respuestas a las alegaciones que sea necesario hacer",
   "Está obligado a cumplir la legislación y normativa que afecta al proyecto en cuestión",
   "Debe poseer la titulación y competencia legal para la redacción del proyecto en cuestión",
   "Es responsable de que una concesión haya sido denegada y deberá modificar el proyecto"
  ],
  "correctas": [
   1,
   2,
   3
  ],
  "explicacion": "El equipo redactor apoya en las alegaciones, está obligado a cumplir la normativa aplicable y debe tener la titulación y competencia legal para redactar el proyecto; no es responsable de que una concesión se deniegue."
 },
 {
  "id": "r-9-24",
  "num": "9.24",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Como proyectista tengo que respetar a \"rajatabla\" lo que establece:",
  "opciones": [
   "Una guía publicada por un ministerio",
   "Una norma profesional",
   "Un reglamento",
   "Un código de buenas prácticas"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Un reglamento»."
 },
 {
  "id": "r-9-25",
  "num": "9.25",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el caso de tener la duda de si aplica en una situación dada un Decreto o un Real Decreto Legislativo:",
  "opciones": [
   "Si la obra está en la CCAA del Decreto, y este está en vigor, el Decreto",
   "Siempre aplica el RDL",
   "Siempre aplica el Decreto",
   "Siempre aplican los dos"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Si la obra está en la CCAA del Decreto, y este está en vigor, el Decreto»."
 },
 {
  "id": "r-9-26",
  "num": "9.26",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Escoja lo apropiado:",
  "opciones": [
   "Una resolución la dicta un Ministro",
   "Una resolución la dicta un Director General de un Ministerio",
   "Una Orden Ministerial la firma un ministro y la valida el presidente del Gobierno",
   "Una Ley la dicta el gobierno y la promulga el parlamento"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Una resolución la dicta un Director General de un Ministerio»."
 },
 {
  "id": "r-9-27",
  "num": "9.27",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la actualidad en España la parte de obligado cumplimiento de un RDL es:",
  "opciones": [
   "La expositiva",
   "La dispositiva",
   "Todas las partes del RDL",
   "La resolutiva"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «La dispositiva»."
 },
 {
  "id": "r-9-3",
  "num": "9.3",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las atribuciones profesionales para la profesión de Ingeniero Industrial están reguladas por:",
  "opciones": [
   "Ninguna de las otras respuestas es correcta",
   "La orden CIN/351/2009",
   "Real Decreto-Ley 37/1977",
   "La orden CIN/311/2009",
   "Decreto 148/1969"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Ninguna de las otras respuestas es correcta». Están reguladas por el Decreto de 18 de septiembre de 1935."
 },
 {
  "id": "r-9-30",
  "num": "9.30",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un reglamento es:",
  "opciones": [
   "Un instrumento técnico con carácter de obligado cumplimiento",
   "Un instrumento técnico de carácter recopilatorio",
   "Un instrumento legal de carácter voluntario",
   "Un instrumento legal de menor rango que la Instrucción"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Un instrumento técnico con carácter de obligado cumplimiento»."
 },
 {
  "id": "r-9-31",
  "num": "9.31",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Instrucción Técnica es:",
  "opciones": [
   "De rango superior al del reglamento",
   "Desarrolla la Orden Ministerial",
   "Desarrolla el reglamento y puede ser obligatoria o no",
   "Ninguna de las otras respuestas es completamente correcta"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Desarrolla el reglamento y puede ser obligatoria o no»."
 },
 {
  "id": "r-9-33",
  "num": "9.33",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las Normas Técnicas:",
  "opciones": [
   "Son de obligado cumplimiento",
   "No son obligatorias",
   "No son obligatorias, pero si el proyectista las adopta, se convierten en obligatorias para el proyecto",
   "Solo son obligatorias si la propiedad lo exige"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «No son obligatorias, pero si el proyectista las adopta, se convierten en obligatorias para el proyecto»."
 },
 {
  "id": "r-9-34",
  "num": "9.34",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indique cuál de estas características de las NORMAS NO es cierta (seleccione una o más):",
  "opciones": [
   "Son aprobadas por un organismo Internacional, Nacional o Regional reconocido",
   "Están basadas en los resultados de la experiencia y el desarrollo tecnológico",
   "Contienen especificaciones técnicas de aplicación obligatoria",
   "Están disponibles al público"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Contienen especificaciones técnicas de aplicación obligatoria», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-9-35",
  "num": "9.35",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Principios generales de un sistema de normas (señale la respuesta FALSA):",
  "opciones": [
   "Necesidades reales y repetitivas",
   "Equilibrio técnica-realidad",
   "Sistema estable",
   "Sistema completo",
   "Tarea colectiva"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Sistema estable», que es justamente la que no se ajusta al temario. Debe ser evolutivo."
 },
 {
  "id": "r-9-36",
  "num": "9.36",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las Colecciones Oficiales:",
  "opciones": [
   "Las elaboran órganos de la administración y son obligatorias",
   "Las elaboran los ministerios y son obligatorias",
   "Las elaboran órganos de la administración y no son obligatorias",
   "Las elaboran los ministerios y no son obligatorias"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Las elaboran órganos de la administración y no son obligatorias»."
 },
 {
  "id": "r-9-37",
  "num": "9.37",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione el elemento que NO pertenece a la arquitectura de Normalización:",
  "opciones": [
   "Proyecto de Norma",
   "Norma",
   "Requisitos",
   "Especificación Técnica"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Requisitos», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-9-38",
  "num": "9.38",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Normalización:",
  "opciones": [
   "Limita de facto las opciones disponibles",
   "Define, tipifica y simplifica las soluciones factibles",
   "Se puede utilizar contra un competidor",
   "Se convierte en una barrera comercial eficaz"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Define, tipifica y simplifica las soluciones factibles»."
 },
 {
  "id": "r-9-39",
  "num": "9.39",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La simplificación:",
  "opciones": [
   "Consiste en reducir a un mínimo compatible con la aptitud de empleo, las operaciones, movimientos, variedades de productos y materiales inútiles",
   "Consiste en adoptar soluciones tipo, eliminando las variedades o los modelos superfluos y seleccionando aquellos que posean las mejores características",
   "Ninguna de las otras respuestas es correcta",
   "Consiste en precisar, prescribir o especificar las características de los materiales, productos, procesos y servicios"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La simplificación consiste en reducir al mínimo compatible con la aptitud de empleo las operaciones, movimientos y variedades de productos y materiales inútiles. Adoptar soluciones tipo es normalización, no simplificación."
 },
 {
  "id": "r-9-4",
  "num": "9.4",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las atribuciones profesionales para el Ingeniero Industrial fueron:",
  "opciones": [
   "Definidas por el Estado casi cien años después de haber definido el sistema formativo; hasta entonces únicamente tenía numerosas disposiciones dispersas",
   "No aplican para el Ingeniero Industrial y únicamente lo hacen para el arquitecto y el abogado",
   "Ninguna de las anteriores es completamente satisfactoria",
   "Definidas por el Estado antes de definir el sistema formativo",
   "Instauradas por el Estado a la vez que establecía el mecanismo formativo"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Las atribuciones del Ingeniero Industrial se definieron por el Estado casi cien años después de establecerse el sistema formativo; hasta entonces solo existían disposiciones dispersas."
 },
 {
  "id": "r-9-40",
  "num": "9.40",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La certificación:",
  "opciones": [
   "Es equivalente a la Normalización",
   "Se produce para justificar que algo o alguien se comporta conforme a lo descrito en una norma",
   "Aplica a cosas pero no a personas",
   "Es un documento emitido por la administración"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Se produce para justificar que algo o alguien se comporta conforme a lo descrito en una norma»."
 },
 {
  "id": "r-9-41",
  "num": "9.41",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La principal diferencia entre las normas ISO y las CEN es:",
  "opciones": [
   "Que la Seguridad no se desarrolla en ISO y sí en CEN",
   "Que las CEN obligan a ser adoptadas por la normalización nacional y las ISO no",
   "Que las ISO son más independientes a la hora de definir temas a normalizar",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Que las CEN obligan a ser adoptadas por la normalización nacional y las ISO no»."
 },
 {
  "id": "r-9-42",
  "num": "9.42",
  "tema": "t9",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Señalar cuáles de estas normas son americanas (respuesta múltiple):",
  "opciones": [
   "NEMA",
   "SIS",
   "BS",
   "UNI 51",
   "NFPA"
  ],
  "correctas": [
   0,
   4
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, las respuestas correctas son «NEMA» y «NFPA»."
 },
 {
  "id": "r-9-43",
  "num": "9.43",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué entes participan en el proceso de tramitación de proyectos?",
  "opciones": [
   "El peticionario, el órgano competente, unidades de otras AAPP y afectados",
   "El peticionario y el colegio oficial",
   "El peticionario y el órgano de la administración competente",
   "El peticionario, el colegio oficial y el órgano administrativo municipal"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «El peticionario, el órgano competente, unidades de otras AAPP y afectados»."
 },
 {
  "id": "r-9-44",
  "num": "9.44",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Para determinar el tipo de tramitación de un proyecto es importante:",
  "opciones": [
   "El tipo de promotor",
   "El presupuesto",
   "La documentación",
   "Ninguna otra respuesta es correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «El tipo de promotor»."
 },
 {
  "id": "r-9-45",
  "num": "9.45",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Cuando el peticionario de una tramitación para un proyecto tiene derecho a ejecutarlo, la resolución adoptará, de aprobarse, la forma de:",
  "opciones": [
   "Autorización",
   "Concesión",
   "Licencia",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Autorización»."
 },
 {
  "id": "r-9-46",
  "num": "9.46",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Antes de la aprobación de la tramitación de un proyecto se debe:",
  "opciones": [
   "Validar el proyecto",
   "Confrontar el proyecto",
   "Verificar el proyecto",
   "Auditar el proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Confrontar el proyecto»."
 },
 {
  "id": "r-9-47",
  "num": "9.47",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La confrontación del proyecto:",
  "opciones": [
   "Es la comprobación en el terreno de lo expuesto en los planos del proyecto",
   "Ninguna de las otras respuestas es correcta",
   "Es la comparación del proyecto realizada por la Administración con la información recibida de otras unidades administrativas",
   "Es la fase inicial del proceso de tramitación de un proyecto",
   "Es la comprobación de la documentación del proyecto realizada por el funcionario correspondiente para identificar errores de hecho o falta de documentación"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Es la comprobación en el terreno de lo expuesto en los planos del proyecto»."
 },
 {
  "id": "r-9-48",
  "num": "9.48",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los proyectos de construcción, para su tramitación, requieren:",
  "opciones": [
   "Una acreditación",
   "Un visado",
   "Una certificación",
   "Una auditoría"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Un visado»."
 },
 {
  "id": "r-9-49",
  "num": "9.49",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La información pública de un proyecto es obligatoria cuando:",
  "opciones": [
   "El titular es público",
   "Cuando el proyecto se realiza en terrenos de dominio público",
   "Cuando el presupuesto es mayor de 1 millón de €",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Cuando el proyecto se realiza en terrenos de dominio público»."
 },
 {
  "id": "r-9-5",
  "num": "9.5",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las atribuciones profesionales son:",
  "opciones": [
   "Las cosas de las que podría encargarse legalmente de realizar, siempre que esté de acuerdo con su código deontológico",
   "Las cosas que un ingeniero debe saber hacer para serlo",
   "Ninguna de las otras respuestas es completamente satisfactoria",
   "Lo que en cualquier caso debe ser su responsabilidad profesional"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Las cosas de las que podría encargarse legalmente de realizar, siempre que esté de acuerdo con su código deontológico»."
 },
 {
  "id": "r-9-50",
  "num": "9.50",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los Ayuntamientos:",
  "opciones": [
   "Intervienen en la tramitación de proyectos a través de las licencias",
   "No siempre intervienen en la tramitación de proyectos a través de las licencias",
   "No participan en la tramitación de proyectos en su territorio",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Intervienen en la tramitación de proyectos a través de las licencias»."
 },
 {
  "id": "r-9-51",
  "num": "9.51",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Es concedida por los ayuntamientos y su función principal es autorizar el funcionamiento de las instalaciones objeto del proyecto:",
  "opciones": [
   "Licencia ambiental",
   "Ninguna de las otras respuestas es correcta",
   "Licencia de obras",
   "Licencia de apertura",
   "Licencia de primera ocupación"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Licencia de apertura»."
 },
 {
  "id": "r-9-6",
  "num": "9.6",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La intervención, como ingeniero industrial, en actividades o materias relacionadas con la propiedad industrial es:",
  "opciones": [
   "El ejercicio de una actividad laboral pero no una atribución profesional",
   "El ejercicio de una atribución profesional reconocida en el Decreto de 1935 y, por tanto, plenamente en vigor",
   "El ejercicio de una atribución profesional reconocida en el Decreto de 1935 y, por tanto, ya derogada",
   "Una actividad profesional en régimen de concurrencia competitiva con cualquier otro profesional"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «El ejercicio de una atribución profesional reconocida en el Decreto de 1935 y, por tanto, plenamente en vigor»."
 },
 {
  "id": "r-9-7",
  "num": "9.7",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué títulos habilitan para la profesión de Ingeniero Técnico Industrial?",
  "opciones": [
   "Grado en Ingeniería Eléctrica y Grado en Ingeniería Textil",
   "Grado en Ingeniería en Tecnologías Industriales",
   "Grado en Ingeniería en Diseño Industrial y Desarrollo del Producto",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Grado en Ingeniería Eléctrica y Grado en Ingeniería Textil»."
 },
 {
  "id": "r-9-8",
  "num": "9.8",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Entre las atribuciones de un Ingeniero Técnico figuran las siguientes:",
  "opciones": [
   "(Redacción y firma de proyectos en su especialidad)",
   "Los cálculos, estudios, planos y tasaciones necesarios para el proyecto",
   "La dirección de las actividades propias de los proyectos objeto",
   "Todas las anteriores"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En las atribuciones profesionales y la normativa aplicable, la respuesta correcta es «Todas las anteriores»."
 },
 {
  "id": "r-9-9",
  "num": "9.9",
  "tema": "t9",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Los Ingenieros Técnicos Industriales tienen idénticas facultades que los Ingenieros Industriales?",
  "opciones": [
   "No",
   "Sí, pero limitadas al tamaño de la instalación",
   "Sí",
   "Sí, pero requieren experiencia previa contrastada de 10 años"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Los Ingenieros Técnicos Industriales tienen sus atribuciones limitadas a su especialidad, por lo que no poseen idénticas facultades que los Ingenieros Industriales."
 },
 {
  "id": "r-10-1",
  "num": "10.1",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione el objetivo NO relacionado con el éxito del proyecto (triple restricción):",
  "opciones": [
   "Plazo",
   "Coste",
   "Alcance",
   "Riesgos"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Riesgos», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-10",
  "num": "10.10",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La corrupción de alcance es responsabilidad de:",
  "opciones": [
   "La Administración",
   "El promotor",
   "Los subcontratistas",
   "La dirección del proyecto"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «La dirección del proyecto»."
 },
 {
  "id": "r-10-11",
  "num": "10.11",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El plan de dirección del alcance del proyecto es una herramienta empleada por:",
  "opciones": [
   "Equipo de dirección del proyecto",
   "El promotor",
   "Equipo de desarrollo de proceso/producto",
   "Agentes externos"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Equipo de dirección del proyecto»."
 },
 {
  "id": "r-10-12",
  "num": "10.12",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las condiciones necesarias sobre el contenido, forma o funcionalidad de un producto o servicio se denominan:",
  "opciones": [
   "Requisitos",
   "Entregables del proyecto",
   "Niveles de la EDP",
   "Alcance del proyecto",
   "Objetivos del proyecto"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Requisitos»."
 },
 {
  "id": "r-10-13",
  "num": "10.13",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione los que no sean requisitos:",
  "opciones": [
   "Requisitos Funcionales",
   "Requisitos de Interface",
   "Requisitos de Proyecto",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Ninguna de las otras respuestas es correcta», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-14",
  "num": "10.14",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En un proyecto, un 'entregable' se entiende como:",
  "opciones": [
   "Una condición necesaria sobre el contenido, forma o funcionalidad de un producto o servicio",
   "Un resultado que puede ser medido, tangible o comprobable y que debe ser producido para completar una parte del proyecto",
   "Un resultado para dividir el proyecto en elementos de trabajo manejables",
   "Un hito o momento importante durante la planificación y ejecución del proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Un resultado que puede ser medido, tangible o comprobable y que debe ser producido para completar una parte del proyecto»."
 },
 {
  "id": "r-10-15",
  "num": "10.15",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "EDP significa:",
  "opciones": [
   "Estructura de División del Proyecto",
   "Estructura de Descomposición del Proyecto",
   "Elemento de Descomposición del Proyecto",
   "Elemento de Desagregación de Programa"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Estructura de Descomposición del Proyecto»."
 },
 {
  "id": "r-10-16",
  "num": "10.16",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP es una herramienta de:",
  "opciones": [
   "Programación Temporal",
   "Planificación",
   "Verificación de Alcance",
   "Estimación de Costes"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Planificación»."
 },
 {
  "id": "r-10-17",
  "num": "10.17",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La estructura de la EDP es la de un:",
  "opciones": [
   "Árbol con raíces, tronco y hojas",
   "Árbol con tronco y raíces",
   "Pirámide entrelazada",
   "Edificio con columnas y plantas"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Árbol con raíces, tronco y hojas»."
 },
 {
  "id": "r-10-18",
  "num": "10.18",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP contiene:",
  "opciones": [
   "Requisitos",
   "Entregables",
   "Recursos",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Entregables»."
 },
 {
  "id": "r-10-19",
  "num": "10.19",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP representa:",
  "opciones": [
   "Relaciones Temporales",
   "Relaciones de pertenencia",
   "Relaciones de Propiedad",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Relaciones de pertenencia»."
 },
 {
  "id": "r-10-2",
  "num": "10.2",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El triángulo rojo (reducción de tiempo manteniendo alcance con mayor coste) se vincula con:",
  "opciones": [
   "Utilizar recursos más caros",
   "Mayor uso de recursos del previsto",
   "Uso más eficiente de los recursos",
   "Subcontratar"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Mayor uso de recursos del previsto»."
 },
 {
  "id": "r-10-20",
  "num": "10.20",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP describe los productos entregables en:",
  "opciones": [
   "Su Diccionario",
   "Su Grafo",
   "En ningún lado, no forman parte de la EDP",
   "Su Lista de Entregables"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Su Diccionario»."
 },
 {
  "id": "r-10-21",
  "num": "10.21",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP de un proyecto:",
  "opciones": [
   "El orden de sus ramas no guarda relación con el orden de ejecución del proyecto",
   "Ninguna de las anteriores",
   "Cuanto más detallada sea y más PT tenga más sencilla será la ejecución del proyecto",
   "No puede ser reutilizada para otro proyecto",
   "Cuantos más niveles tenga, mejor"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El orden de sus ramas no guarda relación con el orden de ejecución del proyecto»."
 },
 {
  "id": "r-10-22",
  "num": "10.22",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Identifica la característica correcta respecto a la EDP:",
  "opciones": [
   "No se puede utilizar en otros proyectos",
   "Muestra dependencias temporales",
   "Se crea por el equipo de trabajo y grupos de interés",
   "Es importante solo en determinados proyectos",
   "Ninguna de las anteriores"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Se crea por el equipo de trabajo y grupos de interés»."
 },
 {
  "id": "r-10-23",
  "num": "10.23",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Identifica la característica incorrecta respecto a la EDP:",
  "opciones": [
   "Orientada a identificar entregables, pero no su definición",
   "Aspecto gráfico, estructura tipo árbol",
   "Ayuda a entender el proyecto",
   "Todas son correctas",
   "Muestra la jerarquía completa"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La EDP está orientada a los entregables y también a su definición a través del diccionario de la EDP. Por tanto, la afirmación incorrecta es la que dice que identifica entregables pero no los define."
 },
 {
  "id": "r-10-24",
  "num": "10.24",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indica la respuesta incorrecta respecto a los beneficios de la EDP:",
  "opciones": [
   "Facilita la identificación de riesgos del proyecto",
   "Reduce los riesgos de pasar por alto algo importante",
   "Facilita la identificación de los grupos de interés",
   "Facilita las estimaciones de costes",
   "Facilita la estimación de recursos requeridos"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Facilita la identificación de los grupos de interés», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-25",
  "num": "10.25",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la planificación de un proyecto, el número de niveles de la EDP depende de (indica la respuesta incorrecta):",
  "opciones": [
   "Todas son correctas",
   "Complejidad, tamaño, capacidad de monitorización",
   "Complejidad, tamaño, nivel de incertidumbre",
   "Complejidad, tamaño, requisitos internos de la organización",
   "Complejidad, tamaño, duración"
  ],
  "correctas": [
   0
  ],
  "explicacion": "El número de niveles de la EDP depende de la complejidad y el tamaño del proyecto y de factores como la capacidad de monitorización, la incertidumbre o los requisitos internos. Por eso la opción que afirma que 'todas son correctas' es la incorrecta."
 },
 {
  "id": "r-10-26",
  "num": "10.26",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indica la respuesta correcta respecto al número de niveles de una EDP:",
  "opciones": [
   "Se pueden representar EDP diferentes con distintos niveles para proyectos similares",
   "Cuantos más niveles tenga, se asegura la consideración del 100 % del proyecto",
   "El número de niveles suele ser diferente dependiendo del sector industrial del proyecto",
   "Cuantos más niveles tenga, más fácil es el control de un proyecto",
   "Una EDP con menos niveles implica siempre menor complejidad"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Se pueden representar EDP diferentes con distintos niveles para proyectos similares»."
 },
 {
  "id": "r-10-27",
  "num": "10.27",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La EDP/WBS:",
  "opciones": [
   "Debe llegar en cada rama al mismo nivel de detalle",
   "Se descompone cuando un WP precisa más detalle",
   "Ninguna de las otras respuestas",
   "Descompone en componentes generando una base de parámetros independientes"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Se descompone cuando un WP precisa más detalle»."
 },
 {
  "id": "r-10-28",
  "num": "10.28",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La propiedad de la EDP/WBS, una vez aprobada, es de:",
  "opciones": [
   "El equipo de dirección del proyecto",
   "La Administración, pues al estar aprobada es vinculante",
   "El equipo de desarrollo del producto o proceso",
   "El promotor"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El promotor». O a, según enfoque interno de gestión."
 },
 {
  "id": "r-10-29",
  "num": "10.29",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la planificación de un proyecto, la elaboración de la EDP va a permitir:",
  "opciones": [
   "Ninguna de las anteriores",
   "Conocer con exactitud el coste final del proyecto",
   "Saber si es técnicamente viable el proyecto",
   "Destacar las actividades que van a requerir un mayor control",
   "Conocer con exactitud la duración total de un proyecto"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Destacar las actividades que van a requerir un mayor control». O a, si se distingue estrictamente del diagrama de red."
 },
 {
  "id": "r-10-3",
  "num": "10.3",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Qué proceso no pertenece a la Gestión del Alcance según el PMBOK?",
  "opciones": [
   "Capturar y especificar requisitos",
   "Definir el Alcance",
   "Crear las Tareas",
   "Controlar el Alcance"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Crear las Tareas», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-30",
  "num": "10.30",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la EDP, el elemento de más desagregación es:",
  "opciones": [
   "El subsistema",
   "El Paquete de Trabajo",
   "La Tarea",
   "El Recurso"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El Paquete de Trabajo»."
 },
 {
  "id": "r-10-31",
  "num": "10.31",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los paquetes de trabajo son:",
  "opciones": [
   "El último nivel inferior de desagregación de la EDP/WBS",
   "El primer nivel superior de desagregación de la EDO/OBS",
   "El primer nivel superior de desagregación de la EDP/WBS",
   "El último nivel inferior de desagregación de la EDO/OBS"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El último nivel inferior de desagregación de la EDP/WBS»."
 },
 {
  "id": "r-10-32",
  "num": "10.32",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El paquete de trabajo contiene:",
  "opciones": [
   "Requisitos",
   "Entregables",
   "Recursos",
   "Tareas"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Tareas»."
 },
 {
  "id": "r-10-33",
  "num": "10.33",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La lista de entregables de un proyecto:",
  "opciones": [
   "Ninguna de las otras respuestas",
   "Se vincula a la EDO/OBS",
   "Se distribuye por los WP",
   "No tiene por qué tener relación alguna con los WP"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Se distribuye por los WP»."
 },
 {
  "id": "r-10-34",
  "num": "10.34",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Un paquete de trabajo (señala la respuesta correcta):",
  "opciones": [
   "Puede ser desarrollado por una persona o un equipo con plena responsabilidad",
   "Es en esencia la ejecución de una tarea con una asignación de recursos",
   "Siempre tiene un número grande de actividades asociadas",
   "Su coste y esfuerzo se estima solo en aquellos de niveles más altos de la EDP",
   "Se programa su duración normalmente de forma independiente a sus actividades"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Un paquete de trabajo puede ser desarrollado por una persona o un equipo con plena responsabilidad. No tiene por qué tener muchas actividades ni programarse con independencia de ellas."
 },
 {
  "id": "r-10-35",
  "num": "10.35",
  "tema": "t10",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Un paquete de trabajo (señala las respuestas correctas, seleccione una o más):",
  "opciones": [
   "Se le debe asignar un presupuesto",
   "Su alcance y contenido es único y no está duplicado",
   "Su coste y esfuerzo se estima solo en aquellos de niveles más altos de la EDP",
   "Ha de ejecutarse en un período de tiempo determinado",
   "Siempre tiene solo un entregable"
  ],
  "correctas": [
   0,
   1,
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, las respuestas correctas son «Se le debe asignar un presupuesto», «Su alcance y contenido es único y no está duplicado» y «Ha de ejecutarse en un período de tiempo determinado»."
 },
 {
  "id": "r-10-36",
  "num": "10.36",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En ocasiones, el alcance y contenido de un paquete de trabajo puede solaparse con el de otro en una EDP. Cuando ocurre esto:",
  "opciones": [
   "Hay que definir con detalle los entregables de ambos paquetes de trabajo",
   "Un mismo recurso debería ocuparse de realizar el trabajo requerido en ambos",
   "Esto no puede ocurrir, ya que los paquetes de trabajo deben tener un alcance y contenido único",
   "El Director de Proyecto debe tenerlo en cuenta para la asignación de recursos",
   "Hay que coordinar adecuadamente ambos paquetes de trabajo para no repetir actividades"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Esto no puede ocurrir, ya que los paquetes de trabajo deben tener un alcance y contenido único»."
 },
 {
  "id": "r-10-37",
  "num": "10.37",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La definición de actividades se realiza dentro de:",
  "opciones": [
   "Dirección de Recursos del proyecto",
   "La dirección de Alcance del proyecto",
   "La dirección de Riesgos del proyecto",
   "La dirección de Integración del proyecto",
   "La dirección de Plazos del proyecto"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «La dirección de Plazos del proyecto»."
 },
 {
  "id": "r-10-38",
  "num": "10.38",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Seleccione el tipo de gráfico que NO se usa para la gestión del tiempo:",
  "opciones": [
   "Diagrama de Hitos",
   "Diagrama de Gantt",
   "Diagrama de Red",
   "Diagrama de Secuencias"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Diagrama de Secuencias», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-39",
  "num": "10.39",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Una vez definidas las actividades, su secuencia y los recursos de cada actividad, ¿qué más es necesario antes de desarrollar el cronograma?",
  "opciones": [
   "Nada, ya se puede proceder",
   "Estimar los productos de cada actividad",
   "Estimar el coste de cada actividad",
   "Estimar la duración de cada actividad"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Estimar la duración de cada actividad»."
 },
 {
  "id": "r-10-4",
  "num": "10.4",
  "tema": "t10",
  "origen": "real",
  "tipo": "multiple",
  "pregunta": "Las principales diferencias entre el producto del proyecto y el propio proyecto estriban en:",
  "opciones": [
   "La duración del producto es mayor que la del proyecto",
   "La duración del producto es menor que la del proyecto",
   "El coste del producto es siempre mayor que la del proyecto",
   "El alcance es diferente"
  ],
  "correctas": [
   0,
   3
  ],
  "explicacion": "El producto y el proyecto se diferencian en que la duración del producto es mayor que la del proyecto y en que el alcance de ambos es distinto. Las otras opciones no recogen esas diferencias."
 },
 {
  "id": "r-10-40",
  "num": "10.40",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El diagrama de Gantt representa:",
  "opciones": [
   "Las actividades en el eje Y y su duración en tiempo en el eje X",
   "Las actividades en el eje X y su duración en tiempo en el eje Y",
   "Las precedencias en las tareas según AoA",
   "Las precedencias en las tareas según AoN"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Las actividades en el eje Y y su duración en tiempo en el eje X»."
 },
 {
  "id": "r-10-41",
  "num": "10.41",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El método PERT se desarrolla porque la limitación esencial de la técnica GANTT está relacionada con:",
  "opciones": [
   "La dificultad tecnológica asociada al proyecto POLARIS",
   "Los requerimientos de seguimiento y control de un proyecto tan grande",
   "La dificultad de controlar los tiempos en proyectos muy largos",
   "La dificultad de identificar el estado de finalización del proyecto",
   "El control de riesgos del proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Los requerimientos de seguimiento y control de un proyecto tan grande»."
 },
 {
  "id": "r-10-42",
  "num": "10.42",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Indique cuál o cuáles de las siguientes afirmaciones acerca de los grafos CPM- PERT y los diagramas de Gantt son FALSAS (seleccione una o más):",
  "opciones": [
   "Todas las anteriores son ciertas",
   "Las holguras totales de las actividades son idénticas en una red CPM-PERT o en su representación gráfica GANTT",
   "Los grafos CPM-PERT normalmente permiten una mejor reducción de tiempos de ejecución",
   "Los diagramas de Gantt se desarrollaron después que los CPM-PERT y por eso se usan más en la vida real"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Los diagramas de Gantt se desarrollaron después que los CPM-PERT y por eso se usan más en la vida real», que es justamente la que no se ajusta al temario. Y por tanto también a es falsa."
 },
 {
  "id": "r-10-43",
  "num": "10.43",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En la programación del proyecto, la elaboración de un diagrama de red va a permitir:",
  "opciones": [
   "Conocer el coste final del proyecto",
   "Destacar las actividades que van a requerir un mayor control",
   "Saber si es técnicamente viable el proyecto",
   "Conocer el presupuesto final de la ingeniería básica"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Destacar las actividades que van a requerir un mayor control»."
 },
 {
  "id": "r-10-44",
  "num": "10.44",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "De las siguientes afirmaciones, seleccione aquella que es INCORRECTA:",
  "opciones": [
   "Los métodos de programación por grafos requieren un estudio detallado del proyecto y lo representan como una secuencia de actividades y sucesos",
   "Los métodos CPM-PERT son sistemas de programación por grafos tipo AON",
   "Un suceso es un hito que marca el fin de una actividad que tiene asociado un tiempo mínimo o temprano de llegada y un tiempo tardío o límite de ocurrencia",
   "El Margen de Actividad es el exceso de tiempo del que se dispone sobre el previsto para dicha actividad"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Los métodos CPM-PERT son sistemas de programación por grafos tipo AON», que es justamente la que no se ajusta al temario. Los clásicos son AoA."
 },
 {
  "id": "r-10-45",
  "num": "10.45",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La matriz de prelaciones es un elemento que se puede utilizar en:",
  "opciones": [
   "El método de GANTT",
   "El método PERT y el método GANTT",
   "Cuando se emplea el algoritmo de Ackoff y Sasieni",
   "El método CPM o el método PERT",
   "En el método de nivelación de recursos"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El método CPM o el método PERT»."
 },
 {
  "id": "r-10-46",
  "num": "10.46",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Para asignar duraciones a actividades en PERT con distribución β, siendo π la estimación pesimista, ω la optimista y µ la más probable, la duración esperada será:",
  "opciones": [
   "(π − ω)² / 36",
   "(π + ω + 4µ) / 6",
   "(π + ω + 4µ) / 36",
   "(π − µ)² / 6"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «(π + ω + 4µ) / 6». Π + ω + 4µ."
 },
 {
  "id": "r-10-48",
  "num": "10.48",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El camino crítico es importante porque un retraso en alguna de sus tareas va a implicar:",
  "opciones": [
   "Un sobrecoste",
   "Un retraso",
   "Un problema con los recursos",
   "Todas las otras respuestas son ciertas"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El camino crítico es la secuencia de actividades con holgura total nula: cualquier retraso en una de ellas retrasa la fecha de finalización del proyecto."
 },
 {
  "id": "r-10-49",
  "num": "10.49",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En el caso de AoN, la Holgura Total de una tarea se define como:",
  "opciones": [
   "LS − ES",
   "EF − ES",
   "EF − LF",
   "LF − LS"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La holgura total es el tiempo que puede retrasarse una actividad sin retrasar la finalización del proyecto y se calcula como LS − ES (o, equivalentemente, LF − EF)."
 },
 {
  "id": "r-10-5",
  "num": "10.5",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El alcance del proyecto:",
  "opciones": [
   "Ninguna de las otras respuestas",
   "Coincide con el alcance del producto del proyecto",
   "Es una parte del alcance del producto del proyecto",
   "Es mayor que el alcance del producto del proyecto"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Es mayor que el alcance del producto del proyecto»."
 },
 {
  "id": "r-10-50",
  "num": "10.50",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En un diagrama AoN, la tarea B tiene una duración de 3 y precede a G y H. Los tiempos de B son ES = 0, EF = 3, LS = 1 y LF = 4; los de G, ES = 3 y EF = 5; y los de H, ES = 3 y EF = 6. La holgura total de B es:",
  "opciones": [
   "0",
   "1",
   "3",
   "4"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La holgura total de B es HT = LS − ES = 1 − 0 = 1. No depende de las fechas de sus sucesoras, sino de sus propios LS y ES."
 },
 {
  "id": "r-10-51",
  "num": "10.51",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Con los mismos datos del diagrama anterior, la holgura libre de B es:",
  "opciones": [
   "0",
   "1",
   "3",
   "4"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La holgura libre de B es HL = mín(ES de sus sucesoras G y H) − EF = mín(3, 3) − 3 = 0: B no puede retrasarse sin afectar al inicio de G o H."
 },
 {
  "id": "r-10-52",
  "num": "10.52",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En un diagrama AoN, la tarea H tiene una duración de 3 (ES = 5, EF = 8) y precede a M (ES = 8, EF = 12). La holgura libre de H es:",
  "opciones": [
   "0",
   "1",
   "3",
   "2"
  ],
  "correctas": [
   0
  ],
  "explicacion": "La holgura libre de H es HL = ES de su sucesora M − EF de H = 8 − 8 = 0: H no puede retrasarse sin retrasar el comienzo de M."
 },
 {
  "id": "r-10-53",
  "num": "10.53",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La Holgura Libre, en relación a la Holgura Total, siempre es:",
  "opciones": [
   "Menor",
   "Menor o igual",
   "Mayor",
   "No hay regla fija"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La holgura libre nunca puede ser mayor que la holgura total: HL ≤ HT, porque la libre es la parte de la total que no afecta a las sucesoras."
 },
 {
  "id": "r-10-54",
  "num": "10.54",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "En una tarea crítica, la Holgura Libre puede ser:",
  "opciones": [
   "Negativa",
   "Positiva",
   "Cero",
   "Cualquiera de las otras respuestas puede ser válida"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En una tarea crítica la holgura total es cero y, como la holgura libre no puede superar a la total, también vale cero."
 },
 {
  "id": "r-10-55",
  "num": "10.55",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La sobreasignación de los recursos de un proyecto se puede resolver:",
  "opciones": [
   "Reduciendo la capacidad de dedicación del recurso y aumentando proporcionalmente la duración de la actividad",
   "Esperando a que el recurso termine una actividad para que pueda hacer aquella en la que estaba sobrecargado, siempre y cuando la holgura total de las actividades lo permita",
   "Colocando algún recurso de apoyo infra-asignado en la zona de conflicto de la sobreasignación",
   "Todas las respuestas son correctas"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Todas las respuestas son correctas»."
 },
 {
  "id": "r-10-56",
  "num": "10.56",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Debe aplicarse la nivelación de recursos a tareas críticas en el Método del Camino Crítico (CPM)?",
  "opciones": [
   "Sí, por supuesto",
   "Depende de la conveniencia",
   "Depende de si el recurso es único",
   "No, no se puede"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «No, no se puede»."
 },
 {
  "id": "r-10-57",
  "num": "10.57",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La nivelación de recursos NO puede ser:",
  "opciones": [
   "Variable",
   "Combinada",
   "Fija",
   "Paramétrica"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Paramétrica», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-58",
  "num": "10.58",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El efecto negativo de la nivelación de recursos es:",
  "opciones": [
   "El incremento de la duración",
   "La reducción de holguras",
   "El incremento de costes",
   "No hay efectos negativos"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «La reducción de holguras»."
 },
 {
  "id": "r-10-59",
  "num": "10.59",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La nivelación de recursos:",
  "opciones": [
   "Es positiva para el promotor porque asegura la disponibilidad de recursos",
   "Es negativa para el promotor porque limita la disponibilidad de recursos",
   "Es mala para el promotor porque genera más tareas críticas sin ningún otro beneficio",
   "Es neutra para el promotor, porque solo afecta al equipo del proyecto"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Es mala para el promotor porque genera más tareas críticas sin ningún otro beneficio»."
 },
 {
  "id": "r-10-6",
  "num": "10.6",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El enunciado del alcance:",
  "opciones": [
   "Especifica qué trabajo será desarrollado",
   "Ninguna de las otras respuestas",
   "Especifica tanto lo que se hará como lo que no",
   "Especifica qué trabajo NO se va a realizar"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Especifica tanto lo que se hará como lo que no»."
 },
 {
  "id": "r-10-60",
  "num": "10.60",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El algoritmo de Burgess-Killebrew se utiliza para:",
  "opciones": [
   "Como el algoritmo de Ackoff-Sasieni se emplea para nivelar recursos",
   "Como el de Ackoff-Sasieni se utiliza para reducir la duración del proyecto",
   "Permite la nivelación de recursos en un proyecto",
   "Permite la reducción del plazo de un proyecto",
   "Ninguna de las otras respuestas es correcta"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Permite la nivelación de recursos en un proyecto»."
 },
 {
  "id": "r-10-61",
  "num": "10.61",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El algoritmo de Ackoff y Sasieni es un algoritmo para:",
  "opciones": [
   "Proceder a la nivelación de recursos",
   "Hacer crashing (o reducción de plazo del proyecto)",
   "Ninguna de todas las otras respuestas",
   "Medir el estado de avance del proyecto en el caso de EVMS"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Hacer crashing (o reducción de plazo del proyecto)». O reducción de plazo del proyecto."
 },
 {
  "id": "r-10-62",
  "num": "10.62",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La cadena crítica, como concepto, es:",
  "opciones": [
   "Un método que permite que la propiedad \"traccione\" de los contratistas en el desarrollo del proyecto",
   "Un método específico para controlar el avance del proyecto",
   "Un método que pone énfasis en la nivelación de recursos durante la programación",
   "Un método de programación de proyecto que tiene como elemento clave la limitación de recursos",
   "Lo mismo que la técnica del camino crítico"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Un método de programación de proyecto que tiene como elemento clave la limitación de recursos»."
 },
 {
  "id": "r-10-63",
  "num": "10.63",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Las dos grandes diferencias entre cadena crítica y el camino crítico son:",
  "opciones": [
   "Introducción de restricciones adicionales para evitar la sobreasignación de recursos y los lanzamientos en Cadena Crítica son as late as possible",
   "Cadena crítica lanza as soon as possible y camino crítico lo deja a criterio del director del proyecto",
   "Camino crítico exige nivelación de recursos y cadena crítica no",
   "En cadena crítica las tareas se lanzan obligatoriamente as soon as possible",
   "No hay diferencias especiales"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Introducción de restricciones adicionales para evitar la sobreasignación de recursos y los lanzamientos en Cadena Crítica son as late as possible»."
 },
 {
  "id": "r-10-64",
  "num": "10.64",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El concepto de margen de seguridad se asocia con:",
  "opciones": [
   "El método de los hitos de seguridad",
   "El método de valor ganado",
   "El CPM",
   "El método de camino crítico",
   "El método de la cadena crítica"
  ],
  "correctas": [
   4
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El método de la cadena crítica»."
 },
 {
  "id": "r-10-65",
  "num": "10.65",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La visibilidad del desarrollo de un proyecto incluye:",
  "opciones": [
   "Cuántos y cuáles han sido los cambios de alcance",
   "Qué recursos deberán incrementar su dedicación respecto de lo planificado",
   "Cuándo ha sido informada la administración pública de la marcha del proyecto",
   "Cuántos y cuáles van a ser los cambios de alcance",
   "Cuándo ha sido reportado el estado al cliente"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Cuántos y cuáles han sido los cambios de alcance»."
 },
 {
  "id": "r-10-66",
  "num": "10.66",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La frecuencia de obtención y análisis de datos en el seguimiento de cada proyecto debe ser:",
  "opciones": [
   "Depende de la propia duración del proyecto, pero como máximo mensual",
   "Tan alta como sea posible",
   "Puntual",
   "Depende de la propia duración del proyecto, pero como máximo semanal",
   "Esporádica"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Depende de la propia duración del proyecto, pero como máximo mensual»."
 },
 {
  "id": "r-10-67",
  "num": "10.67",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La dirección de Costes del Proyecto se ocupa:",
  "opciones": [
   "Especialmente de los aspectos de ingeniería del valor del proyecto",
   "De todos los costes asociados al proyecto, incluyendo uso y explotación de los productos",
   "Del coste de las actividades para completar las actividades del cronograma del proyecto",
   "Ninguna de las otras respuestas es completamente correcta",
   "De los costes de todo el ciclo de vida"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Del coste de las actividades para completar las actividades del cronograma del proyecto»."
 },
 {
  "id": "r-10-68",
  "num": "10.68",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La estimación de costes en una dirección de proyectos de un proyecto externo:",
  "opciones": [
   "Es llevada a cabo por personal del cliente",
   "Es llevada a cabo por el potencial prestador de servicios",
   "En realidad cualquiera de las otras opciones es posible",
   "Es realizada por el prestador de servicios y presentada a aprobación por el cliente",
   "Se realiza de modo coordinado entre el prestador de servicios y el cliente"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Es llevada a cabo por el potencial prestador de servicios»."
 },
 {
  "id": "r-10-69",
  "num": "10.69",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La estimación paramétrica se emplea en (llamando a a Estimación de Costes, b a Preparación del Presupuesto de Costes y c a Control de Costes):",
  "opciones": [
   "a y b",
   "c",
   "b",
   "a",
   "a, b y c",
   "Ninguna de las respuestas expuestas",
   "a y c"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «a y b»."
 },
 {
  "id": "r-10-7",
  "num": "10.7",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La verificación del alcance de un proyecto se produce cuando:",
  "opciones": [
   "Se proponen cambios al alcance",
   "Va a dar comienzo el proyecto",
   "Se va a terminar el proyecto",
   "Cuando se aceptan los cambios solicitados"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Se va a terminar el proyecto»."
 },
 {
  "id": "r-10-70",
  "num": "10.70",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los requisitos para la financiación del proyecto son una salida del proceso:",
  "opciones": [
   "Estimación de costes",
   "Preparación del Presupuesto de Costes",
   "Control de costes",
   "Ninguna de las respuestas presentadas",
   "Estimación y Control de Costes"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Preparación del Presupuesto de Costes»."
 },
 {
  "id": "r-10-71",
  "num": "10.71",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La línea base de coste corresponde con:",
  "opciones": [
   "Una estimación para el cliente sobre el coste mínimo del proyecto",
   "Una ley de evolución de coste con el tiempo de desarrollo del proyecto",
   "Un concepto ideal relacionado con el calendario de pago del cliente para los hitos del proyecto",
   "Una estimación sobre el coste máximo del proyecto, si no hay variaciones significativas",
   "Una ley para determinar la horquilla de variación de los costes de ejecución"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Una ley de evolución de coste con el tiempo de desarrollo del proyecto»."
 },
 {
  "id": "r-10-72",
  "num": "10.72",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Para establecer una línea base de coste se consideran:",
  "opciones": [
   "Dependiendo de la formulación del proyecto, bien las actividades, bien los paquetes de trabajo",
   "Únicamente los costes de las actividades individuales",
   "Únicamente los costes de los paquetes de trabajo",
   "Dependiendo del cliente, bien las actividades, bien los paquetes de trabajo"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Dependiendo de la formulación del proyecto, bien las actividades, bien los paquetes de trabajo»."
 },
 {
  "id": "r-10-73",
  "num": "10.73",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El significado de la \"línea base del rendimiento\" es:",
  "opciones": [
   "Coste en el tiempo determinado por el coste planificado de las tareas en su período",
   "El rendimiento de los recursos tambor",
   "El umbral de rendimiento que no debe traspasarse para evitar daños al proyecto",
   "Perfil objetivo que se fija el Director del Proyecto",
   "Parámetros de rendimiento esperado por el cliente"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Coste en el tiempo determinado por el coste planificado de las tareas en su período»."
 },
 {
  "id": "r-10-74",
  "num": "10.74",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La primera causa de desviaciones graves en los presupuestos de los proyectos es:",
  "opciones": [
   "Falta de actualización de precios de mano de obra y materiales en el presupuesto",
   "Falta de actualización de precios de materiales en el presupuesto",
   "Cambios en los procedimientos de fabricación y/o montaje",
   "Errores en las mediciones u omisión de partidas",
   "Falta de actualización de precios de mano de obra en el presupuesto"
  ],
  "correctas": [
   3
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Errores en las mediciones u omisión de partidas»."
 },
 {
  "id": "r-10-75",
  "num": "10.75",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Los cuadros de precios son:",
  "opciones": [
   "Documentos informativos",
   "Elementos que se pueden ubicar en el presupuesto o en la memoria",
   "Documentos con carácter contractual",
   "Elementos que aparecen como anejo a la memoria",
   "Documentos opcionales"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Documentos con carácter contractual»."
 },
 {
  "id": "r-10-76",
  "num": "10.76",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "Aquellas unidades de obra de un presupuesto, difícilmente medibles en fase de proyecto y que son valoradas de manera aproximada, se definen como:",
  "opciones": [
   "Cuadros de precios",
   "Gastos generales",
   "Partidas alzadas",
   "Abono al contratista"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Partidas alzadas»."
 },
 {
  "id": "r-10-77",
  "num": "10.77",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "¿Cuál de las siguientes opciones NO corresponde a un tipo de Presupuesto del proyecto?",
  "opciones": [
   "De ejecución material",
   "Por Administración",
   "De unidad de obra",
   "De ejecución por contrata"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «De unidad de obra», que es justamente la que no se ajusta al temario."
 },
 {
  "id": "r-10-78",
  "num": "10.78",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El valor ganado es una técnica que permite:",
  "opciones": [
   "Evaluar las decisiones del DP en un proyecto dado",
   "Controlar la terminación probable del proyecto en términos de coste",
   "Ayudar a identificar el estado del proyecto en cada momento y su evolución",
   "Una nueva forma de llamar al CPM",
   "Controlar el desarrollo de todos los proyectos en los que participa un determinado recurso"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Ayudar a identificar el estado del proyecto en cada momento y su evolución»."
 },
 {
  "id": "r-10-79",
  "num": "10.79",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El BCWS:",
  "opciones": [
   "Ninguna de todas las otras respuestas",
   "Es el presupuesto que se debe llevar ejecutado, según el plan del proyecto",
   "Es el presupuesto de proyecto que se lleva ejecutado en cada momento, en la realidad",
   "Es el valor ganado del proyecto en cada momento"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Es el presupuesto que se debe llevar ejecutado, según el plan del proyecto»."
 },
 {
  "id": "r-10-8",
  "num": "10.8",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El control del alcance es esencial para:",
  "opciones": [
   "El éxito del proyecto",
   "No incurrir en sobrecostes",
   "No incurrir en desfases de plazo",
   "Tratar de mantener las funcionalidades en su valor acordado"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El éxito del proyecto». O d, en sentido estricto de alcance."
 },
 {
  "id": "r-10-80",
  "num": "10.80",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La diferencia entre BAC y EAC es:",
  "opciones": [
   "El primero hace referencia a la estimación inicial del coste del proyecto y la segunda a la estimación de coste final cuando el proyecto está en marcha",
   "No hay diferencia, son lo mismo pero medido como presupuesto o como estimación",
   "El primero es la estimación inicial y la segunda cuando el proyecto está al 50 %",
   "Ninguna de las otras respuestas es correcta",
   "El primero hace referencia a la estimación durante la ejecución y la segunda al presupuesto final"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «El primero hace referencia a la estimación inicial del coste del proyecto y la segunda a la estimación de coste final cuando el proyecto está en marcha»."
 },
 {
  "id": "r-10-81",
  "num": "10.81",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El TCPI permite:",
  "opciones": [
   "Evaluar el grado de desviación incurrido hasta la fecha",
   "Evaluar las desviaciones que se pueden producir en el resto del proyecto",
   "Evaluar el índice global de rendimiento del proyecto",
   "Evaluar el rendimiento de las compras desde el inicio del proyecto",
   "Evaluar el rendimiento respecto del plazo del proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Evaluar las desviaciones que se pueden producir en el resto del proyecto»."
 },
 {
  "id": "r-10-82",
  "num": "10.82",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "El PC se define como:",
  "opciones": [
   "EV / EAC",
   "ACWP / BAC",
   "EV / BAC",
   "ACWP / EAC"
  ],
  "correctas": [
   2
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «EV / BAC»."
 },
 {
  "id": "r-10-9",
  "num": "10.9",
  "tema": "t10",
  "origen": "real",
  "tipo": "unica",
  "pregunta": "La falta de detalle y especificación en el alcance (corrupción del alcance) se denomina:",
  "opciones": [
   "Scope misalignment",
   "Scope creeping",
   "Scope shortage",
   "Scope failure"
  ],
  "correctas": [
   1
  ],
  "explicacion": "En la gestión del alcance, el tiempo y el coste, la respuesta correcta es «Scope creeping»."
 },
 {
  "id": "ia-IA-10-01",
  "num": "IA-10-01",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La EDP es una herramienta:",
  "opciones": [
   "De programación temporal",
   "De planificación que no muestra dependencias temporales",
   "Exclusiva del control de costes",
   "De asignación de recursos"
  ],
  "correctas": [
   1
  ],
  "explicacion": "La EDP es una herramienta de planificación, NO de programación temporal: no muestra dependencias temporales entre elementos"
 },
 {
  "id": "ia-IA-10-02",
  "num": "IA-10-02",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "La regla del 100 % de la EDP significa que:",
  "opciones": [
   "Todo entregable debe ser 100 % tangible",
   "Cada elemento representa la agregación de sus elementos subordinados",
   "Se dedica el 100 % del presupuesto al primer nivel",
   "La EDP debe tener 100 niveles"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Cada elemento de la EDP representa la agregación de los elementos subordinados, cada subordinado pertenece solo a un elemento superior y los entregables son únicos y diferentes"
 },
 {
  "id": "ia-IA-10-03",
  "num": "IA-10-03",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Con estimaciones optimista a = 4, más probable m = 6 y pesimista b = 14, la duración esperada PERT es:",
  "opciones": [
   "6",
   "7",
   "8",
   "9"
  ],
  "correctas": [
   1
  ],
  "explicacion": "T = (a + 4m + b)/6 = (4 + 24 + 14)/6 = 42/6 = 7"
 },
 {
  "id": "ia-IA-10-04",
  "num": "IA-10-04",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El margen total (MT) de una actividad se calcula como:",
  "opciones": [
   "LF − LS",
   "LS − ES",
   "EF − ES",
   "LF − EF"
  ],
  "correctas": [
   1
  ],
  "explicacion": "MT = LS − ES (también igual a LF − EF): tiempo que puede retrasarse una actividad sin retrasar la finalización del proyecto. El margen libre es min(ES de sucesoras) − EF"
 },
 {
  "id": "ia-IA-10-05",
  "num": "IA-10-05",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El margen libre (ML) de una actividad se calcula como:",
  "opciones": [
   "mín(ES de las sucesoras) − EF",
   "LS − ES",
   "LF − EF",
   "EF − ES"
  ],
  "correctas": [
   0
  ],
  "explicacion": "ML = mín[ES de las sucesoras] − EF: retraso admisible sin afectar al comienzo de ninguna sucesora ni a la finalización del proyecto"
 },
 {
  "id": "ia-IA-10-06",
  "num": "IA-10-06",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Una actividad es crítica cuando:",
  "opciones": [
   "Su margen total es cero",
   "Su margen libre es máximo",
   "Tiene la mayor duración del proyecto",
   "Está en un camino subcrítico"
  ],
  "correctas": [
   0
  ],
  "explicacion": "Las actividades del camino crítico tienen margen total cero: un retraso en ellas retrasa el proyecto"
 },
 {
  "id": "ia-IA-10-07",
  "num": "IA-10-07",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Un inconveniente del diagrama de Gantt es:",
  "opciones": [
   "No permite ver el progreso de las actividades",
   "No muestra bien la incertidumbre de las duraciones ni múltiples dependencias en proyectos complejos",
   "No sirve para la planificación de recursos",
   "Solo funciona en proyectos de más de 100 actividades"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El Gantt es fácil de comprender y útil para recursos y progreso, pero se queda corto en proyectos complejos: no refleja bien la incertidumbre de duraciones ni la lógica de múltiples dependencias"
 },
 {
  "id": "ia-IA-10-08",
  "num": "IA-10-08",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "En una red AON (Activities on Nodes):",
  "opciones": [
   "Los nodos son actividades y las flechas relaciones de precedencia",
   "Los nodos son sucesos y las flechas actividades",
   "Se permiten bucles cerrados",
   "Puede haber varios nodos iniciales",
   "La longitud de la flecha depende de la duración"
  ],
  "correctas": [
   0
  ],
  "explicacion": "En AON los nodos representan actividades y las flechas solo relaciones de precedencia (longitud independiente de la duración). Debe haber un único nodo inicial y otro final, sin bucles"
 },
 {
  "id": "ia-IA-10-09",
  "num": "IA-10-09",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Respecto al alcance del proyecto y al del producto:",
  "opciones": [
   "El alcance del proyecto es menor que el del producto",
   "Son exactamente iguales",
   "El alcance del proyecto es mayor, porque incluye también el trabajo de gestión necesario para entregar el producto",
   "El alcance del producto no incluye características ni funciones"
  ],
  "correctas": [
   2
  ],
  "explicacion": "El alcance del producto son sus características y funciones; el del proyecto es todo el trabajo necesario para entregarlo, incluida la gestión, por lo que es mayor"
 },
 {
  "id": "ia-IA-10-10",
  "num": "IA-10-10",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "El diccionario de la EDP:",
  "opciones": [
   "Es solo un dibujo del árbol de descomposición",
   "Describe cada componente: alcance, entregables, actividades, hitos, responsable, fechas, coste, calidad",
   "Es un calendario de recursos",
   "Coincide con el presupuesto del proyecto"
  ],
  "correctas": [
   1
  ],
  "explicacion": "El diccionario describe cada componente de la EDP con su alcance, entregables definidos, actividades asociadas e hitos, y puede incluir organización responsable, fechas, recursos, coste, requisitos de calidad y referencias técnicas"
 },
 {
  "id": "ia-IA-10-11",
  "num": "IA-10-11",
  "tema": "t10",
  "origen": "ia",
  "tipo": "unica",
  "pregunta": "Acelerar el proyecto (crashing):",
  "opciones": [
   "Reduce el coste total",
   "Reduce normalmente la duración a cambio de aumentar el coste, con límites propios de cada proyecto",
   "Elimina el camino crítico",
   "No tiene ninguna limitación"
  ],
  "correctas": [
   1
  ],
  "explicacion": "Para un mismo alcance se puede reducir la duración aumentando el coste (horas extra, recursos más capacitados y caros ), pero existe un límite que depende de cada proyecto y organización"
 },
 {
  "id": "ia-IA-10-12",
  "num": "IA-10-12",
  "tema": "t10",
  "origen": "ia",
  "tipo": "multiple",
  "pregunta": "Un paquete de trabajo debe (seleccione una o más):",
  "opciones": [
   "Tener un alcance y contenido único y no duplicado",
   "Tener un responsable identificado",
   "Tener fechas programadas de comienzo y terminación",
   "Tener asignado un presupuesto",
   "Incluir siempre un único entregable"
  ],
  "correctas": [
   0,
   1,
   2,
   3
  ],
  "explicacion": "Es una subdivisión natural del trabajo, con alcance único, un responsable con plena responsabilidad, fechas programadas y presupuesto. Puede tener varios entregables"
 }
];
