// v14: agrega planilla.html/index.html (antes solo se cacheaban recién la primera vez que
// cargaban bien online — un tablet que nunca completó esa primera carga se quedaba sin nada) y
// los 2 scripts de CDN que planilla.html realmente usa y faltaban acá: firebase-auth-compat.js
// (sin él no hay login anónimo, y sin login anónimo ninguna escritura a Firestore funciona) y
// html2canvas.min.js (necesario para generar el PDF de la planilla).
// v15: sin cambios acá — el bump es a propósito. El chequeo automático de actualización de la
// app (cada 5min / al volver a primer plano) solo dispara cuando este archivo cambia de
// contenido; si un deploy toca solo index.html/planilla.html, una app ya abierta en una tablet
// puede quedar corriendo el JS viejo indefinidamente. Bumpear este número en CADA deploy que
// toque index.html o planilla.html es lo que hace que las tablets ya abiertas se actualicen
// solas sin que nadie tenga que cerrar la app a mano.
// v16: index.html agrega el mismo botón manual "🔄 Actualizar" que ya tenía planilla.html.
// v17: se saca el overlay de "girá la tablet a vertical" de planilla.html -- bloqueaba abrir
// la app desde una computadora (pantalla horizontal). El bloqueo de rotación queda a cargo del
// sistema operativo de cada tablet en vez de la app.
// v18: fix en cargarDivisionesCanchas() -- mostraba division/zona mezclando TODAS las fechas
// futuras para una misma cancha (la cancha de Primera y las zonas de Segunda rotan fecha a
// fecha), ahora se acota a la fecha activa (la más baja con partidos sin jugar).
// v19: nueva pestaña "🔴 En vivo" en el panel admin (index.html) -- una tarjeta por cancha con
// el partido en curso (marcador, goleadores, tarjetas) o el próximo, en tiempo real vía
// Firestore -- para seguir las 3 canchas desde una computadora sin abrir 3 pestañas del
// planillero.
// v20: cronómetro real en "En vivo". Nuevos estados 'esperando_inicio' y 'entretiempo' en
// planilla.html -- el planillero ahora marca el arranque real (pitazo) y el arranque del 2°
// tiempo con un botón dedicado, en vez de que el cronómetro empiece solo al cargar la
// alineación. Guarda horaArranque/horaFin1T/horaInicio2T/horaFin en cada partido.
// v21: URGENTE en pleno partido -- (1) editar el número de camiseta de un jugador ya
// confirmado en la alineación (antes no se podía corregir un typo sin pasar por "Corregir
// evento"), (2) agregar a la planilla un jugador que no está en la lista de buena fe del
// equipo, cargándolo a mano, (3) botón "Actualizar" agregado también en la pantalla del
// partido en vivo (antes solo estaba en la de elegir cancha).
// v22: URGENTE -- confirmarAlineacion() esperaba (await) el ack del servidor antes de avanzar,
// a diferencia de TODO el resto de la app (goles/tarjetas/faltas nunca esperan eso). Con señal
// mala/nula en la cancha, Firestore no resuelve ese await hasta reconectar, y se veía como
// "Error al guardar" justo al confirmar la alineación. Ahora guarda en segundo plano como el
// resto, sin bloquear.
// v23: el gate de "esperando arranque"/"entretiempo" tapaba TODA la pantalla del partido -- a
// pedido del usuario, ahora es un botón más dentro de la planilla (mismo lugar que "FIN DEL
// 1° TIEMPO"), para poder seguir viendo y tocando el resto de la planilla mientras se espera.
// v24: auditoria completa de "necesita internet" en planilla.html. cerrarPlanilla(),
// confirmarAgregarJugador() y agregarJugadorManual() esperaban (await) el ack del servidor
// antes de dar cualquier feedback -- mismo bug que ya se habia corregido en
// confirmarAlineacion(). Las tres ahora actualizan el estado local y avisan al toque, guardando
// en Firestore en segundo plano. Ya no deberia haber ninguna accion del planillero que quede
// colgada esperando señal -- todo se guarda local y sincroniza solo cuando vuelve la conexion.
// v25: (1) index.html -- pestaña pública "🔴 En vivo" en la home (sin login), misma tarjeta por
// cancha que ya tenía el panel admin, para que el público siga el resultado en tiempo real.
// (2) planilla.html -- cronómetro visible para el propio planillero (al lado de "1° TIEMPO"/
// "2° TIEMPO" en el header del partido), mismo criterio que el de "En vivo": de referencia, no
// es el reloj oficial que lleva el árbitro.
// v26: al abrir un partido nuevo, antes siempre arrancaba pidiendo la alineación del equipo
// local primero -- ahora, si ninguno de los dos cargó todavía, se le pregunta al planillero con
// cuál equipo arrancar (a veces uno está listo con lista y capitán antes que el otro).
// v27: 3 pedidos del usuario en pleno partido --
// (1) el cronometro de 2do tiempo cortaba recien al terminar de cerrar la planilla (firmas +
// observaciones), no al tocar "FIN DEL PARTIDO" -- ahora corta ahi mismo.
// (2) se puede marcar la hora REAL de arranque desde la propia pantalla de alineacion
// (marcarArranqueTemprano()), para cuando el arbitro no espera a que se termine de cargar la
// lista -- el cronometro (tanto el del planillero como el de "En vivo") ya lo refleja aunque el
// partido siga tecnicamente en la pantalla de alineacion.
// (3) en "En vivo" (index.html), goleadores y tarjetas ahora se separan por equipo -- antes
// salian todos mezclados en una sola lista sin poder saber de que lado era cada uno.
// v28: nuevo boton "📋 Cargar alineacion por adelantado" en la pestana "En vivo" del panel admin
// (index.html) -- el admin puede cargar la lista de buena fe + capitan del proximo partido de
// cada cancha antes de que el planillero llegue a esa pantalla, para no perder tiempo cuando el
// partido ya tiene que arrancar. Escribe los mismos campos que usa planilla.html
// (alineacionLocal/Visitante, capitanLocalDni/VisitanteDni) -- iniciarAlineacion() detecta que
// ya estan cargadas y salta derecho a la pantalla del partido.
// v29: sistema de avisos rapidos admin <-> planillero, por cancha (coleccion avisosPlanilla,
// 1 doc por cancha, no un chat con historial). Planillero: franja fija abajo de la pantalla
// (no bloquea nada, no es alert/confirm nativo) con el mensaje del admin y una respuesta rapida
// ("OK" o texto libre) -- se cierra sola al responder. Nuevo boton "📣 Llamar al organizador"
// (pantalla de lista y header del partido). Admin: banner siempre visible (en cualquier pestana)
// cuando alguna cancha esta llamando, con boton "Atendi", y boton "✉️ Mandar aviso" +
// respuesta del planillero en cada tarjeta de "En vivo".
// v30: notificationclick ahora distingue destino segun data.target -- los avisos para el
// planillero (nuevo sistema admin<->planillero) abren/enfocan planilla.html en vez de
// index.html. push handler reenvia el campo target al abrir la notificacion.
// v31: 3 pedidos del usuario --
// (1) index.html: boton "📢 Mandar aviso a las 3 canchas a la vez" en "En vivo".
// (2) planilla.html: boton "⏸ Pausar"/"▶ Reanudar" cronometro (lesion u otro corte del
// arbitro) -- descuenta el tiempo pausado del cronometro, tanto el del planillero como el de
// "En vivo" (admin/publico), que ahora tambien lo refleja.
// (3) los nombres de arbitro se cargan una sola vez por cancha (guardados en
// avisosPlanilla/{cancha}) y se precargan solos en los proximos partidos de esa cancha, en vez
// de tener que tipearlos partido por partido.
// v32: "Llamar al organizador" ahora pide un motivo opcional (prompt, cancelable sin cancelar
// el llamado) -- se ve en el banner del admin y en el texto de la notificacion push.
// v33: en los avisos admin<->planillero, ahora se ve el NOMBRE del planillero ademas de la
// cancha (banner, tarjeta "En vivo" y notificacion push) -- el dato ya se guardaba, solo
// faltaba mostrarlo.
// v34: 2 pedidos del usuario --
// (1) botones del planillero mas grandes y separados (estaban chicos y pegados, se tocaban por
// error) -- 🔔/📣 movidos a una fila propia debajo del topbar de "Ver partidos", y ⏸ Pausar /
// 📣 Organizador / 🔄 Actualizar movidos del header apretado del partido a una fila nueva en el
// footer, mas grandes y con fondo/borde propios.
// (2) admin: "Cargar alineacion por adelantado" ya no espera a que cierre el partido en curso --
// busca el proximo partido de la cancha (por horario) al que le falte alineacion, sin importar
// si el anterior sigue jugandose.
// v35: auditoria offline completa de nuevo (a pedido del usuario, de cara a la proxima fecha).
// Encontrado y corregido: editarNumeroJugador() esperaba (.then) el ack del servidor para
// recien ahi actualizar la pantalla -- con mala señal, corregir un numero de camiseta no
// mostraba ningun cambio hasta que volviera la conexion. Mismo criterio que el resto: actualiza
// ya, guarda atras.
// v36: corregir el resultado de un partido YA CERRADO, desde el admin --
// (1) el editor de resultado ahora también está en la pantalla "Planillas"
// (antes solo en el fixture), que es donde uno busca una planilla ya cerrada.
// (2) BUG: el editor colapsaba las tarjetas de cada jugador en un solo select,
// así que corregir un gol le borraba la 2ª amarilla a quien la tuviera y le
// cambiaba la sanción sin avisar -- ahora son contador de amarillas + doble +
// roja, una entrada por tarjeta, igual que las que genera el planillero.
// (3) la planilla firmada (`eventos`, lo que arma el PDF) NO se toca: se
// conserva el documento tal cual lo firmaron los capitanes. La corrección
// guarda `planillaOriginal` + `rectificaciones[]` (fecha y motivo obligatorio)
// y marca el partido como rectificado, y tanto el fixture como Planillas
// muestran qué decía la planilla firmada para que la diferencia no sea
// silenciosa. Posiciones, goleadores y sanciones toman el valor corregido y se
// actualizan solos en las pantallas públicas (ya había onSnapshot).
// v37: FIX de v36. El aviso de "goles asignados vs marcador" estaba escrito
// asumiendo que solo podían FALTAR goles; cuando SOBRABAN (imposible: no puede
// haber más goleadores que goles) mostraba igual el texto de "puede ser un gol
// en contra, se guarda igual" y dejaba guardar. Resultado real: un partido
// quedó 7-5 con 12 goles cargados del lado local, y la tabla de goleadores
// pública mostró a un jugador con 8 goles. Ahora el exceso es un error rojo,
// nombra a los equipos, y `guardarResultadoPartido` NO guarda hasta corregirlo.
// Que falten goles sigue siendo solo un aviso (puede ser un gol en contra).
// v38: boton "🗑 Eliminar fecha" en el encabezado de cada fecha del fixture del
// admin -- borra TODOS los partidos de esa fecha de esa division (las dos zonas
// y el interzonal, no solo lo que se ve en la solapa abierta). Nace para poder
// sacar la "Fecha 999999" con dos partidos "Test Local vs Test Visitante" que
// dejo un script de diagnostico el 15/08 y que se veian en el fixture publico
// de Primera (no tienen _sim:true, asi que los filtros de la app no los
// tapaban). La confirmacion escala con el daño: si ningun partido de la fecha
// se jugo, alcanza con confirmar; si hay jugados, se listan uno por uno, se
// avisa cuantos pierden la planilla firmada y hay que ESCRIBIR el numero de
// fecha para que no se borre una fecha real de un clic distraido.
// v39: fixture público de Segunda -- se leía todo mezclado. Cada zona era una
// columna independiente que renderizaba TODAS sus fechas, así que bastaba con
// que una zona tuviera un partido más en una fecha (6 vs 5, por el interzonal)
// para que de ahí para abajo los encabezados "FECHA N" de las dos columnas
// quedaran a distinta altura. Ahora se agrupa por FECHA primero (título a todo
// el ancho) y adentro van las dos zonas, así cada fecha arranca siempre pareja
// y el hueco de la zona con un partido menos queda contenido en su fecha. Los
// títulos "Zona A/Zona B" van una sola vez arriba (en celular se ocultan: están
// las solapas, y cada fecha lleva su etiqueta de zona). Además las tarjetas
// eran innecesariamente grandes: menos padding y tipografías más chicas para
// que entren más partidos sin scrollear.
// v40: "Panel de Control" para los 4 organizadores que van de veedores a la
// cancha. Entran con su propio usuario y ven un panel recortado: solo
// 🔴 En vivo (las 3 canchas en tiempo real, avisos con los planilleros,
// llamada al organizador, cargar alineación por adelantado) y 📋 Planillas
// (ver/descargar/compartir el PDF, corregir resultado y goleadores, cerrar
// fecha). Sin datos de la temporada, pagos, aranceles, fixture, sanciones,
// mensajes ni administradores. Quién es organizador sale de config/panelControl
// (se tilda desde la solapa Administradores) -- no de un custom claim, para no
// tener que redeployar las Cloud Functions. Es separación de INTERFAZ, no de
// seguridad: el claim sigue siendo role:'admin'.
// v41: tres cosas que rompieron la fecha del sábado.
// (1) BUG GRAVE del planillero: "FIN DEL PARTIDO" no hacía NADA a partir del
// segundo partido de la sesión, y había que reiniciar la app. Causa:
// firmarCapitan() pisaba el innerHTML de la caja de firma y borraba el
// <h3 id="firma-local-nombre">; en el partido siguiente finPartido() hacía
// getElementById('firma-local-nombre').textContent -> TypeError -> se cortaba
// antes del goScreen('screen-cierre'). Ahora las cajas se redibujan siempre
// desde st.firmas (renderFirmasCierre), también al sincronizar con otro
// dispositivo. Y si falta una firma, se resalta en rojo la caja que falta y la
// pantalla salta hasta ahí, en vez de un toast chico que se perdía.
// (2) Alineación: el planillero ahora marca en rojo AL JUGADOR que tiene el
// número repetido o sin cargar, con nombre y motivo, y salta hasta él. Además
// se comparaba "7" contra "07" como distintos y después los dos se guardaban
// como "07": entraban dos jugadores con el mismo número. Ahora se normaliza
// antes de comparar.
// (3) "Cargar alineación del próximo partido" (admin) era inusable en celular:
// dos columnas lado a lado y cada lista con su propio scroll dentro del scroll
// del modal, así que al arrastrar se perdía la vista. Ahora es un equipo por
// vez con solapas y contador, buscador por apellido/DNI, sin scroll anidado,
// checkbox y campo de número grandes, tocar el nombre tilda, y escribir el
// número tilda solo. Al guardar también marca al jugador con problema.
// v42: auditoría de "el planillero tiene que andar sin internet". Las
// ESCRITURAS ya estaban bien (v22/v24/v35: nada espera el ack). El problema
// estaba en el ARRANQUE y las LECTURAS, y no aparecía en modo avión sino con
// señal mala, que es lo que hay en la cancha: el dispositivo se cree online y
// todo espera al servidor SIN límite de tiempo.
// (1) El SW respondía los .html con network-first sin timeout -> con señal mala
// la app quedaba en blanco al abrir. Ahora responde la copia guardada al
// instante y actualiza por atrás.
// (2) El botón "Entrar" hacía `await` del login anónimo, que con señal mala ni
// resuelve ni falla -> se escribía el nombre, se tocaba Entrar y no pasaba
// nada. Ahora espera 4s como mucho y sigue.
// (3) Todas las lecturas del circuito del partido (lista de canchas, partidos
// de la cancha, el partido, los planteles, la config y las tarjetas para
// sanciones) pasan por getRapido(): corren contra un reloj de 3,5s y si el
// servidor no contesta resuelven con el caché local, avisando al planillero que
// está viendo datos guardados.
// v43: se saca el bloqueo de "🔒 Se habilita al cerrar el anterior" en la lista
// de partidos del planillero. Solo se podía abrir el primer partido no cerrado
// de la cancha, y eso trababa entrar al próximo para ir cargando la alineación
// mientras el anterior seguía jugándose -- que es justo lo que hace falta para
// no perder tiempo entre partido y partido. Ahora se puede abrir cualquiera; si
// ya hay uno en curso se avisa (sin bloquear) que lo cargado queda guardado y
// se puede retomar. Los partidos cerrados siguen sin poder abrirse.
// v44: el equipo ya puede PAGAR las sanciones desde su panel, igual que el
// arancel semanal. Antes en la solapa Sanciones sólo había un "subir
// comprobante" suelto: sin alias a la vista, sin monto, sin quién transfirió y
// sin saber a qué sanción correspondía -- y como se guardaba uno por DNI dentro
// del documento del equipo, resubir pisaba el anterior y un jugador con roja Y
// acumulación de amarillas no podía cargar los dos. Ahora hay colección
// `pagosSanciones` (comprobante + monto + nombre + qué sanción, y para la roja
// qué fecha cumple), el admin aprueba o rechaza con motivo desde su panel, y la
// suspensión se levanta recién al aprobar. De paso: con 6 amarillas el segundo
// pago pisaba al primero y el jugador quedaba sancionado para siempre.
// v45: el boton "Gestionar" de sanciones (admin) nunca funciono. Se generaba
// con onclick="abrirModalGestionSancion('eq','dni',${JSON.stringify(nombre)}…)"
// y las comillas dobles que agrega JSON.stringify cerraban el atributo HTML: el
// navegador se quedaba con una llamada cortada a la mitad, error de sintaxis, y
// al tocar el boton no pasaba nada. Era ademas el UNICO modo de registrar que
// un jugador cumplio su fecha de suspension sin pagar. Ahora recibe solo ids y
// rearma nombre y sanciones adentro de la funcion.
// v46: la roja directa ahora se controla por NUMERO DE FECHA. La eleccion de
// "juega la proxima y cumple la siguiente" existia en la pantalla pero no la
// hacia cumplir nadie: el planillero bloqueaba al jugador mientras tuviera la
// roja sin marcar como cumplida, asi que el que pagaba justamente para jugar el
// sabado siguiente quedaba afuera igual, y el unico boton que lo destrababa
// ("cumplio la fecha") le borraba toda la sancion. Ahora se guarda la fecha en
// que vio la roja (N) y se calcula: sin pagar N+1 y N+2; pagando N+2 (default,
// juega la proxima) o N+1 si lo elige. El bloqueo se pone y se levanta solo.
// Sin dato de fecha (partidos viejos) bloquea igual, que es el criterio seguro.
// v47: informe "Recaudacion por sanciones" en la solapa Aranceles del admin.
// Por division/zona y por tipo de sancion: cuanta plata podian generar, cuanta
// entro por transferencia aprobada, cuanta se cobro en efectivo (registrada a
// mano desde Gestionar), cuanta se resigno porque el jugador prefirio cumplir
// la fecha, y cuanta falta -- marcando aparte la que ya tiene comprobante
// esperando aprobacion. Cuenta las sanciones igual que las cobra el motor (una
// roja viva por jugador, un ciclo por cada 3 amarillas), asi el pendiente puede
// llegar a cero de verdad.
// v48: se saca el banner "N equipo(s) con plazos vencidos e incompletos" (ya
// cerro el plazo de seguros, no señalaba nada accionable) y se agrega, en la
// solapa "Lista de buena fe" del admin, la depuracion por seguro medico: saca
// del plantel a los jugadores sin comprobante aprobado ni habilitacion manual,
// en todas las divisiones. Va en DOS pasos -- primero muestra exactamente quien
// sale y avisa que equipos quedarian con menos de 5 jugadores, y recien al
// confirmar escribe. Lo quitado se guarda en `jugadoresSinSeguro` del propio
// equipo porque esto no tiene deshacer y un DNI mal tipeado no puede costarle
// el torneo a un jugador. No toca goles, tarjetas ni sanciones: eso vive en los
// partidos.
// v49: reponer jugadores. En "Editar plantel" del admin aparece el bloque
// "Quitados por falta de seguro" (lee equipos/{id}.jugadoresSinSeguro) con un
// boton Reponer por jugador: lo carga en la primera fila libre sin tener que
// acordarse del DNI, y al guardar deja de figurar como quitado. Agregar
// jugadores nuevos a la lista de buena fe ya se podia desde ese mismo editor.
// v50: el equipo puede pagar CUALQUIER fecha que deba, no solo la abierta.
// Antes la solapa Pagos mostraba un unico formulario, el de config/general
// .arancelFechaActual: el que ya habia pagado esa fecha veia "Ya cargaste el
// pago" y nada mas, y si el admin pasaba a la fecha 2 el que no habia pagado la
// 1 se quedaba SIN NINGUNA forma de pagarla y la deuda no figuraba en ningun
// lado. Ahora lista todas las fechas hasta la abierta con su estado, el total
// adeudado arriba, y un boton Pagar por fecha. Las fechas anteriores a la
// abierta van al monto de fuera de hora, porque ya vencieron.
// v51: los equipos cargan su PROPIA planilla de juego desde su panel (solapa
// "Planilla de juego"), para no perder tiempo dictandosela al planillero con el
// partido por empezar. Escribe los mismos campos que confirmarAlineacion() de
// planilla.html, asi el planillero abre el partido y ya la encuentra cargada.
// Minimo 5 y maximo 15, numero obligatorio y sin repetir ("7" y "07" son el
// mismo), y NO deja tildar a un suspendido ni a uno sin seguro -- mismo
// criterio que usa el planillero, verificado cruzando los dos motores. Una vez
// que el partido arranca, la planilla es del planillero y el equipo no la pisa.
// firestore.rules: un role 'equipo' ahora solo puede tocar SU alineacion en SU
// partido; antes cualquier sesion autenticada podia reescribir la del rival.
// v52: la planilla que carga el equipo tambien anda con senal mala. El guardado
// esperaba (.then) el ack de Firestore, y ese promise NO resuelve hasta que
// confirma el servidor: sin conexion el equipo tocaba "Guardar planilla" y no
// pasaba absolutamente nada, aunque la escritura quedaba encolada. Es la misma
// regla de oro que ya se habia aprendido en planilla.html y que no se habia
// aplicado aca. Ahora avisa al toque y escribe en segundo plano, distingue
// "sin conexion" (no es error, sincroniza sola) de una falla real, las lecturas
// pasan por _getRapidoEquipo() (reloj de 4s y si no contesta resuelve con el
// cache local) para que la pantalla no quede colgada en "Cargando...", y hay un
// aviso arriba cuando el celular esta sin senal.
// v53: el planillero recibe solo la planilla que carga el equipo. _pCache es una
// FOTO de los partidos sacada al entrar a la cancha: si el equipo cargaba
// despues, el planillero abria el partido y veia la alineacion vacia aunque en
// el servidor estuviera, y solo se enteraba si tocaba el boton de recargar --
// o sea que el ahorro de tiempo dependia de que se acordara. Ahora abrirPartido
// dibuja al toque con lo que tiene en cache (no se cuelga con senal mala) y por
// atras relee el partido y los dos equipos: si aparece una alineacion que no
// teniamos la incorpora sola y avisa. NUNCA pisa una alineacion ya cargada, y
// si el planillero ya empezo a tildar a mano NO redibuja (le borraria lo que
// lleva hecho): solo avisa que puede volver a entrar para usarla. De paso
// refresca planteles y sanciones, asi entra un jugador repuesto o un pago de
// sancion recien aprobado sin volver a la lista.
// v54: auditoria "el planillero NO necesita internet en la cancha". Tres cosas
// que podian romper eso:
// (1) La hoja de fuentes de Google era un <link rel=stylesheet> normal, o sea
//     RENDER-BLOCKING, y al ser cross-origin sin CORS la respuesta es opaca
//     (status 0) asi que este service worker nunca la guarda: se volvia a pedir
//     a la red en CADA arranque. Con senal mala eso deja la tablet en blanco
//     esperando algo que no llega. Ahora va con media="print" + onload, asi la
//     app pinta siempre al instante con 'Segoe UI'.
// (2) El refresco en segundo plano de v53 usaba get() crudos: con senal mala
//     podian resolver minutos despues y aplicar cambios en cualquier momento.
//     Ahora pasan por getRapido() (3,5s y cae al cache local).
// (3) Ese mismo refresco limpiaba _tarjetasCache. Sin senal, volver a pedirlo
//     falla y el planillero PIERDE el chequeo de suspendidos. Ya no se limpia:
//     los contadores de tarjetas solo cambian al jugarse una fecha y las
//     suspensiones se aplican a la SIGUIENTE; lo unico que cambia el mismo dia
//     (sancionesPagadas) vive en el documento del equipo, que si se refresca.
// Ademas cerrarFechaPlanillero() ya no espera el ack del servidor.
// v55: fix de un bug PREEXISTENTE (no introducido hoy, confirmado con capturas reales en
// produccion el 22/08) -- abrirPartido() usaba la foto de _pCache tal cual para decidir si
// mostrar "quien arranca" o ir directo al partido. Si el equipo cargaba su alineacion
// DESPUES de esa foto (el caso normal, se supone que la cargan con anticipacion), el
// planillero abria el partido con la copia vieja sin alineacion. Ahora relee fresco (mismo
// limite de 3,5s de getRapido).
// v56: a pedido explicito del usuario, se saca la pantalla "¿Quien arranca?" -- cuando
// ninguno de los dos equipos cargo alineacion todavia, ahora arranca directo por el local
// en vez de preguntar con cual seguir primero.
// v57: numero de version visible (esquina inferior derecha) en planilla.html -- en pleno
// incidente en produccion no habia forma de confirmar por captura si una tablet ya habia
// bajado el deploy nuevo o seguia con JS viejo en cache.
// v58: BUG real encontrado -- signInAnonymously() es un no-op si el navegador ya tiene una
// sesion activa (anonima o no). Si la tablet del planillero se uso alguna vez para entrar
// como equipo/admin y nadie cerro sesion (cerrar la pestana no cierra la sesion), el
// planillero quedaba escribiendo con esas credenciales viejas y Firestore rechazaba el
// guardado -- aparecia como "no se guardo, reintenta con senal" sin ser un problema de
// senal, y pasaba SIEMPRE en ese dispositivo. Ahora se fuerza signOut() antes de entrar si
// hay una sesion no-anonima.
// v59: el error de "no se guardo la alineacion" ahora muestra el codigo real de Firestore
// (permission-denied / unavailable / etc.) en vez de un mensaje generico -- para diagnosticar
// de una vez si sigue pasando despues del fix de sesion de v58.
// v60: revert del fetch extra en abrirPartido() de v55 (rompia algo que andaba bien: entrar
// en vivo a un partido en curso desde otro dispositivo, si ese segundo fetch se quedaba
// corto de tiempo). Y getRapido() sube su limite de 3,5s a 7s -- corto de mas en una cancha
// real con muchos dispositivos, hacia caer a caches viejas de mas.
// v61: se re-agrega el boton de Arbitros (se habia perdido en el revert de emergencia) y
// se agrega "tocar el cronometro para corregirlo" -- necesario porque horaArranque/
// horaInicio2T de varios partidos de hoy quedaron mal (se guardaron recien cuando el
// guardado, roto por el bug de firestore.rules, volvio a andar -- no en el pitazo real).
// v62: boton ✕ en cada jugador de la planilla en vivo para sacarlo de la cancha (cambio del
// tecnico, no expulsion) -- los goles/tarjetas que ya tenga cargados quedan en la planilla
// igual, viven en `eventos` separado de la alineacion.
// v63: la fecha 3 de Primera se posterga (se juega al terminar la fase) y las dos divisiones
// pasan a jugar la fecha 4 juntas. Se agrega `fechasPostergadas` en config/general (formato
// 'Primera|3'): el planillero SALTEA esa fecha al elegir la activa -- antes Primera quedaba
// clavada en la 3 y Segunda mostraba la 4, dos divisiones en fechas distintas el mismo dia.
// En el fixture la fecha SIGUE apareciendo, rotulada '(postergada)', para que los equipos vean
// contra quien juegan pero nadie se presente. Los partidos NO se tocan: cuando se juegue, se
// saca de la lista y vuelven solos.
// v63: las sanciones ahora dicen SIEMPRE de que fecha salio cada tarjeta ('🟨 fechas 1, 2').
// Antes solo se veia el contador y no habia forma de discutir una sancion con el jugador ni
// de detectar una tarjeta mal cargada.
// v64: la fecha postergada tambien se saltea en la PAGINA PUBLICA. Faltaban dos lugares:
// "En vivo" usaba la misma logica de "fecha mas baja sin jugar" pero global, asi que se quedaba
// mostrando la fecha 3 (los 6 de Primera sin jugar) en vez de la 4 que se estaba jugando; y
// "Partidos" abria en la ULTIMA fecha del fixture (la 11) o en la que hubiera quedado pegada de
// antes, en vez de la que se juega. Ahora las dos usan fechaEnJuego(), el mismo criterio que el
// planillero, y "Partidos" se resetea al cambiar de division.
// v65: las fechas de las tarjetas faltaban en dos de los CUATRO lugares que arman el conteo.
// El panel de admin (renderSancionesAdmin) ya las tenia, pero la lista de amonestados del panel
// del equipo (renderSancionesEquipo) armaba su propio cardMap sin las fechas. Regla que deja el
// usuario: al agregar un dato, ponerlo en TODOS los lugares que muestran lo mismo, de una.
// v66: LAS SUSPENSIONES SE LEVANTAN SOLAS. La doble amarilla y la acumulacion de 3 amarillas
// bloqueaban PARA SIEMPRE hasta que el admin marcara "cumplio" a mano -- solo la roja miraba
// la fecha. Muchos eligen cumplir en vez de pagar, asi que quedaban congelados. Ahora cada
// sancion sabe en que fecha se cumple: doble en la 4 -> cumple la 5 -> desde la 6 juega.
// v66: el pago de una sancion HABILITA EN EL ACTO. Antes habia que esperar la aprobacion del
// admin, y si se demoraba el jugador pagaba y se perdia el partido igual. La entrada se
// escribe en equipos.sancionesPagadas (que es lo unico que lee el planillero) marcada como
// pendienteRevision; si el admin rechaza, se le saca. Ademas push al admin al cargarse el pago
// y contador en las pestanas del panel.
// v67: NOTIFICACIONES QUE SE CORTABAN SOLAS. En iPhone el push solo anda con la app agregada
// a la pantalla de inicio, y al volver a agregarla queda una instalacion nueva con OTRO
// endpoint: el viejo muere, el primer envio da 410 y el servidor borra la suscripcion --
// desde ahi no llega nada mas. La re-suscripcion solo corria AL INICIAR SESION, asi que entre
// que se re-agregaba la app y el siguiente login no llegaba ningun aviso y nada lo decia.
// Ahora se revisa al abrir el panel y cada vez que la app vuelve a primer plano, y solo
// escribe si el endpoint cambio. Ademas: cartel de estado en el panel ("🔔 activas" / "🔕 no
// te van a llegar avisos" con el motivo y el boton para activarlas) y numero de version
// visible, para saber si el telefono ya bajo el deploy nuevo sin re-agregar la app a ciegas.
// v68: LA RECAUDACION DE SANCIONES TAMBIEN ESTABA CONGELADA. Solo contaba como cumplida lo
// que el admin marcaba A MANO; todo lo demas caia en "pendiente" para siempre, asi que el
// potencial no bajaba nunca y parecia que quedaba plata por cobrar que ya nadie va a pagar.
// Ahora, si pasan las fechas de suspension sin pagar, el sistema PRESUME que el jugador opto
// por cumplir: esa sancion deja de ser cobrable sola. Y el informe se abre FECHA A FECHA,
// diciendo cuanto se cobro, cuanto queda por cobrar y quienes optaron por cumplir en cada una.
// v69: LA FECHA POSTERGADA NO SE COBRA. La fecha 3 de Primera se postergo y les seguia
// apareciendo a los 12 equipos como deuda: nadie debe una fecha que no se jugo. Ahora el
// arancel lee el MISMO campo config/general.fechasPostergadas que ya usaban el planillero y
// el fixture desde la v63 -- un solo lugar, no dos listas que se desincronizan. La fecha sale
// rotulada "⏸ Postergada", no suma a la deuda y no se puede pagar; si alguien la pago antes
// de que se postergara el pago se muestra igual, aclarando que queda a su favor. En el panel
// del admin no se lista "Faltan" para esa fecha, que era lo que hacia parecer que 12 equipos
// debian. Ademas: el pago de la fecha 3 de EL CLAN se valido como fecha 4 (pago antes de que
// se postergara y no habia pagado la 4), con constancia en el propio pago. Lo mismo para
// VALENCIA, que pago la 3 pero no tenia el comprobante cargado: se le reconocio la fecha 4
// dejando escrito que no hay imagen. Todo pago que figura en una fecha distinta de la que se
// pago ahora muestra una linea explicando por que, en el panel del equipo Y en el del admin.
// v70: CARNETS DE LOS QUE ENTRARON DESPUES + BORRAR UN COMPROBANTE DE ARANCEL MAL SUBIDO.
// (1) La edad es obligatoria para el carnet pero SOLO se podia cargar desde el panel del
// equipo, asi que un jugador agregado por el admin despues de la inscripcion quedaba sin
// edad y sin forma de ponersela: el boton de carnet salia deshabilitado y no habia campo.
// Ahora el admin la carga en el mismo renglon, en el mismo campo jugadoresEdad. (2) Del lado
// del delegado, state.equipo se cargaba una sola vez al iniciar sesion, asi que el jugador
// nuevo ni aparecia en la pestana Carnet; ahora se vuelve a traer el equipo al abrirla. (3)
// Un solo jugador sin edad bloqueaba la descarga de TODO el equipo; ahora se ofrece bajar los
// que estan completos y se dice cuales quedan afuera. (4) El equipo puede borrar su propio
// comprobante de arancel y volver a cargarlo (se equivocan de imagen seguido); antes tenia
// que pedirle al admin que lo rechazara y la imagen equivocada quedaba igual en la base. El
// admin tambien tiene ahora un boton de borrar aparte del de rechazar: rechazar deja
// constancia, borrar lo saca del todo. Los pagos reconocidos a mano por la organizacion no
// se pueden borrar desde el equipo (regla de Firestore).
// ⚠ v70 NECESITA: firebase deploy --only hosting,firestore:rules (cambio una regla)
// v71: planilla.html -- boton para deshacer un "FIN DEL 1er TIEMPO" tocado sin querer (vuelve
// a primer_tiempo y reinicia el cronometro a 0:00, sin tocar goles/tarjetas ya cargados) +
// boton "Reiniciar a 0:00" en el modal de corregir cronometro, para el mismo caso durante el
// 1er o el 2do tiempo (no hacia falta tocar el estado, ya funcionaba con fase primer_tiempo/
// segundo_tiempo, pero no habia forma de resetear a 0 sin escribir el minuto a mano).
// v72: texto del boton de v71 mas corto ("Reiniciar el 1er tiempo", sin el "Fue sin querer").
// v73: index.html -- tabla de posiciones rediseñada: tarjeta angosta (pensada para captura
// de historia de IG), PTS como primera columna de stats, escudos mas grandes, columna nueva
// "Ultimas" (forma de los ultimos 5 partidos, V/E/D). Boton "Descargar imagen" en cada tarjeta
// de posiciones y en la de goleadores -- usa html2canvas (ya cargado para los PDF de planilla)
// para bajar exactamente lo que se ve en pantalla, sin el boton, como PNG.
// v74: la v73 quedo con el numero de posicion pegado al escudo (a pedido del usuario, que
// mando captura real) -- mas padding ahi, filas mas altas, PTS y las pastillas de "Ultimas"
// un poco mas grandes. Se prioriza que se vea bien en el ancho real de celular (390-430px,
// que es donde probo el usuario) por sobre que entre perfecto en un 360px sin truncar nombres.
// v75: index.html -- se saca el boton "Descargar imagen" (html2canvas tardaba y quedaba
// feo, a pedido del usuario). Escudo de la division (Primera/Segunda) visible arriba de
// cada tarjeta de posiciones. Los escudos de equipo pasan a "flotar" sin fondo/recuadro
// (object-fit:contain + mix-blend-mode:screen, mismo criterio que escudoEquipoHtml() en el
// resto del sitio) en vez del recuadro redondeado con object-fit:cover de antes. Se saca
// table-layout:fixed para que el nombre del equipo NUNCA trunque -- ahora la tarjeta puede
// crecer (max-width subio a 640px) y, si no entra en un celular muy angosto, scrollea
// horizontal en vez de cortar el nombre.
// v76: index.html -- reordenar columnas de la tabla de posiciones: PTS, J, Ultimas, G, E, P,
// Gol, +/- (antes Ultimas quedaba al final y con nombres completos no entraba en pantalla).
// Ahora lo mas importante a simple vista entra sin scroll horizontal en un celular angosto.
// v77: 12 equipos de Primera con escudo PNG transparente de verdad, reemplazando lo que
// cada equipo hubiera subido antes (recortado el margen vacio para que todos midan igual
// dentro del mismo cuadro, y guardado en Firestore via el token owner de firebase-tools --
// mismo metodo ya documentado en TODO.md). Se saca mix-blend-mode:screen de la tabla de
// posiciones: con transparencia real, ese blend lavaba el color contra el tono celeste/rojo
// de las filas de clasificados/descenso -- object-fit:contain solo alcanza y queda mas
// nitido. Escudo del equipo tambien en la tabla de goleadores, recortada a un top 10 visible
// (el que hace goles y entra despues aparece solo, la lista completa sigue ordenada). Y
// "Ultimas" pasa de 5 a 4 resultados.
// v78: escudos de los dos equipos en el Fixture (fxMatchHtml) y en la solapa Partidos
// (renderPartidosPublico), pegados al marcador/al "vs".
// v79: index.html -- se saca la pestaña pública "Equipos" (los equipos ya se ven en la
// tabla de posiciones) y las secciones "Nuestra Historia" y sponsor de la landing. La
// carga de state.equiposCache que hacia loadTeamsGrid() se mantiene en una funcion nueva
// (cargarEquiposCache) -- posiciones/goleadores/fixture/partidos siguen dependiendo de
// eso. Pestañas reordenadas: Posiciones, Goleadores, Resultados (antes "Partidos", mismo
// id interno), En vivo, Fixture. "En vivo" ahora aclara de que fecha son los partidos.
// v80: escudos en "En vivo" también. Como esa pestaña mezcla partidos de las DOS
// divisiones (no filtra por division), se agrega equiposTotalCache (todos los equipos,
// cargada una sola vez) en vez de state.equiposCache (que solo tiene la division activa).
// v81: index.html -- logo y encabezado de la landing achicados (antes ocupaban casi toda
// la pantalla, quedó de cuando recién arrancaba la inscripción). Ahora es una franja
// compacta: logo chico + título a la izquierda, pestañas Primera/Segunda + trofeo/nombre
// de la división a la derecha -- se apila arriba en celular en vez de forzar el lado a lado.
// El banner "Torneo Clausura" del panel admin (torneo-home) pierde la tarjeta ("glass"):
// el logo flota directo sobre el fondo, más chico, en fila con el título.
// "En vivo": escudo de la división en cada tarjeta, borde superior pintado según la
// categoría (cian Primera / naranja Segunda, ya no según qué división esté activa en la
// solapa pública), y la posición de cada equipo entre paréntesis junto al nombre --
// calculada "adelantando" el resultado del partido en curso, así se mueve sola mientras el
// partido pasa y queda la posición final de una cuando cierra de verdad.
// v82: index.html -- el hero de la landing quedaba pegado a la izquierda en celular
// mientras todo el resto de la página se veía centrado; ahora se centra como bloque
// apilado. Escudos chicos (En vivo, Fixture, Partidos, Goleadores) pasan de
// object-fit:contain a cover: con "contain" un escudo con proporciones distintas al
// cuadrado se veía más chico o más arriba que los demás en la misma fila. Fila de
// equipo en "En vivo" reescrita con CSS grid de columnas fijas (nombre 1fr / escudo 24px /
// marcador / escudo 24px / nombre 1fr) en vez de flex+wrap -- antes el escudo se corría de
// lugar según el largo del nombre de cada equipo.
// v83: index.html -- el hero mobile y el de computadora son dos formatos distintos a
// propósito (computadora no se toca). En celular: logo más grande (no más chico), sin el
// nombre de la división repetido al lado del trofeo (ya lo dice el botón Primera/Segunda),
// escudo de la categoría más grande y centrado, "Segunda" pintado de naranja fijo (activa o
// no). El @media nuevo va DESPUÉS del de 640px a propósito, para ganarle la cascada en el
// mismo selector .hero-logo/.hero-headline.
// v84: index.html -- logos mas grandes, en computadora Y en celular (el usuario aviso que
// quedaron muy chicos para leerse en las dos). Logo del torneo 48->68px desktop, 64->84px
// mobile. Escudo de la division (trophy-case) 34->52px desktop, 56->76px mobile -- antes no
// se distinguia el texto "PRIMERA DIVISION"/"SEGUNDA DIVISION" adentro del escudo.
// v85: index.html -- un equipo puede quedar FUERA DE LA LIGA (campo `bajaLiga` en su
// documento) y entonces deja de pagar arancel. En el panel de admin no suma al objetivo ni
// figura en "Faltan": se lista aparte, bajo "Fuera de la liga", con el motivo y la fecha,
// para que se entienda por que el total de la zona bajo. En el panel del equipo, la solapa
// de pagos deja de mostrarle deuda. Caso real: ARSENAL F.C. (Segunda, zona B) se bajo el
// 2026-10-01 y le quedaban 4 fechas por delante.
// v86: index.html -- la baja de un equipo rige DESDE una fecha (`bajaDesdeFecha`), no
// desde siempre: las fechas anteriores se siguen viendo con su pago, y de esa en adelante
// no se le cobra ni figura en "Faltan". ARSENAL F.C. => bajaDesdeFecha 8.
// Ademas, mensajes de error de carga de comprobante que ahora sirven para algo:
//  - reader.onerror rechazaba con un ProgressEvent (sin .code ni .message) y caia en el
//    cartel generico; ahora es ARCHIVO_ILEGIBLE, con el consejo de la foto en la nube.
//  - 'resource-exhausted' decia "este equipo no tiene espacio" y mandaba a borrar
//    comprobantes. Es la CUOTA del proyecto, no el tamanio del documento: borrar no
//    arreglaba nada. Ahora lo dice bien.
//  - el cartel generico muestra el codigo real que devolvio Firestore, para poder
//    diagnosticar con la captura del delegado.
// v87: el PUNTERO de cada tabla va en VERDE (index.html). Termina primero => ventaja
// deportiva en cuartos: si empata, pasa sin penales. Corre SOLO para el primer partido de
// playoffs; de ahi en mas todo empate se define por penales. Nueva clase .pos-puntero
// (lleva tambien .pos-playoff, porque clasifica igual) y un item nuevo en la leyenda de
// abajo: "1° Ventaja deportiva en Cuartos de final (Playoffs)". Aplica a Primera y a cada
// zona de Segunda.
// planilla.html: un partido ya cerrado muestra el RESULTADO y, si tiene, la observacion
// (ej. "Gano FONTANA 3-0 sin jugar: ARSENAL se bajo de la liga"). El planillero no puede
// abrirlo, asi que sin esto no tenia forma de saber por que ese partido no se juega.
// v88: index.html -- el Panel de Control (los organizadores que van de veedores a la
// cancha) ahora tambien ve la pestana Sanciones de cada division, para poder habilitar
// jugadores sancionados (revisar comprobante de pago o marcar la sancion cumplida a mano)
// sin ver nada de recaudacion -- esa pestana solo muestra el estado por jugador, los
// totales de plata viven aparte y siguen sin estar permitidos para este rol.
// v89: index.html -- quita de puntos por sancion en la tabla (equipos.puntosDescontados):
// se resta del total sin tocar resultados y se marca con un -N en rojo + leyenda.
// Primer uso: RURAL 55 y VALENCIA, -3 cada uno, descalificados desde la fecha 10.
// v90: index.html -- se saca la marca -N de la tabla a pedido del usuario: el descuento se
// sigue restando, pero la tabla muestra solo los puntos que le quedan.
// v91: index.html -- equipos.descalificado: va al fondo de la tabla y la fila entera
// (escudo y datos) en escala de grises. RURAL 55 y VALENCIA.
// v92: index.html -- el descenso no cuenta a los descalificados: desciende el ultimo
// de los que siguen compitiendo (hoy INSTITUTO F.C, justo encima de RURAL y VALENCIA).
// v93: partidos sin horario (los que no se juegan) van al final en "En vivo", planillas del admin,
// planilla de juego del equipo y la lista/historial del planillero. Antes se ordenaba por texto y
// el horario vacío quedaba PRIMERO ("En vivo" mostraba VALENCIA-LA SUB 21 como próximo).
// v94: planilla.html -- los botones de agregar jugador no aparecian al tocar "ARRANCO EL
// PARTIDO" (confirmarArranque no los refrescaba), habia que recargar. Ahora
// actualizarGateArranque los refresca en cada cambio de estado.
// v95: pestaña pública "🏆 Playoffs" con el cuadro de cada división y estética de los flyers
// (fondo neón con la copa, títulos en Anybody itálica, cian Primera / naranja Segunda).
// v96: playoffs en todo el circuito -- el admin crea los cruces de cada ronda (partidos con
// `fase`/`llave`), Resultados/Fixture/En vivo los rotulan con la ronda y muestran penales, y la
// planilla pide penales si un cruce de playoffs termina empatado.
// v97: imágenes optimizadas para no agotar el cupo gratis de tráfico de Firebase Hosting
// (copas/escudos/logo del Clausura de ~1 MB a 15-40 KB, fondos recomprimidos) y bg-lacquer.jpg
// (no se usa) fuera del precache. La primera carga baja de ~6 MB a ~1.5 MB.
// v98: "▶ Habilitar para jugar" en el Fixture del admin para una fecha postergada
// (config/general.fechasHabilitadas). El planillero y "En vivo" la vuelven a tomar como fecha
// activa; el arancel de esa fecha sigue sin cobrarse.
// v99: el admin entra con mail y contraseña (Firebase Authentication) porque la Cloud Function
// `login` quedó fuera de servicio al perder la facturación el proyecto. Reglas: esAdminPorMail().
// v100: equipos entran con acceso de Firebase Authentication (el admin lo genera desde
// Equipos → "🔑 Accesos de equipos" o el 🔑 de cada equipo). Reglas: equipoSesion()/authEquipos.
// v101: "🔑 Accesos de equipos" con la fase regular terminada genera solo los del cuadro de playoffs.
// v102: En vivo con una sola cancha (fecha postergada) muestra una tarjeta por partido con su
// horario; y no mezcla partidos viejos de la otra división con el mismo número de fecha.
// v103: sin cartel rojo de "administradores" mientras la Function está fuera de servicio.
// v104: el service worker ya no puede responder vacío (ERR_FAILED en iPhone abriendo el link de
// GitHub Pages desde WhatsApp): las navegaciones van siempre por la rama HTML con respaldo.
// v105: la página abre en "🏆 Playoffs"; el cuadro muestra resultado y penales en cada llave y la
// lista de resultados con la tanda patada por patada. Planilla: tanda de penales penal por penal
// (5 por lado; si empatan, muerte súbita de a uno), ventaja deportiva del 1° en la 1ª ronda (pasa con
// el empate, sin penales) y estética de flyer por categoría (cian Primera / naranja Segunda).
// v105 (cont.): al abrir un partido, pantalla "Planillas de juego" con los dos equipos y su estado
// (cargada por el equipo / por el planillero / falta), en tiempo real; el planillero elige por cuál
// arrancar. Si un equipo carga la suya mientras el planillero la está tildando, pregunta cuál usar.
// Panel del equipo: ya no se bloquea porque el planillero confirmó la del rival.
// ⚠ v105 NECESITA: firebase deploy --only hosting,firestore:rules (el equipo no puede tocar su
// planilla una vez que arranca el partido o que el planillero la confirmó: ahora lo frena la regla).
// v106: panel de admin -- pestaña "🏆 Playoffs" primera y abierta por defecto en cada división: el
// cuadro igual que el público + crear cruces y horarios.
// v107: aranceles en playoffs -- cada instancia (octavos de Segunda, cuartos de Primera, semis,
// final) es una fecha más que se abre en "💵 Aranceles"; pagan solo los equipos que la juegan.
// v108: "ligaf5admin" entra aunque la Cloud Function de login no responda (usa el acceso de
// Firebase Authentication del mail del admin).
// v109: arancel nuevo desde la Fecha 12: $55.000 en término / $60.000 fuera de hora (ARANCEL_TARIFAS);
//       las fechas 1-11 siguen a $50.000 / $55.000.
// v110: con la Function de login andando, el equipo entra con la contraseña vieja O con la nueva.
// v111: el editor de plantel del admin ya no corta la lista a 25 (traspasos de playoffs: 26-27).
// v112: planilla -- un empate de playoffs SIN ventaja deportiva no se puede cerrar sin cargar los
// penales (antes preguntaba "pasa el equipo con ventaja" aunque no hubiera ninguno).
// v113: aranceles de la ronda de playoffs siguiente aunque todavía no estén creados sus partidos.
// v114: planilla -- cronómetro grande (fondo blanco, número negro) y lista de partidos sin duplicados.
// v130: pantalla.html (marcador de la pantalla LED) no pasa por el service worker -- siempre se
// pide a la red, así cada deploy se ve al recargar, sin quedar la versión vieja guardada.
// v131: lo mismo para intro.html y campeon.html (pantalla LED) y todo lo que esas tres páginas cargan
// (GSAP, confeti, copas, escudos): se miran por el referrer, así una actualización entra al toque.
const CACHE = 'ligaf5-v131';
const ASSETS = [
  './index.html',
  './planilla.html',
  './manifest.json',
  './manifest-planilla.json',
  './assets/logo-liga-f5.png',
  './assets/logo-clausura.png',
  './assets/copa-primera.png',
  './assets/copa-segunda.png',
  './assets/bg-shapes.jpg',
  './assets/bg-shapes-segunda.jpg',
'./assets/bg-flyer-primera-v.jpg',
'./assets/bg-flyer-segunda-v.jpg',
'./assets/copa-primera-neon.webp',
'./assets/copa-segunda-neon.webp',
  './assets/favicon.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/planilla-icon-192.png',
  './assets/planilla-icon-512.png',
  './assets/planilla-icon-maskable-512.png',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js',
  'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const LED = /\/(pantalla|intro|campeon)\.html$/;
  if (LED.test(url.pathname)) return;
  try { if (req.referrer && LED.test(new URL(req.referrer).pathname)) return; } catch (e) {}
  if (url.hostname.includes('firestore.googleapis.com') ||
      url.hostname.includes('firebase.googleapis.com') ||
      url.hostname.includes('identitytoolkit.googleapis.com')) return;
  // req.mode === 'navigate': en GitHub Pages la página vive en /liga-f5/ (no termina en .html ni
  // es '/'), así que antes caía en la rama de recursos; si no había copia y la red fallaba un
  // instante, el service worker respondía null y el navegador mostraba ERR_FAILED (pasó en un
  // iPhone abriendo el link desde WhatsApp, 28/10).
  const isHTML = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/') || url.pathname === '';
  if (isHTML) {
    // Antes esto era network-first SIN timeout: fetch() primero y recién al
    // fallar se miraba el caché. Con señal mala (no ausente) ese fetch no
    // falla -- se queda colgado esperando, y el planillero abre la app en la
    // cancha y ve la pantalla en blanco indefinidamente. Solo caía al caché si
    // la red fallaba del todo, que en una cancha casi nunca pasa: hay señal,
    // pero pésima.
    // Ahora se responde con la copia guardada AL INSTANTE y se actualiza por
    // atrás. La versión nueva entra igual: cada deploy bumpea CACHE, el install
    // precachea los HTML y activate limpia lo viejo.
    event.respondWith(
      caches.open(CACHE).then(async cache => {
        const cached = await cache.match(req);
        const red = fetch(req).then(res => {
          if (res && res.status === 200) cache.put(req, res.clone());
          return res;
        }).catch(() => null);
        if (cached) return cached;
        const res = await red;
        if (res) return res;
        // Sin copia y sin red: se intenta el shell de la app antes de rendirse.
        const esPlanilla = url.pathname.includes('planilla');
        return (await cache.match(esPlanilla ? './planilla.html' : './index.html')) || (await cache.match('./index.html')) ||
          new Response('<h1>Sin conexión</h1><p>Abrí la app una vez con internet para que quede guardada.</p>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      })
    );
  } else {
    event.respondWith(
      caches.open(CACHE).then(async cache => {
        const cached = await cache.match(req);
        const fetchPromise = fetch(req).then(res => {
          if (res && res.status === 200) cache.put(req, res.clone());
          return res;
        }).catch(() => null);
        if (cached) return cached;
        // Nunca devolver null a respondWith (el navegador lo muestra como ERR_FAILED): sin copia
        // y con la red caída, se deja que el pedido falle como un fetch común.
        return (await fetchPromise) || fetch(req);
      })
    );
  }
});

self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : {};
  event.waitUntil(
    self.registration.showNotification(data.title || 'Liga F5 Formosa', {
      body: data.body || '',
      icon: './assets/icon-192.png',
      badge: './assets/icon-192.png',
      vibrate: [200, 100, 200],
      data: { rol: data.rol || '', target: data.target || '' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const data = event.notification.data || {};
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
      // Avisos para el planillero abren/enfocan planilla.html, nunca index.html -- el resto
      // (mensajes equipo<->admin) sigue yendo a index.html como siempre.
      if (data.target === 'planilla') {
        const cPlanilla = cs.find(c => c.url.includes('planilla.html'));
        if (cPlanilla) { cPlanilla.focus(); return; }
        return clients.openWindow('./planilla.html');
      }
      if (cs.length > 0) {
        cs[0].focus();
        cs[0].postMessage({ type: 'OPEN_MENSAJES', rol: data.rol });
        return;
      }
      return clients.openWindow('./index.html?abrir=mensajes');
    })
  );
});
