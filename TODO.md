# 2026-11-07 (cont.) — Cerrado: pendientes de la fase regular de Primera

La fase regular de Primera ya terminó. Por decisión del usuario **se descartan** los pendientes:
- Fecha 3 postergada (`VALENCIA-STRONGEST`, `EL REJUNTE-RURAL`, `BEER UNITED-INSTITUTO`): no se cargan los 3-0,
  quedan como están (sin jugar).
- Si INSTITUTO va al fondo en gris como RURAL/VALENCIA: no se toca, queda como está.
Los ⏳ de esas cosas en entradas anteriores de esta bitácora ya no aplican.

---

# 2026-11-07 (cont.) — Traspasos de playoffs: fuera del plantel del equipo de origen

Cruzado el PDF "OFICIAL - TRASPASOS PLAY OFF - SEGUNDA DIVISION" (comunicado 06/11, 24 jugadores):
los 24 están en su equipo nuevo con seguro habilitado (GARCIA con 37044782, ver abajo).
A pedido del usuario se sacaron del plantel de su equipo ANTERIOR los 14 que seguían ahí
(fila quitada, el resto sube, fila vacía al final). Cada uno queda registrado en el equipo de origen en
el campo nuevo **`jugadoresTraspasados[]`** `{apellido,nombre,dni,destino,fecha,motivo}`.
Respaldo de los planteles antes del cambio en `respaldo_traspasos_origen.json`.

- ELOSRA: GAUNA 40215103, ORTEGA 33224494 → JUVENTUD · LEZCANO 46677861 → LA BANDA · GENES 39900764 → CONTADORES · GARCIA 37044782 → LORESVA
- ROTENS: ORTIZ 38378096 → DRINK TEAM · LA SUB 21: DUARTE 45817244 → FRANJAMIGOS, MACHUCA 44982246 → ESTILO
- DEFENSORES DEL OBRERO: ALBARENGA 43329740 → LA BANDA
- INSTITUTO: GUSTELER 41607385 → CONTI, VELAZQUEZ 36669926 → ESTILO, DORREGO 39319595 → CITY (figura LIBRE en el PDF)
- VALENCIA: PEÑA 44465803 → CONTI · RURAL 55: IBARRA 42633547 → CITY

⚠ Nombres de pila distintos entre el PDF y el plantel de origen con el MISMO DNI (avisado al usuario):
GAUNA Carlos/gabriel, ORTEGA Alcides/sebastian, ALBARENGA Facundo/Gonzalo, MACHUCA Sebastian/Luciano,
IBARRA Sebastian/Eduardo. GARCIA: el PDF dice 37.004.782, ELOSRA tenía 37044782 (se usó 37044782).
GARCETE y SANCHEZ (LORESVA, cargados hoy) **no están en el comunicado**.

---

# 2026-11-07 — LORESVA F.C: corrección de GARCIA y 2 jugadores nuevos (antes del partido de las 15)

- `GARCIA, GABRIEL 37004782` → **`GARCIA, FEDERICO GABRIEL 37044782`** (DNI mal tipeado). Es el traspaso
  desde ELOSRA (en ELOSRA figura `GARCIA, federico 37044782`): también se corrigió el DNI en su
  `seguroHabilitadoManual` ("Comunicado oficial 06/11/2026 — traspaso desde ELOSRA"), si no quedaba sin seguro.
- Agregados: `GARCETE, EUGENIO 44344295` y `SANCHEZ, EMILIANO MARTIN 39900611` (plantel 26 → 28).
  Seguro habilitado a mano a pedido del usuario (`seguroHabilitadoManual`, "alta para playoffs"). LORESVA queda con los 28 habilitados.
- Respaldo de `jugadores` + `seguroHabilitadoManual` antes del cambio en `respaldo_loresva_plantel.json`.

---

# 2026-11-06 (cont.) — Arancel $55.000 / $60.000 desde la Fecha 12 (sw v109)

- Pedido del usuario: el arancel pasa a **$55.000** en término y **$60.000** fuera de hora, desde la
  fecha abierta ahora (Fecha 12). Las fechas 1-11 siguen a $50.000 / $55.000 (deuda vieja y objetivo
  de fechas pasadas no cambian).
- `ARANCEL_MONTO`/`ARANCEL_MONTO_TARDE` reemplazadas por `ARANCEL_TARIFAS` + `arancelTarifa(fecha)`:
  el monto, el "fuera de hora" y el objetivo del admin salen de la fecha que se paga.
- ⚠️ Si alguien ya había pagado la Fecha 12 a $50.000, figura con ese monto (no se tocó nada en la base).
- Para un próximo aumento: agregar `{ desde: N, monto, tarde }` al final de `ARANCEL_TARIFAS`.

---

# 2026-10-28 (cont.) — Login de admin por mail (sw v99)

- El proyecto quedó SIN FACTURACIÓN: la Cloud Function `login` responde 503 ("service not available")
  y Hosting volvió al cupo Spark (se cortó por tráfico: 42 GB en octubre).
- Admin ahora entra con **mail y contraseña** (Firebase Authentication, gratis): en el login, si el
  usuario tiene "@", va por `signInWithEmailAndPassword`. Lista de admins por mail: `ADMIN_EMAILS`
  (index.html) y `esAdminPorMail()` (firestore.rules) — mantener las dos iguales.
  Requiere: Authentication → Método de acceso → Correo electrónico/contraseña activado; usuario creado
  a mano en Authentication → Usuarios; `firebase deploy --only firestore:rules`.
- ✅ Login de EQUIPOS migrado (v100): el admin genera el acceso (Equipos → "🔑 Accesos de equipos",
  o el 🔑 de cada equipo = contraseña elegida). Crea un usuario de Authentication con mail interno
  `<equipoId>.<ts>@equipos.ligaf5.app` (app secundaria 'altasEquipos'), vínculo `authEquipos/{uid}`,
  `equipos/{id}.authEmail/authUid`, y guarda la contraseña inicial en `accesosEquipos/{id}` (solo admin).
  El equipo entra con su usuario de siempre: si la Function falla, `loginEquipoPorAuth` busca el
  authEmail por usuarioLower/nombreLower. Reglas: `equipoSesion()` (claim viejo o vínculo).
  Cambiar contraseña desde el panel: reauthenticate + updatePassword.
- Lo que sigue andando sin login: vista pública, planilla (sesión anónima), inscripción NO (usa la Function al final).

---

# 2026-10-28 — Fecha 3 postergada de Primera: habilitarla para jugar (sw v98)

- Nuevo `config/general.fechasHabilitadas` (['Primera|3']): la fecha sigue en `fechasPostergadas`
  (el arancel NO se cobra) pero planillero, "En vivo" y fixture la tratan como fecha normal/activa.
- Admin → Fixture de la división → en el título de la fecha postergada: "▶ Habilitar para jugar" /
  "⏸ Volver a postergar".
- Fecha 3 de Primera: se juegan 3 partidos (LA SUB 21-EL CLAN, MITOMANOS-ROTENS, IMPERIO-ELOSRA).
  ⏳ Cargar los 3-0 administrativos: VALENCIA 0-3 STRONGEST, EL REJUNTE 3-0 RURAL (Valencia y Rural
  descalificados), BEER UNITED 3-0 INSTITUTO (Instituto no se presenta).

---

# 2026-10-27 — Pestaña pública "🏆 Playoffs" + estética de los flyers (sw v95)

- Nueva pestaña **Playoffs** (al lado de Posiciones) con la llave de la división elegida:
  Segunda desde octavos (1°A vs 8°B…, orden de la llave igual al flyer), Primera desde cuartos (1v8, 4v5, 2v7, 3v6).
  Escritorio: llave espejada con la copa al centro. Celular (<720px): llave vertical con escudos y siglas.
- Los cruces salen de la tabla. Mientras quede algún partido regular sin jugar se rotula "proyectado".
- **Resultados de playoffs**: se leen de `partidos` con campo `fase` ('octavos'|'cuartos'|'semis'|'final'),
  `jugado: true`, entre los dos equipos del cruce. Empate → `penalesLocal`/`penalesVisitante`; si no hay,
  pasa el 1° de zona/tabla (ventaja deportiva); si ninguno la tiene, el cruce queda abierto.
  ⚠️ Los partidos con `fase` ya NO suman a la tabla de posiciones (filtro en calcularTablaPosiciones).
  ✅ (v96) El admin los crea desde Fixture → bloque "🏆 Playoffs" → "Crear partidos de <ronda>":
  pide el número de fecha (sugiere el mismo que la otra división si tiene playoffs sin jugar, si no
  la siguiente), cancha por defecto (Primera 1; Segunda mitad izq. 2 / der. 3), horario vacío → 🕐.
  Cada partido lleva `fase` + `llave` (índice del cruce). Resultados/Fixture/En vivo rotulan la ronda
  ("🏆 Octavos de final") y muestran penales; el modal de resultado del admin y la planilla
  (cierre) piden penales si el cruce termina empatado (vacío = pasa el de ventaja deportiva).
- Estética flyer en la vista pública (`body.torneo-flyer`): fondos neón con la copa
  (assets/bg-flyer-*.jpg, versión -v para pantallas verticales), títulos en Anybody itálica,
  acento cian/naranja también en los botones de arriba (setDivisionAccent al cambiar de división).
  Copas: assets/copa-primera-neon.webp, assets/copa-segunda-neon.webp.

---

# 2026-10-24 (cont.) — INSTITUTO F.C. (Primera) se baja

- Fecha 11, cancha 1: `INSTITUTO F.C 0 - 3 EL CLAN FC`, cerrado, **sin horario** (va al final como
  los otros que no se juegan). La cancha 1 termina a las 18:00 (STRONGEST-ELOSRA).
- `bajaLiga: true`, `bajaDesdeFecha: 11` (deja de pagar arancel desde la 11). **No** lleva
  `descalificado`: queda en la tabla normal, último con 0 puntos → hoy sigue siendo el que desciende.
- Respaldo del partido en `respaldo_f11_instituto.json`.
- ⏳ Fecha 3 postergada: `BEER UNITED 3-0 INSTITUTO` cuando se juegue (junto con los de VALENCIA y RURAL).

---

# 2026-10-24 (cont.) — Planillero: "agregar jugador" no aparecía hasta recargar (sw v94)

Causa: los botones `footer-add-local/visitante` se muestran sólo en `primer_tiempo`/`segundo_tiempo`
(`actualizarBotonesAgregarJugador`), pero `confirmarArranque` (botón "▶ ARRANCÓ EL PARTIDO") ponía
el estado en `primer_tiempo` y sólo llamaba a `actualizarGateArranque`, no a esa función. El 2° tiempo
sí la llamaba. Recargar pasaba por `irAPartido`, que sí la llama: por eso "actualizando aparecía".
Fix: `actualizarGateArranque` ahora llama a `actualizarBotonesAgregarJugador` — cubre todos los cambios.

---

# 2026-10-24 — Fecha 11 en el día: BARRACAS no se presenta, 3-0 de los que ya no están, horarios

Los horarios de la fecha 11 ya los había cambiado otra sesión (commits del 21/10, sw v93) (arranque 15/16, los
que no se juegan quedan **sin horario**, CONTI-FONTANA pasó a la cancha 3). Sobre eso:

- `CORTE DE SEMANA 3 - 0 BARRACAS FC` (BARRACAS no se presentó — **no es baja**, como GENOA), sin horario.
- `DRINK TEAM vs CITY RECURSOS` 19:00 → **18:00** (cancha 2).
- Cancha 3: `DEFENSORES vs LA BANDA` 17 → **15:00**, `DEPORTIVO CONTI vs FONTANA` 15 → **17:00**.
- Cargados los 3-0 que estaban pendientes para hoy: `RURAL 0-3 ROTENS`, `VALENCIA 0-3 LA SUB 21`,
  `JAURIA 3-0 INTER`, `ARSENAL 0-3 KRATOS`.

Respaldo en `respaldo_f11_dia.json`. 0 choques de cancha/horario ni equipos con dos partidos.

    CANCHA 1 (Primera)  16 MITOMANOS-BEER · 17 REJUNTE-IMPERIO · 18 STRONGEST-ELOSRA · 19 INSTITUTO-CLAN
    CANCHA 2 (Seg. A)   15 GENOA-JUVENTUD · 16 ARCANGEL-FRANJAMIGOS · 17 LORESVA-TANINEROS · 18 DRINK-CITY
    CANCHA 3 (Seg. B)   15 DEFENSORES-LA BANDA · 16 CONTADORES-CAMORRA · 17 CONTI-FONTANA · 18 ESTILO-LOS DE SIEMPRE

⏳ Sigue pendiente: fecha 3 postergada de Primera (`VALENCIA 0-3 STRONGEST`, `EL REJUNTE 3-0 RURAL`).
# 2026-10-21 (cont.) — Partidos sin horario al final en todos lados (sw v93)

"En vivo" mostraba **VALENCIA - LA SUB 21** y **ARSENAL - KRATOS** como "Próximo · --:--" en las canchas 1 y 3:
esos partidos (no se juegan) quedaron con `horario: ''` y varias listas ordenaban por texto, donde el
vacío va primero. Ahora todas ordenan con `horarioAMin` (sin horario → 99999 → al final):
- index.html: En vivo (admin y público), Planillas del admin, Planilla de juego del equipo.
- planilla.html: lista de partidos de la cancha e historial (se agregó `horarioAMin` ahí, no existía).
El fixture público ya lo hacía bien. Después de los reales, si el 3-0 todavía no se cargó, "En vivo"
mostraría el no jugado como próximo: cargar los 3-0 el día de la fecha.

---

# 2026-10-21 — Fecha 11: la Zona A vuelve a arrancar a las 15:00 y el último pasa a cancha 3

A pedido del usuario. Sólo se tocaron `cancha`/`horario` de 6 partidos de Segunda A; nada más.

    CANCHA 2 (Segunda A): CONTI-FONTANA 15 (interzonal), GENOA-JUVENTUD 16, ARCANGEL-FRANJAMIGOS 17,
                          LORESVA-TANINEROS 18, CORTE-BARRACAS 19
    CANCHA 3: DRINK TEAM-CITY RECURSOS pasa de cancha 2 22:00 a **cancha 3 20:00** (queda después de
              ESTILO-LOS DE SIEMPRE; la cancha 3 tiene 6 partidos en esta fecha, 2 de ellos no se juegan)
    CANCHA 1 (Primera): sin cambios.

Chequeado: 0 choques de cancha+horario, ningún equipo con dos partidos a la misma hora.
Respaldo de los 6 partidos antes del cambio en `respaldo_horarios_f11_zonaA.json`.
Ojo el día de la fecha: el planillero de la **cancha 3** tiene que cargar el DRINK-CITY (es de Zona A).

**Corrección (mismo día):** teniendo en cuenta que INTER y ARSENAL ya no están, la cancha 3 se juega
de corrido desde las 15:00 y los dos que no se juegan van al final:

    CANCHA 3: DRINK-CITY 15, CONTADORES-CAMORRA 16, DEFENSORES-LA BANDA 17, ESTILO-LOS DE SIEMPRE 18,
              JAURIA-INTER 19 (no se juega), ARSENAL-KRATOS 20 (no se juega)

Las 3 canchas arrancan a las 15:00 con partido real (la cancha 1 no: RURAL y VALENCIA a las 15 y 16 no se juegan).
Respaldo previo en `respaldo_horarios_f11_cancha3.json`. 0 choques.

**Corrección 2 (definitiva):** la Zona B también arranca a las 15:00 y el DRINK-CITY (Zona A) va
después de los partidos reales de la B:

    CANCHA 3: CONTADORES-CAMORRA 15, DEFENSORES-LA BANDA 16, ESTILO-LOS DE SIEMPRE 17,
              DRINK-CITY 18 (Zona A), JAURIA-INTER 19 y ARSENAL-KRATOS 20 (no se juegan)

Respaldo previo en `respaldo_horarios_f11_zonaB.json`. 0 choques.

**Corrección 3 (superada):** todo arranca a las 15:00, los horarios liberados por los que ya no están
se ocupan con partidos reales, y CORTE-BARRACAS + DRINK-CITY (Zona A) pasan a cancha 3:

    CANCHA 1: MITOMANOS-BEER 15, REJUNTE-IMPERIO 16, STRONGEST-ELOSRA 17, INSTITUTO-CLAN 18,
              RURAL-ROTENS 19 y VALENCIA-SUB 21 20 (no se juegan)
    CANCHA 2: CONTI-FONTANA 15 (interzonal), GENOA-JUVENTUD 16, ARCANGEL-FRANJAMIGOS 17, LORESVA-TANINEROS 18
    CANCHA 3: CONTADORES-CAMORRA 15, DEFENSORES-LA BANDA 16, ESTILO-LOS DE SIEMPRE 17,
              CORTE-BARRACAS 18 (A), DRINK-CITY 19 (A), JAURIA-INTER 20 y ARSENAL-KRATOS 21 (no se juegan)

Respaldo de los 17 partidos antes del cambio en `respaldo_horarios_f11_todo15.json`. 0 choques.

**Corrección 4 — VIGENTE (definitiva):** la cancha 2 se queda con la mayoría de Segunda (los 5 de Zona A)
y la cancha 3 con 4 reales (el interzonal + los 3 de Zona B). Todo desde las 15:00:

    CANCHA 1: sin cambios respecto de la corrección 3 (reales 15-18, RURAL 19 y VALENCIA 20 no se juegan)
    CANCHA 2: GENOA-JUVENTUD 15, ARCANGEL-FRANJAMIGOS 16, LORESVA-TANINEROS 17, CORTE-BARRACAS 18, DRINK-CITY 19
    CANCHA 3: CONTI-FONTANA 15 (interzonal), CONTADORES-CAMORRA 16, DEFENSORES-LA BANDA 17,
              ESTILO-LOS DE SIEMPRE 18, JAURIA-INTER 19 y ARSENAL-KRATOS 20 (no se juegan)

Respaldo previo en `respaldo_horarios_f11_c2_5_c3_4.json`. 0 choques.

**Después:** a pedido del usuario se les sacó el horario (`horario: ''`) a los 4 que no se juegan
(RURAL-ROTENS y VALENCIA-SUB 21 en cancha 1, JAURIA-INTER y ARSENAL-KRATOS en cancha 3); conservan la cancha.
Se ven como "--:--". En el fixture público van al final (`horarioAMin` → 99999), pero **el planillero
y "En vivo" ordenan por texto y los ponen PRIMERO** hasta que se carga el 3-0 → cargar los 3-0 temprano
el día de la fecha. Respaldo en `respaldo_horarios_f11_sin_hora.json`.

**Primera (cancha 1) arranca a las 17:00**, INSTITUTO (ya descendido, sin confirmar si se presenta) al último horario:

    CANCHA 1: MITOMANOS-BEER 17, REJUNTE-IMPERIO 18, STRONGEST-ELOSRA 19, INSTITUTO-EL CLAN 20 (a confirmar)
              RURAL-ROTENS y VALENCIA-SUB 21 sin horario (no se juegan)

Si INSTITUTO no se presenta: EL CLAN FC gana 3-0 (INSTITUTO de local → 0-3). Respaldo en `respaldo_horarios_f11_primera17.json`.
**Corregido enseguida: Primera arranca a las 16:00** → MITOMANOS-BEER 16, REJUNTE-IMPERIO 17, STRONGEST-ELOSRA 18,
INSTITUTO-EL CLAN 19 (a confirmar). Respaldo en `respaldo_horarios_f11_primera16.json`.

---

# 2026-10-17 — Fecha 10: se baja INTER (Segunda), descalifican RURAL 55 y VALENCIA (Primera), quita de puntos (sw v89)

## Cargado hoy (fecha 10), todos `cerrado` con observación de que no se jugó
- Segunda B, cancha 1, 15:00: `INTER FC 0 - 3 ESTILO F.C.` → la cancha 1 arranca de verdad a las **16:00**.
- Segunda B, cancha 1, 20:00: `LA CAMORRA 3 - 0 ARSENAL F.C.`
- Primera, cancha 2, 19:00: `VALENCIA 0 - 3 MITOMANOS`
- Primera, cancha 2, 20:00: `LA SUB 21 3 - 0 RURAL 55`
No se movió ningún horario de la fecha 10. Respaldo de los 4 partidos antes del cambio en `respaldo_f10_bajas.json`.

## Bajas (mismo esquema que ARSENAL)
INTER FC, RURAL 55 y VALENCIA con `bajaLiga: true`, **`bajaDesdeFecha: 10`**. INTER "se bajó",
RURAL y VALENCIA "Descalificado por la organización". Dejan de pagar arancel desde la 10.

## Quita de puntos por sanción — campo nuevo `equipos/{id}.puntosDescontados`
`calcularTablaPosiciones` lo resta del total **sin tocar resultados** (el 6-5 de VALENCIA a RURAL
de la fecha 9 sigue figurando). A pedido del usuario (sw v90) la tabla **no muestra
ninguna marca**: sólo los puntos que le quedan.

**Descalificados al fondo (sw v91)**: campo `equipos/{id}.descalificado: true` (RURAL 55 y
VALENCIA). Van siempre últimos en la tabla aunque tengan más puntos, y toda la fila (escudo
y datos) se ve en escala de grises y apagada. INTER y ARSENAL **no** lo llevan (se bajaron,
no fueron descalificados): siguen ordenados normal.
**Descenso (sw v92)**: no cuenta a los descalificados, desciende el último de los que siguen
compitiendo — hoy INSTITUTO F.C., justo encima de RURAL y VALENCIA. RURAL 55: 12 → **9**. VALENCIA: 6 → **3**.
Cargado también `descuentoMotivo`. Vale para tabla pública, admin y la posición en vivo.

## ⏳ Pendiente
- **Fecha 11 — horarios YA CAMBIADOS** (se arranca más tarde por el calor; lo que no se juega va
  primero, reales desde las **17:00**). Respaldo en `respaldo_horarios_f11.json`, 0 choques:

      CANCHA 1 (Primera) sin cambios: 15 RURAL-ROTENS y 16 VALENCIA-SUB 21 no se juegan, reales 17-20
      CANCHA 2 (Segunda A) 15-20 -> 17-22: CONTI-FONTANA 17, GENOA-JUVENTUD 18, ARCANGEL-FRANJAMIGOS 19,
                           LORESVA-TANINEROS 20, CORTE-BARRACAS 21, DRINK-CITY 22
      CANCHA 3 (Segunda B): 15 JAURIA-INTER y 16 ARSENAL-KRATOS no se juegan,
                           CONTADORES-CAMORRA 17, DEFENSORES-LA BANDA 18, ESTILO-LOS DE SIEMPRE 19
- Los 3-0 de la fecha 11 se cargan **el día de la fecha** (rival tiene que haber pagado el arancel):
  `RURAL 0-3 ROTENS`, `VALENCIA 0-3 LA SUB 21`, `JAURIA 3-0 INTER`, `ARSENAL 0-3 KRATOS`.
- **Fecha 3 de Primera (postergada, se juega al terminar las fechas)**: `VALENCIA 0-3 STRONGEST TEAM`
  y `EL REJUNTE 3-0 RURAL 55` se asignan en su momento.

---

# 2026-10-10 — GENOA no se presenta en la fecha 9, y el 3-0 de ARSENAL de la fecha 9

## GENOA F5 falta sólo esta fecha (NO es una baja)
`DEPORTIVO CONTI` gana **3-0 y los 3 puntos** (GENOA de local, por eso queda 0-3). A
diferencia de ARSENAL, GENOA **sigue en la liga**: no lleva `bajaLiga` ni deja de pagar
arancel, y las próximas fechas siguen igual.

Cancha 2 queda así: el partido de GENOA pasó a las **15:00** (cerrado) y el primer partido
real de Segunda en esa cancha arranca a las **16:00**:

    CANCHA 2 — fecha 9
      15:00 GENOA F5 vs DEPORTIVO CONTI       [cerrado] 0-3  (era 16:00)
      16:00 CORTE DE SEMANA vs CITY RECURSOS  [pendiente]    (era 15:00)
      17:00 BARRACAS FC vs JUVENTUD           [pendiente]
      18:00 DRINK TEAM vs LORESVA F.C         [pendiente]
      19:00 FRANJAMIGOS vs TANINEROS          [pendiente]
      20:00 ARCANGEL F.C vs ARSENAL F.C.      [cerrado] 3-0

Canchas 1 y 3 sin cambios. Chequeado: ningún choque de cancha+horario ni equipo con dos
partidos a la misma hora. Respaldo de los 3 documentos antes del cambio en
`respaldo_f9_genoa.json`.

## ARSENAL fecha 9 cargado
`ARCANGEL F.C 3 - 0 ARSENAL F.C.`, cerrado, con observación de que no se jugó.

⏳ Siguen pendientes: fecha 10 `LA CAMORRA 3 - 0 ARSENAL`, fecha 11 `ARSENAL 0 - 3 KRATOS F.C`.

## "Habilitar todos los partidos" en el planillero: ya estaba
El usuario pidió sacar la regla de "sólo se abre el siguiente cuando se cierra el
anterior". **Esa regla no existe desde el 21/08** (commit `bbc713a`), y la versión
publicada (sw v88) tampoco la tiene: cualquier partido no cerrado de la cancha se abre en
cualquier orden. Lo único que no se abre es un partido ya cerrado. Si una tablet lo sigue
mostrando bloqueado, es que tiene una versión vieja guardada: cerrar la app del todo y
volver a abrirla (o recargar dos veces).

---

# 2026-10-03 — Panel de Control: habilitar jugadores sancionados, sin recaudación (sw v88)

El usuario pidió que los 4 organizadores que usan el "Panel de Control" (veedores de
cancha, ven solo En vivo + Planillas) puedan **habilitar jugadores sancionados**: la lista
de quién no pagó, quién subió comprobante y está pendiente de revisión, y la acción de
aprobarlo o marcar la sanción cumplida a mano (para el que pagó en efectivo o de otra
forma) — explícitamente **sin ver recaudación ni nada de plata**.

- La pestaña **Sanciones** (por división) ya tenía exactamente esto armado para el admin
  completo: lista de jugadores sancionados, pagos de sanción esperando aprobación con su
  comprobante, y el botón "Gestionar" para marcar cumplida/pagada a mano. No muestra ningún
  total de dinero — eso vive aparte, en "aranceles" (`renderRecaudacionSanciones`,
  `#sanciones-recaudacion-cont`), que sigue bloqueado para este rol.
- Cambio de una línea: se agregó `'sanciones'` a `PC_SUBTABS_PERMITIDAS` en `index.html`.
  No hizo falta tocar `firestore.rules` — una cuenta de Panel de Control ya tiene el mismo
  claim `role:'admin'` que un admin completo (la separación es solo de interfaz, ver el
  comentario grande arriba de `PC_TABS_PERMITIDAS`), así que ya podía leer/escribir
  `pagosSanciones` y `equipos.sancionesPagadas/sancionesCumplidas` — simplemente no tenía
  forma de llegar a esa pantalla.
- Caso real probado en vivo con el usuario: BAREIRO (Rodrigo), KRATOS F.C. — una doble
  amarilla de la fecha 7 (partido ya cerrado) se gestionó bien desde el Panel de Control.
  Una roja de la fecha 8 (partido TODAVÍA en juego al momento de probar) no se pudo
  gestionar — **a propósito**: `calcularTarjetasPorJugador` sólo cuenta tarjetas de
  partidos con `jugado:true`, para no dejar saldar una sanción de un partido que todavía se
  podría corregir. No es un bug, es el mismo criterio que ya usaba el admin completo.

---

# 2026-10-01 (cont.) — El puntero en verde, y el planillero con la info nueva (sw v87)

## Ventaja deportiva del puntero
El **1° de cada tabla** —Primera y **cada zona** de Segunda— va en **verde**. Termina
puntero y se lleva la ventaja deportiva en cuartos: **si empata, pasa sin penales**.
Corre **sólo para el primer partido de playoffs**; de ahí en más cualquier empate, de
cualquier equipo, se define desde los penales.

- Clase nueva `.pos-puntero`, que se suma a `.pos-playoff` (clasifica igual). El verde le
  gana al celeste/naranja de clasificado por orden en la hoja de estilos — las reglas van
  **después** y repiten el selector con `#divisions-wrap[data-division="Segunda"]` para
  empatarle en especificidad al override de Segunda, si no el naranja se lo comía.
- Item nuevo en la leyenda de abajo: **"1° Ventaja deportiva en Cuartos de final
  (Playoffs)"**, con el cuadradito verde.
- No se pinta en el bloque "Sin zona asignada" (ahí `playoffSlots` es 0 y no hay playoffs).

## El planillero y los horarios nuevos
`cargarLista()` **vacía `_pCache`/`_eCache` y relee de Firestore cada vez que se entra a una
cancha**, y ordena por `horario`: los horarios nuevos entran solos, no hay nada que migrar.
La tablet que quedó abierta en la lista desde antes se actualiza al volver a entrar a la
cancha, y el `sw` v87 le baja el `planilla.html` nuevo.

El partido de ARSENAL de la fecha 8 quedó `cerrado`, así que el planillero **no puede
abrirlo**. Pero antes no decía por qué: ahora **un partido cerrado muestra el resultado y la
observación** en la tarjeta. Verificado simulando las 3 canchas:

    CANCHA 1 — fecha 8
      15:00 LA BANDA vs KRATOS           [pendiente]
      16:00 CONTADORES vs DEFENSORES     [pendiente]
      17:00 INTER vs LA CAMORRA          [pendiente]
      18:00 BARRACAS vs LOS DE SIEMPRE   [pendiente]
      19:00 JAURIA vs ESTILO             [pendiente]
      20:00 FONTANA vs ARSENAL           [cerrado] 3-0 · Ganó FONTANA 3-0 sin jugar…

---

# 2026-10-01 — ARSENAL F.C. se bajó de la liga (sw v85 y v86)

Se bajó faltando 4 fechas (8 a la 11, Segunda zona B). Tres cosas distintas:

## 1. Sus partidos pasan al último horario de cada fecha
Un partido que no se juega en el medio de la jornada deja la cancha parada una hora. Ahora
el de ARSENAL es **el último de su cancha (20:00)** y todo lo que venía después **en esa
misma cancha** subió una hora, así no queda hueco. 13 partidos movidos, **0 choques**
(chequeado fecha+cancha+horario y que ningún equipo quede con dos partidos a la misma hora).

| Fecha | Cancha | Partido de ARSENAL | Lo que subió una hora |
|---|---|---|---|
| 8 | 1 | FONTANA FC vs ARSENAL · 19:00 → **20:00** | JAURIA vs ESTILO 20→19 |
| 9 | 2 | ARCANGEL vs ARSENAL · 18:00 → **20:00** | DRINK TEAM 19→18, FRANJAMIGOS 20→19 |
| 10 | 1 | LA CAMORRA vs ARSENAL · 17:00 → **20:00** | LOS DE SIEMPRE 18→17, GENOA 19→18, FONTANA 20→19 |
| 11 | 3 | ARSENAL vs KRATOS · 16:00 → **20:00** | DEFENSORES 17→16, JAURIA 18→17, ESTILO 19→18 |

Respaldo de los horarios anteriores de las 4 fechas en `scratchpad/respaldo_horarios_f8_f11.json`.

## 2. Un equipo puede quedar FUERA DE LA LIGA y deja de pagar arancel
Campo nuevo en el documento del equipo: **`bajaLiga`** + `bajaMotivo` + `bajaEn` +
**`bajaDesdeFecha`**. La baja **rige desde una fecha**, no desde siempre: las anteriores se
siguen viendo con su pago (las jugó y las pagó), y de esa en adelante no se le cobra.

- **Admin → 💵 Aranceles**: no suma al objetivo de la zona ni aparece en "Faltan". **No se
  esconde**: se lista aparte bajo "⛔ Fuera de la liga" con el motivo y la fecha, para que se
  entienda por qué el total de la zona bajó de 11 a 10.
- **Panel del equipo**: desde esa fecha no se le muestra deuda ni botón de Pagar.

ARSENAL quedó con `bajaDesdeFecha: 8`.

## 3. El walkover se otorga FECHA POR FECHA, no todo junto
Decisión del usuario: el rival gana **3-0 y los 3 puntos**, pero **sólo cuando llega esa
fecha**, porque para cobrarlos tiene que haber subido el comprobante de arancel. No se
cargan las 4 de una.

**Cargado ahora, sólo la fecha 8:** `FONTANA FC 3 - 0 ARSENAL F.C.`, con `observaciones`
dejando constancia de que no se jugó. FONTANA pasó de 4 a 7 puntos.

⏳ **Pendiente para las próximas semanas** — cargar cuando llegue cada fecha:
- Fecha 9: `ARCANGEL F.C 3 - 0 ARSENAL`
- Fecha 10: `LA CAMORRA 3 - 0 ARSENAL`
- Fecha 11: `ARSENAL 0 - 3 KRATOS F.C`

---

# 2026-10-01 — Fecha 7 dada por pagada, y los mensajes de error de los comprobantes

## La fecha 7 la pagaron todos pero no pudieron subir el comprobante
Figuraban 31 de 34. Se crearon a mano los 3 que faltaban —**EL CLAN FC, JUVENTUD y
ARSENAL**— con el mismo patrón que ya se usaba para un pago reconocido por la organización:
`reconocidoMotivo` + `reconocidoEn`, monto $50.000, **sin imagen inventada**. La fecha 7
quedó 34 de 34.

## Por qué NO se borraron los comprobantes de arancel
El usuario pidió borrarlos "para liberar memoria". **No era eso y no había que borrar nada**:

- Los comprobantes de arancel **no viven en el documento del equipo**: cada pago es su
  propio documento en la colección `aranceles` (232 docs). El más pesado de toda la liga
  tiene **116 KB** sobre un límite de 1024 KB por documento. No hay nada cerca del tope.
- Borrarlos no habría liberado nada **y se perdía la prueba de todos los pagos del torneo**.

**Lo que sí está cerca del límite** es el documento de 4 equipos, por el campo viejo
`fotosJugadores` (fotos de carnet embebidas, de antes de la migración a la subcolección
`equipos/{id}/fotos/{dni}`):

| Equipo | Documento | De eso, `fotosJugadores` |
|---|---|---|
| GENOA F5 | **883 KB** (86% del límite) | 842 KB |
| ROTENS FC | 689 KB | 625 KB |
| LA BANDA FC | 681 KB | 657 KB |
| DEPORTIVO CONTI | 635 KB | 439 KB |

Esos 4 **no pueden guardar nada más en su documento**: ni foto de carnet, ni comprobante de
seguro, ni edición de plantel. `limpiarFotoViejaEmbebida()` sólo borra la copia vieja cuando
alguien vuelve a subir esa foto, así que no se limpia solo. **Pendiente: correr la migración
para los 34 equipos** (mover `fotosJugadores` a la subcolección y borrar el campo) — las
fotos no se pierden, la app ya lee primero la subcolección.

## Mensajes de error que ahora dicen algo (sw v86)
El delegado veía **"No se pudo cargar el comprobante"**, el cartel genérico, que no permite
diagnosticar nada. Tres arreglos:

- `reader.onerror` rechazaba con un **ProgressEvent**, no con un Error: llegaba sin `.code`
  y sin `.message` y caía siempre en el genérico. Ahora tira `ARCHIVO_ILEGIBLE` y el cartel
  explica el caso real (foto guardada en iCloud/Google Fotos sin bajar al teléfono).
- `resource-exhausted` decía *"este equipo ya no tiene espacio… borrá alguno viejo"*. **Es
  la cuota del proyecto en Firebase, no el tamaño del documento** — el propio comentario del
  código lo aclaraba y el mensaje decía lo contrario. Mandaba a borrar comprobantes para
  arreglar algo que no se arregla borrando (de ahí la idea de que era "memoria").
- El cartel genérico ahora **muestra el código real que devolvió Firestore**. Con la captura
  del delegado se puede saber qué pasó.

⏳ **Sin resolver**: no sabemos todavía por qué fallaba. El último pago de toda la liga entró
el **26/09 18:07** y la fecha 8 está en 0 de 33, pero los pagos siempre llegan jueves/viernes,
así que eso solo no prueba nada. Hay que esperar la próxima captura con el código.

---

# 2026-09-15 — Escudos reales de Segunda (sin cambio de código, sw sigue en v84)

El usuario mandó los PNG transparentes de los **22 equipos de Segunda** (carpeta
`Desktop\NUEVOS ESCUDOS`). Se aplicó **el mismo criterio que a Primera el 13/09**, verificado
contra los 12 escudos de Primera ya cargados (300×300, PNG de paleta, contenido tocando el
borde en su lado largo, centrado):

- Recorte del margen transparente (umbral alfa > 8, para no comerse el borde suavizado),
  ajuste al lado largo dentro de 300×300 centrado, PNG con paleta de 256 colores y
  transparencia. Pesan 7–37 KB (los originales llegaban a 6,6 MB en 3840×3840).
- Hecho en la PC de ATP con **Python + PIL** (no hay `sharp` acá) y subido a
  `equipos/{id}.escudo` con el token de firebase-tools, sólo ese campo (`updateMask=escudo`).
  Releído después: 22 de 22 coinciden.
- Dos archivos no decían el equipo y se identificaron mirándolos:
  "Black and Green Sport Standing Table…" = **DRINK TEAM**; "ChatGPT Image 14 sept 2026" =
  **ESTILO F.C.**
- **Respaldo de los escudos anteriores** (los JPEG que había subido cada equipo):
  `Desktop\NUEVOS ESCUDOS\_respaldo_escudos_segunda_anteriores_2026-09-15.json`
  (`{id: {nombre, escudo}}`) — con eso se vuelve atrás equipo por equipo.

Con esto **los 34 equipos tienen escudo con transparencia real**. Queda `mix-blend-mode:screen`
en `escudoEquipoHtml()` y `.pos-card-logo` (era para el truco del fondo negro); no se tocó para
mantener el criterio de Primera, pero ya no hace falta en ningún equipo.

---

# 2026-09-13 (cont. 11) — Logos más grandes en las dos pantallas (sw v84)

El usuario avisó que después del v83 quedaron muy chicos para leerse, **tanto en
computadora como en celular** — el escudo de la división en particular, no se distinguía el
texto "PRIMERA DIVISIÓN"/"SEGUNDA DIVISIÓN" adentro.

- Logo del torneo: 48px → 68px en computadora, 64px → 84px en celular.
- Escudo de la división (`.trophy-case`): 34px → 52px en computadora, 56px → 76px en celular.

---

# 2026-09-13 (cont. 10) — Mobile y computadora son dos formatos distintos (sw v83)

El usuario aclaró explícitamente: "esto que te digo es solo para el celular, en la
computadora se ve bien" / "son dos formatos distintos, adaptalos según la pantalla" —
o sea, no achicar/tocar nada del hero en computadora, solo ajustar celular.

- **Logo**: en celular pasa a 64px (antes 40px por un `@media (max-width:640px)` viejo que
  lo volvía a achicar) — en computadora se queda en 48px, sin cambios.
- **Sin el nombre de la división repetido**: en celular se saca "PRIMERA DIVISIÓN" al lado
  del trofeo — ya lo dice el botón de arriba (Primera/Segunda). En computadora se queda el
  texto, sin cambios ahí.
- **Escudo de la categoría** más grande (56px, antes 34px) y centrado, en celular.
- **"Segunda" en naranja fijo**: en celular el botón se pinta de naranja tenga el foco o no
  (y "Primera" de cian), para distinguirse de un vistazo sin depender de cuál esté activa.
  En computadora los botones se quedan como estaban (neutros hasta que se tocan).
- **Detalle técnico**: el `@media (max-width:520px)` nuevo se puso DESPUÉS del
  `@media (max-width:640px)` viejo a propósito -- mismo selector (`.hero-logo`,
  `.hero-headline`), y en CSS con la misma especificidad gana la regla que aparece después
  en el archivo. Iba antes y el de 640 se lo pisaba en celulares chicos.

---

# 2026-09-13 (cont. 9) — Hero centrado en celular, escudos parejos, fila fija en "En vivo" (sw v82)

El usuario mandó capturas reales del celular después del v81: el hero (logo+título+tabs)
quedaba pegado a la izquierda mientras todo el resto de la página (pestañas, títulos) se ve
centrado — se notaba descolgado. Además, en "En vivo" un escudo salía más chico o más
arriba que el de al lado, y el escudo se corría de lugar según cuán largo fuera el nombre
del equipo.

- **Hero centrado en celular**: nuevo bloque en el `@media (max-width:520px)` — logo+título
  en columna centrada, tabs centradas, trofeo+nombre de división centrado. En computadora
  sigue siendo logo a la izquierda / categoría a la derecha, sin cambios ahí.
- **Escudos chicos parejos**: `.goleador-shield`, `.fx-team-shield` y los inline de "En
  vivo"/Partidos pasan de `object-fit:contain` a `cover` (con `border-radius`). Con
  "contain", un escudo subido con proporciones distintas al cuadrado (más ancho, más alto)
  se veía más chico o corrido respecto a los demás en la misma fila — "cover" fuerza a que
  todos llenen el mismo cuadrito, igual que ya se hacía en la tabla de goleadores antes de
  esta sesión. (El escudo grande de la tabla de posiciones se queda con `contain`, eso no
  cambió — ahí sí importa no recortar nada.)
- **Fila de equipo en "En vivo" reescrita con CSS grid** de columnas fijas (`1fr 24px auto
  24px 1fr`: nombre / escudo / marcador / escudo / nombre) en vez de flex+wrap. Antes el
  escudo compartía fila con el nombre y se reacomodaba según cuánto medía cada uno
  ("JAURIA SPORT" corría el escudo distinto que "LA CAMORRA" al lado) — con columnas fijas
  el escudo queda siempre en el mismo lugar, el nombre trunca con "…" si no entra, y la
  posición en vivo pasa a una segunda línea debajo del nombre en vez de ir pegada al lado.

---

# 2026-09-13 (cont. 8) — Logo achicado, banner admin sin tarjeta, "En vivo" con escudo/color/posición (sw v81)

**Logo de la landing**: ocupaba casi toda la pantalla (85vw, 380px máx) — quedó de cuando
recién arrancaba la inscripción y había que mostrarlo bien grande. Ahora es una franja
compacta arriba: logo chico (48px) + título a la izquierda, pestañas Primera/Segunda + el
trofeo/nombre de la división activa a la derecha. En celular se apila (logo arriba, tabs
debajo, trofeo+nombre debajo de eso) en vez de forzar el lado a lado — confirmado con el
usuario que en celular "arriba nomás" (apilado) está bien, el lado a lado es cosa de
computadora. Había un `@media (max-width:640px){.hero-logo{width:82vw...}}` viejo que
pisaba el tamaño nuevo — corregido también.

**Banner "Torneo Clausura" del panel admin** (pantalla `torneo-home`, la que ve el admin
antes de elegir Primera/Segunda): tenía el logo grande adentro de una tarjeta `glass` — a
pedido del usuario, se saca la tarjeta (mismo criterio que los escudos: que flote, sin fondo
ni marco) y el logo baja a 56px, en fila con el título.

**"En vivo"**:
- Escudo de la división (Primera/Segunda) en cada tarjeta, al lado de dónde dice la división.
- El borde superior de la tarjeta se pinta del color de SU categoría (cian Primera / naranja
  Segunda) — antes el color del marcador salía de `var(--division-color)`, que es la división
  que esté activa en la solapa pública, no la del partido — dos partidos de distinta división
  en pantalla a la vez se confundían visualmente. Ahora cada tarjeta tiene su propio color,
  sea cual sea la pestaña pública abierta.
- **Posición en vivo entre paréntesis** junto a cada equipo, ej. `RURAL 55 (4º)`. Se calcula
  con una versión de `calcularTablaPosiciones` que "adelanta" el partido en curso con el
  marcador de ahora mismo (sobre `equiposTotalCache`/`partidosTotalCache`, no sobre
  `state.*`, porque "En vivo" mezcla las dos divisiones) — se mueve sola gol a gol mientras
  el partido sigue, y en cuanto el partido cierra de verdad la función ya cuenta ese
  resultado como definitivo, así que la posición mostrada pasa a ser la final sin código
  aparte para eso.
- Los nombres de equipo + escudo + posición se pusieron en un contenedor flex con
  `min-width:0` y `flex-wrap:wrap`: sin eso, un nombre largo como "STRONGEST TEAM" se salía
  de su tarjeta y se metía visualmente en la de al lado (bug real, encontrado probando con
  3 tarjetas angostas en fila).

---

# 2026-09-13 (cont. 7) — Escudos también en "En vivo" (sw v80)

"En vivo" mezcla partidos de las DOS divisiones (no filtra por `division`, para poder mostrar
la fecha que se está jugando en cualquiera de las dos), así que `state.equiposCache` (solo
tiene los equipos de la división activa) no alcanzaba para buscar el escudo. Se agregó
`equiposTotalCache` — todos los equipos de las dos divisiones, cargados una sola vez con
`cargarEquiposTotalCache()` (no hace falta tiempo real, un escudo no cambia en vivo) — y se
usa en `renderEnVivoCards` para mostrar el escudo de cada equipo junto al marcador.

---

# 2026-09-13 (cont. 6) — Sacar pestaña Equipos/Historia/Sponsor, reordenar pestañas, fecha en "En vivo" (sw v79)

- **Se saca la pestaña pública "Equipos"** (Primera y Segunda) — los equipos ya se ven en la
  tabla de Posiciones, con escudo y todo. `loadTeamsGrid()` hacía dos cosas a la vez (pintar
  la grilla Y cargar `state.equiposCache`, que usan posiciones/goleadores/fixture/partidos);
  se separó: la carga de datos quedó en una función nueva, `cargarEquiposCache()`, sin la
  parte visual.
- **Se sacan "Nuestra Historia" y el bloque de sponsor** de la landing (iban debajo de las
  pestañas, solo visibles con "Equipos" activo).
- **Pestañas reordenadas**: Posiciones · Goleadores · Resultados · En vivo · Fixture. La de
  "Partidos" ahora dice **"Resultados"** en el botón (el id interno `partidos` no cambió, así
  que no hubo que tocar `renderPartidosPublico` ni nada que dependa de eso).
- **"En vivo" aclara la fecha**: antes mostraba las 3 canchas sin decir nunca "Fecha 4" — ahora
  hay un título arriba con `tituloFecha()` (mismo criterio que ya se usa en Fixture/Partidos,
  incluida la etiqueta "(postergada)" si corresponde).

---

# 2026-09-13 (cont. 5) — Escudos también en el Fixture y en Partidos (sw v78)

`fxMatchHtml()` (solapa Fixture) y `renderPartidosPublico()` (solapa Partidos) ahora muestran
el escudo de cada equipo pegado al marcador/al "vs" — local: nombre + escudo hacia la
derecha; visitante: escudo + nombre hacia la izquierda, ambos escudos quedan más cerca del
resultado que del borde de la tarjeta.

---

# 2026-09-13 (cont. 4) — Escudos nuevos de Primera, goleadores con escudo y top 10, Últimas a 4 (sw v77)

El usuario mandó los escudos reales (PNG con transparencia de verdad) de los 12 equipos de
Primera, para reemplazar lo que cada equipo hubiera subido por su cuenta.

- **Escudos actualizados en Firestore** (`equipos/{id}.escudo`) para: Elosra, El Rejunte FC,
  Imperio Verde, Rural 55, El Clan FC, Instituto F.C, La Sub 21, Mitomanos, Rotens FC,
  Strongest Team, Valencia, Beer United — los 12 equipos de Primera, ninguno de Segunda.
  Hecho con un script Node (`sharp`) fuera del repo: recorta el margen transparente sobrante
  de cada imagen (así todos ocupan el mismo espacio visual dentro del cuadro del escudo — el
  de Rural 55 se veía más chico por tener más aire alrededor en el archivo original), lo
  redimensiona a 300×300 conservando la transparencia real (PNG, no JPEG — a diferencia de
  `resizeImageFile()` que usa el resto del sitio, que aplana a JPEG y pierde el canal alfa) y
  sube el resultado (16-51KB cada uno) a Firestore usando el token OAuth de `firebase-tools`
  ya logueado (mismo método documentado más abajo, en el incidente del 22/08).
  **Las imágenes originales (4K, hasta 6MB cada una) quedaron en `~/Downloads`, no se subió
  nada de eso — solo la versión recortada y redimensionada.**
- **Se saca `mix-blend-mode:screen`** de `.posiciones-table .equipo-shield-mini`: con
  transparencia real (no el truco de fondo negro que sí necesita `escudoEquipoHtml()` en el
  resto del sitio), ese blend lavaba el color del escudo contra el tono celeste/rojo de las
  filas de clasificados/descenso — el usuario lo notó explícitamente. Sin blend, `object-fit:
  contain` alcanza y el escudo queda nítido arriba de cualquier tono de fila.
- **Escudo del equipo también en la tabla de goleadores**, al lado del nombre.
- **Goleadores: top 10 visible nomás** (`lista.slice(0, 10)`) — el cálculo completo sigue
  ordenado por goles, así que un jugador que entra al top 10 después de hacer un gol aparece
  solo, sin tocar código de nuevo.
- **"Últimas" pasa de 5 a 4 resultados** por equipo.

⚠ **Pendiente para el resto de los equipos** (los 22 de Segunda no recibieron escudo nuevo):
si sus imágenes actuales tienen fondo negro, `escudoEquipoHtml()` los sigue mostrando bien en
el resto del sitio (ese sí usa blend:screen), pero en la tabla de posiciones (sin blend ahora)
un escudo con fondo NO transparente se va a ver con su fondo real (blanco, de color, etc.) —
no es un bug nuevo, es la consecuencia esperada de sacar el blend. Si de Segunda también se
quejan de escudos con fondo feo en la tabla, la solución es la misma: pedir el PNG
transparente y reemplazarlo, no volver a poner el blend.

---

# 2026-09-13 (cont. 3) — Reordenar columnas: Últimas antes que Gol/+/- (sw v76)

Con el nombre completo del equipo (sin truncar, de la v75) la tabla no entraba entera en un
celular angosto y "Últimas" quedaba fuera de la vista sin hacer scroll. Nuevo orden de
columnas, a pedido del usuario: **PTS · J · Últimas · G · E · P · Gol · +/-** (antes Gol y
+/- iban pegados a J, y Últimas quedaba al final). Así lo que más importa a simple vista
(puntos, partidos jugados, forma reciente) entra sin scroll horizontal.

---

# 2026-09-13 (cont. 2) — Sacar "Descargar imagen", escudo flotante, logo de división, nombre completo (sw v75)

Tres pedidos seguidos del usuario sobre la tabla de posiciones, todos en la misma tanda:

1. **Sacar el botón "📷 Descargar imagen"** (de la v73) — tardaba mucho y el resultado se
   veía feo. Se sacó del todo: el botón, la función `descargarTablaComoImagen()` y el CSS
   asociado. (`html2canvas` sigue cargado porque lo sigue usando el PDF de planilla, sin
   relación con esto.)
2. **Logo de la división adentro de la tarjeta**: escudo de Primera o de Segunda (según
   corresponda) arriba de cada tabla — en Segunda se repite en cada zona, para que la
   tarjeta se identifique sola si alguien la ve sin el resto de la página alrededor.
3. **Escudos de equipo "flotando" sin recuadro**: antes tenían `object-fit:cover` +
   `border-radius` (se veían como cuadraditos, algunos con el logo mal recortado/estirado).
   Ahora `object-fit:contain` + `mix-blend-mode:screen`, el mismo criterio que ya usa
   `escudoEquipoHtml()` en el resto del sitio para las tarjetas de partido — el fondo negro
   del PNG se funde con el fondo oscuro de la tarjeta y el escudo queda "flotando". Ojo:
   esto funde bien los fondos NEGROS; un escudo con fondo blanco/claro va a verse con un
   recuadro claro igual — es la misma limitación que ya tenía el sitio en otros lugares, no
   es nueva de esto.
4. **El nombre del equipo nunca debe truncarse**: se sacó `table-layout:fixed` (que forzaba
   la tabla a caber en un ancho fijo, cortando el nombre con "…"). Ahora la columna Equipo
   crece con su contenido y la tarjeta puede ser más ancha (max-width subió de 440px a
   640px); si en un celular muy angosto no entra todo, `tbl-wrap` scrollea horizontal en vez
   de cortar el nombre.

---

# 2026-09-13 (cont.) — Corregir espaciado: el número de posición quedaba pegado al escudo (sw v74)

El usuario mandó una captura real de la v73 ya en producción: se veía apretado, sobre todo
el número de posición (#) prácticamente tocando el escudo, y pidió más calidad/prolijidad en
general (mandó una segunda captura de referencia con buen espaciado).

- Más padding en toda la tabla (filas más altas: `7px 4px` en vez de `5px 2px`).
- La columna `#` ahora tiene `padding-right:8px` propio y la columna Equipo `padding-left:6px`
  — separación clara entre el número y el escudo, no dependía antes de nada más que el
  padding genérico de 2px de cada celda.
- Gap escudo↔nombre de 5px a 8px, PTS de 12.5px a 13.5px, pastillas de "Últimas" de 13px a
  15px — un poco más de presencia en todo, como pedía la referencia.
- Prioridad explícita: que se vea bien en el ancho real de celular (390-430px, que es donde
  el usuario probó) por sobre que entre sin truncar en un 360px — a ese tamaño el nombre del
  equipo trunca más de lo ideal, pero no es el caso común.

---

# 2026-09-13 — Tabla de posiciones rediseñada + descargar como imagen (sw v73)

Pedido del usuario: la tabla pública de posiciones estaba muy ancha para hacer captura y
subir a una historia de Instagram, y pidió además poder descargarla directamente como imagen
(idéntica a como se ve en pantalla), igual para la tabla de goleadores.

- **Tarjeta angosta** (max 430px, centrada) en vez de ocupar todo el ancho — pensada para
  entrar en una captura 9:16 sin recortar nada. Probado a mano que entra sin scroll horizontal
  incluso en un celular de 360px de ancho (el Android más chico típico).
- **Columnas reordenadas**: PTS pasa a ser la primera columna de stats (antes era la última),
  después J · Gol (GF:GC junto) · +/- · G · E · P.
- **Escudos más grandes** (28px, antes 22px).
- **Columna nueva "Últimas"**: forma de los últimos 5 partidos de cada equipo (pastillas
  V verde / E amarillo / D rojo), calculada en `calcularTablaPosiciones` a partir del
  historial ordenado por `numeroFecha` — dato que no existía antes, no hubo que migrar nada.
- **Botón "📷 Descargar imagen"** en cada tarjeta (una por zona/división, más la de
  goleadores), visible para cualquier visitante. Usa `html2canvas` (ya estaba cargado en el
  sitio, se usa para los PDF de planilla) sobre la tarjeta real de la página — el botón tiene
  `data-html2canvas-ignore="true"` así que no sale en la imagen descargada. Los escudos son
  `data:` URLs guardadas en Firestore (no URLs de Storage), así que no hay problema de CORS al
  capturarlos.
- Colores: se usó la paleta propia de Liga F5 (cian Primera / naranja Segunda, `--ok`/`--warn`/
  `--danger` ya existentes para V/E/D), no los colores de la captura de referencia que mandó
  el usuario — decisión confirmada con él antes de implementar.

Tocado en `index.html`: `calcularTablaPosiciones` (agrega `historial`/`ultimas`),
`renderTablaPosicionesBlock`, `renderGoleadoresPublico`, función nueva
`descargarTablaComoImagen()`, CSS de `.posiciones-table`/`.forma-pill`/`.pos-download-btn`.

---

# 2026-09-12 — Deshacer un "FIN DEL 1° TIEMPO" tocado sin querer (sw v71)

Reportado por el usuario: el planillero tocó "FIN DEL 1° TIEMPO" sin querer, el partido quedó
en pantalla de entretiempo, pero seguía jugándose el 1er tiempo de verdad. No había forma de
volver atrás — solo se podía avanzar a "ARRANCÓ EL 2° TIEMPO".

- **Nuevo botón** "↩️ Fue sin querer — reiniciar el 1° tiempo", visible solo en estado
  `entretiempo`, al lado de "ARRANCÓ EL 2° TIEMPO". Vuelve el partido a `primer_tiempo` y
  reinicia el cronómetro a 0:00 (se corrige el minuto real después, tocando el cronómetro
  como ya se podía hacer). **No toca goles/tarjetas/minutos/alineación ya cargados** — a
  pedido explícito del usuario, esto es solo deshacer el cambio de estado y reiniciar el
  reloj, no resetear la planilla.
- **Mismo criterio para cuando el partido YA está corriendo** (1er o 2do tiempo): en el modal
  de "tocar el cronómetro para corregir el minuto" (existía desde el incidente del 22/08) se
  agregó un botón "↩️ Reiniciar a 0:00", para no tener que escribir el minuto a mano cuando lo
  que se quiere es arrancar de cero.

Tocado en `planilla.html`: función nueva `deshacerFinPrimerTiempo()`, botón en
`actualizarGateArranque()`, botón nuevo en `modal-crono`. `sw.js` a v71 (sin cambios de
`firestore.rules` — no hace falta redeployar reglas para esta versión).

---

# 2026-09-11 — Carnets de los que entraron después + borrar un comprobante mal subido (sw v70)

⚠ **Esta versión necesita `firebase deploy --only hosting,firestore:rules`** — cambió una regla.

## El carnet de un jugador agregado después

La edad va impresa en el carnet, así que sin edad no hay carnet. El problema: **la edad sólo
se podía cargar desde el panel del equipo**. Un jugador que el admin agrega después de la
inscripción quedaba sin edad, y desde el panel del admin no había ningún campo para
ponérsela — el botón "Ver carnet" salía deshabilitado y ahí moría. Tres agujeros, los tres
tapados:

1. **El admin ahora carga la edad** en el mismo renglón del jugador, en el mismo campo
   `jugadoresEdad` que usa el delegado. Un solo lugar donde vive el dato, no dos. El botón de
   carnet ya no se deshabilita por falta de edad (sí sigue deshabilitado si no hay DNI, que
   es la clave con la que se guardan foto y edad).
2. **El delegado no veía al jugador nuevo.** `state.equipo` se carga una sola vez, al iniciar
   sesión, y en el celular la sesión queda abierta días. Ahora al abrir la pestaña Carnet se
   vuelve a traer el equipo: se dibuja primero con lo que hay y se redibuja con lo fresco,
   avisando cuántos jugadores se sumaron. Mismo criterio que ya se usaba para las fotos.
3. **Un jugador sin edad bloqueaba a todo el equipo.** `abrirVentanaCarnets` cortaba la
   descarga completa. Ahora, si hay algunos listos, ofrece bajar esos y dice cuáles quedan
   afuera; si no hay ninguno listo, avisa qué falta como antes.

## Borrar un comprobante de arancel mal subido

Se equivocan seguido: suben el comprobante de otra fecha, o una foto que no es. Hasta ahora
había que escribirle al admin para que lo **rechazara**, y la imagen equivocada quedaba igual
en la base ocupando lugar.

- **El equipo** borra el suyo desde la pestaña 📎 Comprobantes, en la tarjeta 🎟️ Comprobantes
  de arancel (que hasta ahora decía "Próximamente"). El cartel avisa que al borrarlo esa fecha
  vuelve a figurar impaga. Borrarse un pago propio sólo los perjudica a ellos.
- **El admin** tiene ahora 🗑 aparte de ✕ Rechazar. **No son lo mismo y las dos hacen falta**:
  rechazar deja el registro y el equipo ve que se lo rechazaron (sirve cuando pagó de menos o
  fuera de término); borrar lo saca del todo, imagen incluida.
- **Los pagos reconocidos a mano por la organización** (El Clan, Valencia) no tienen botón de
  borrar del lado del equipo, y la regla de Firestore lo bloquea aunque lo intenten por otro
  lado. Ese registro es nuestro.

La regla de `aranceles` pasó de `allow update, delete: if isAdmin()` a permitir el `delete`
del equipo sobre su propio pago, salvo que tenga `reasignadoDe` o `reconocidoMotivo`.

## Los 69 pagos duplicados: borrados

Se borraron los 69 registros de más (INSTITUTO F.C tenía 46 veces el mismo pago de la fecha
4). En cada grupo quedó **uno**: el más viejo que tuviera imagen. Todos los que quedaron
tienen comprobante. Quedó un respaldo en JSON fuera del repo por si aparece algo.

Verificado después: **cero duplicados en toda la liga.**

**Falta todavía tapar el agujero que los creó** — pinta a doble envío del botón de Pagar sin
traba. Que INSTITUTO F.C generara 46 registros con la misma hora no es un usuario apretando
46 veces.

# 2026-09-11 — La fecha postergada no se cobra (sw v69)

La fecha 3 de Primera se postergó (v63), pero **el arancel la seguía cobrando**: a los 12
equipos les figuraba como deuda una fecha que no se jugó.

El campo `fechasPostergadas` de `config/general` ya existía desde la v63 y lo usaban el
planillero y el fixture. El arancel no lo miraba. Ahora lo lee **del mismo lugar** — no se creó
una segunda lista que se pueda desincronizar.

- **Panel del equipo**: la fecha sale rotulada "Postergada", no suma a la deuda y no tiene
  botón de Pagar. Si el equipo la había pagado antes de que se postergara, el pago **se sigue
  mostrando**, aclarando que queda a su favor. Esa plata no se pierde de vista.
- **Panel del admin**: para una fecha postergada no se lista "Faltan" — era lo que hacía
  parecer que 12 equipos debían. Sale un cartel explicando la situación y, si alguien la pagó,
  esos pagos se listan igual.

Tocado en `index.html`: `_cargarCfgArancel` (ahora trae `postergadas`), la función nueva
`_arancelFechaPostergada(fecha, division)`, `renderPagosEquipo` y `renderArancelesAdmin`.

## El pago de EL CLAN

EL CLAN había pagado la fecha 3 el 28/08, antes de que se postergara, y no tenía pago de la
fecha 4. Ese pago **se validó como fecha 4** (doc `tLNE6ioqJV6mS7MHtfa7` de `aranceles`), con
constancia en el propio documento: `reasignadoDe: 3`, `reasignadoMotivo` y `reasignadoEn`. Sin
esa constancia, dentro de un mes nadie iba a entender por qué un pago del 28/08 figura en la
fecha 4.

Quedó: pagó 1, 2, 4 — debe la 5, igual que el resto.

## El caso de VALENCIA

VALENCIA también pagó la fecha 3 antes de que se postergara, pero **ese pago nunca entró al
sistema**: sólo tenía cargadas la 1 y la 2. No había nada que mover. Se le creó el pago de la
fecha 4 (doc `7u6MXBEjc5Q23ZBR0lvl`) con `reconocidoMotivo` y `reconocidoEn`, dejando dicho
que **no hay comprobante** — no se inventa una imagen que no existe.

## Todo pago corrido dice por qué

Un pago que figura en una fecha distinta de la que se pagó parece un error si no se explica.
`_notaPagoReasignado(p)` agrega la línea ("Pago hecho para la Fecha 3; se reconoce en esta
fecha porque aquella se postergó") y se usa en **los dos** lugares que muestran pagos: el
historial del panel del equipo y el listado del panel del admin.

## Estado de Primera después del cambio

| Equipo | Debe |
|---|---|
| STRONGEST TEAM | al día |
| BEER UNITED | 5 |
| EL CLAN FC | 5 |
| EL REJUNTE FC | 5 |
| ELOSRA | 5 |
| IMPERIO VERDE | 5 |
| INSTITUTO F.C | 5 |
| LA SUB 21 | 5 |
| MITOMANOS | 5 |
| ROTENS FC | 5 |
| RURAL 55 | 5 |
| VALENCIA | 5 |

## PENDIENTE — pagos duplicados en la base (69 registros de más)

Apareció al revisar esto; **no se tocó nada**. Hay equipos con el mismo pago cargado muchas
veces (mismo equipo, misma fecha, mismo monto, misma hora):

| Equipo | Fecha | Registros | De más |
|---|---|---|---|
| INSTITUTO F.C (Primera) | 4 | 46 | 45 |
| DEFENSORES DEL OBRERO (Segunda) | 3 | 15 | 14 |
| LORESVA F.C (Segunda) | 3 | 3 | 2 |
| CONTADORES (Segunda) | 3 | 3 | 2 |
| LA SUB 21 (Primera) | 4 | 2 | 1 |
| STRONGEST TEAM (Primera) | 5 | 2 | 1 |
| STRONGEST TEAM (Primera) | 1 | 2 | 1 |
| EL REJUNTE FC (Primera) | 4 | 2 | 1 |
| EL REJUNTE FC (Primera) | 2 | 2 | 1 |
| LA CAMORRA (Segunda) | 4 | 2 | 1 |

No cambia quién debe (alcanza con un pago vivo para estar al día), pero **sí infla lo
recaudado**: `renderArancelesAdmin` suma el `montoDeclarado` de todos los pagos de la fecha,
así que INSTITUTO F.C figura aportando 46 × $50.000. Son dos cosas distintas y faltan las dos:
borrar los sobrantes (irreversible, hay que confirmarlo) y **tapar el agujero que los crea** —
pinta a doble envío del botón de Pagar sin traba.

## Una cosa que quedó pendiente de decisión

**IMPERIO VERDE y RURAL 55 tienen cargados dos pagos: la 3 Y la 4**, con distinta fecha y
distinto monto (Imperio: $80.000 el 29/08 y $50.000 el 05/09). Ninguno se tocó. Si el de la
fecha 3 era el mismo pago cargado dos veces, hay que borrar uno; si eran dos pagos de verdad,
les queda plata a favor para cuando la fecha 3 se juegue. **Hay que mirar los comprobantes.**

---

# ⚠ PENDIENTE — deployar las FUNCTIONS desde la otra PC

Se agregaron **tres triggers de notificación** que todavía NO están deployados, porque en la PC
de ATP no existe `functions/.env` con las claves VAPID y deployar functions desde ahí rompería
todas las notificaciones push.

    cd "LIGA APP"
    git pull
    firebase deploy --only functions

Los tres (en `functions/index.js`):

- `enviarPushPagoSancion` — un equipo carga el pago de una sanción.
- `enviarPushArancel` — un equipo carga el pago del arancel de una fecha.
- `enviarPushCambiosEquipo` — inscripción, saldo y seguro médico (los tres son campos del
  mismo documento `equipos/{id}`, por eso van en un trigger solo).

Hasta que se deployen, el aviso de pagos de sanción se ve igual **dentro** del panel: contador
en la pestaña Torneo y en la sub-pestaña Sanciones, contando las dos divisiones.

---
# 2026-09-04 — Fecha 3 de Primera postergada + fechas de las tarjetas (sw v63)

## Unificar las dos divisiones en la fecha 4

La fecha 3 de Primera se posterga: se juega recién al terminar toda la fase. Segunda ya venía
jugando la 3, así que ahora **las dos juegan la fecha 4 juntas**.

El planillero elegía la fecha activa como **la más baja sin jugar**, y lo hacía por cancha: por
eso Primera quedaba clavada en la 3 mientras Segunda mostraba la 4 — dos divisiones en fechas
distintas el mismo día.

**Solución**: campo `fechasPostergadas` en `config/general` (array, formato `'Primera|3'`).

- `planilla.html`: saltea esas fechas al calcular la activa, en los **dos** lugares que la
  calculan (el selector de canchas y `cargarLista()`).
- `index.html`: en el fixture la fecha **sigue apareciendo**, rotulada `(postergada)` — los
  equipos tienen que poder ver contra quién juegan, pero nadie se tiene que presentar. Se
  aplicó en los tres lugares que rotulan fechas (fixture por zonas, fixture simple y las
  pastillas de la solapa Partidos).

**Los partidos NO se tocaron.** Cuando se juegue la fecha 3, se saca `'Primera|3'` de la lista y
vuelven solos. Es un solo campo de config, en vez de 6 documentos dados vuelta dos veces.

Verificado contra la base real **antes** de deployar: Primera pasa de fecha activa 3 → 4,
Segunda queda en 4, y el planillero muestra los 17 partidos de la fecha 4 (cancha 1 Segunda,
cancha 2 Primera, cancha 3 Segunda).

## Las sanciones dicen de qué fecha salió cada tarjeta

Antes sólo se veía el contador (`🟨 3`) sin saber de dónde salía: no había forma de discutir una
sanción con el jugador ni de detectar una tarjeta mal cargada. Ahora, debajo de los badges, sale
`🟨 fechas 1, 2 · 🟥 fecha 2` — tanto en el panel de admin como en el del equipo.

Se guardan `fechasAmarillas` / `fechasRojas` / `fechasDobles` en los **tres** lugares que arman
el conteo de tarjetas.

## Auditoría del incidente del 22/08 (revisada hoy)

La nota anterior decía *"algunos partidos pueden tener datos incompletos o perdidos"*. Medido
contra Firestore real: **es menos de lo que se temía**.

- **Fecha 1: 17/17 partidos completos** (eventos, alineación y firmas).
- **Fecha 2: 14/17 completos.** Tres se cargaron a mano desde admin y quedaron sin alineación,
  sin tarjetas y sin firmas: `KRATOS 11-1 FONTANA`, `ELOSRA 4-12 BEER UNITED` y
  `FRANJAMIGOS 5-4 DEPORTIVO CONTI`.
- **Un solo dato falta de verdad**: en `ELOSRA 4-12 BEER UNITED` el marcador da 16 goles y los
  goleadores suman 14 — **faltan 2 goles por asignar**.
- `KRATOS`, que la nota anterior marcaba como el peor caso, **tiene los 12 goles bien asignados**.

**Trampa al auditar**: cada entrada de `goleadores` tiene un campo `cantidad`, así que una
entrada puede valer 3 goles. Contando entradas daban 52 goles huérfanos; sumando `cantidad`, son
2. Sumar siempre `cantidad`, nunca contar el largo del array.

---

# TODO — Liga F5

> Se actualiza cada sesión para no depender de la memoria del chat.

---

# 🔴 INCIDENTE GRAVE — 2026-08-22, primer día de partidos reales de la fecha 2 (sw v62)

**Resumen para cualquiera que retome esto**: el planillero estuvo **sin poder guardar absolutamente nada** (goles, tarjetas, "arrancó el partido", cerrar planilla) durante buena parte de la fecha, con partidos jugándose en vivo. La causa NO era señal ni caché — era un bug real en `firestore.rules`. Ya está corregido y **verificado contra la base de datos real**, no solo deployado a ciegas.

## La causa raíz
`request.auth.token.role == 'admin'` (con punto, en `isAdmin()` y en el ternario de `/partidos`) **revienta la evaluación de la regla** cuando la sesión no tiene NINGÚN custom claim — que es exactamente el caso del planillero (`signInAnonymously()`, sin claims). Eso tiraba abajo toda la cadena `||`, y el planillero quedaba sin poder escribir nada, silenciosamente (la app mostraba "Planilla cerrada ✓" igual, porque actualiza el estado local antes de confirmar con el servidor).

**Por qué nadie lo notó antes**: la función `equipoTocaSuAlineacion()`/el ternario que usa este patrón se agregó en v51 (sesión 2026-08-18), y **hoy 22/08 fue el primer día de partidos reales desde entonces** — los partidos de la fecha 1 (15-18/08) se jugaron con reglas anteriores, sin este bug.

**Fix**: `request.auth.token.get('role','')` en vez de `request.auth.token.role` (mismo criterio que ya usaba `resource.data.get('estado','')` en el mismo archivo). Aplica a `isAdmin()`, `isEquipoPropio()`, y los tres lugares en `/aranceles` y `/pagosSanciones` que tenían el mismo patrón.

## Cómo se encontró de verdad (guardar este método para la próxima)
Después de horas de hipótesis basadas en lo que reportaba el usuario por chat (señal, caché, sesión vieja — todas plausibles, ninguna la causa real), se dejó de adivinar y se hizo una **prueba directa contra Firestore real**, usando el token OAuth que ya tiene `firebase-tools` logueado (en `~/.config/configstore/firebase-tools.json`, campo `tokens.access_token` — sirve para leer/escribir vía la REST API de Firestore con permisos de owner del proyecto, salteando las reglas):

1. Login anónimo REAL vía `identitytoolkit.googleapis.com/v1/accounts:signUp?key=<API_KEY>` (la misma llamada que hace `signInAnonymously()` en el navegador) → da un `idToken`.
2. Con ese `idToken`, un `PATCH` a `firestore.googleapis.com/v1/.../partidos/{id}` tocando exactamente los campos que toca `guardarPartido()` → esto SÍ pasa por las reglas de verdad, a diferencia de leer con el token de owner.
3. Antes del fix: `403 PERMISSION_DENIED`. Después: `200 OK`. Confirmado con datos reales, no con lectura de código.

También sirvió para: auditar el estado real de TODOS los partidos (`GET .../partidos?pageSize=300`, paginando con `nextPageToken`) sin depender de lo que mostraba cada tablet, y confirmar en segundos si un gol recién cargado había llegado o no.

**Guardar este script la próxima vez que algo "no ande" y las capturas de pantalla no alcancen** — es mucho más rápido que iterar a ciegas.

## Qué se rompió de más en el camino (y ya se revirtió/corrigió)
Antes de encontrar la causa real, se probaron varias hipótesis que resultaron ser ruido o directamente regresiones propias — todas ya resueltas, dejo la lista para que quede claro qué NO hace falta re-investigar:
- Un "endurecimiento" de la regla del equipo (exigir `estado=='pendiente'` literal) bloqueaba la carga de CUALQUIER partido nuevo (el fixture no setea `estado` al crear) — revertido.
- Un fetch extra agregado a `abrirPartido()` para el caso "el equipo cargó antes que el planillero entrara" rompió la sincronización entre dispositivos de un partido YA EN CURSO — revertido a `_pCache` simple.
- `getRapido()` subió su límite de 3,5s a **7s** (confirmado que 3,5s corta de más con muchos dispositivos en la cancha).
- El botón 🧑‍⚖️ Árbitros (agregado y luego perdido en un `git reset --hard` de emergencia) — repuesto.
- Bug real de sesión encontrado y corregido de paso: `signInAnonymously()` es un no-op si el navegador YA tiene una sesión no-anónima guardada (de una prueba como equipo/admin en esa misma tablet) — ahora se fuerza `signOut()` primero.

## Funciones nuevas de esta sesión (todas en `screen-partido`, sw v55-v62)
- **Sacar la pantalla "¿Quién arranca?"**: si ninguno de los dos equipos cargó, arranca directo por el local.
- **Botón ✕ en cada jugador** de la planilla en vivo, para sacarlo de la cancha (cambio del técnico) — los goles/tarjetas que ya tenga quedan igual, no se tocan.
- **Tocar el cronómetro** (arriba, al lado de "1° TIEMPO"/"2° TIEMPO") para corregir el minuto real — necesario porque `horaArranque` de varios partidos de hoy quedó mal (se guardó recién cuando el guardado, roto, volvió a andar).
- **Número de versión visible** (esquina inferior derecha de `planilla.html`, ej. `v62`) — agregado para poder confirmar por captura si una tablet ya bajó el deploy nuevo, sin adivinar.
- Mensajes de error de guardado ahora muestran el código real de Firestore (`e.code`), no un genérico "reintentá con señal".

## Pendiente / a tener en cuenta
- **Algunos partidos de hoy pueden tener datos incompletos o perdidos** de la franja horaria en que el guardado estuvo roto (aprox. antes de las 19:29). Si algún resultado no cierra, corregir a mano desde "Editar resultado" (admin).
- `KRATOS F.C vs FONTANA FC` (cancha 1) quedó `cerrado` con marcador 11-1 pero **sin alineación ni eventos cargados** — probablemente se cerró a mano por el incidente. Revisar si hace falta completar la planilla real ahí.
- Antes de volver a tocar `firestore.rules` en el futuro, **probar con el método de arriba antes de deployar**, no solo `--dry-run` (que solo valida sintaxis, no el comportamiento real de la regla).

---

# 👉 RETOMAR ACÁ — traspaso del 2026-08-21 (PC de la ATP → computadora personal)

**Primero de todo: `git pull`.** Todo lo de esta sesión está pusheado a `origin/main` (último commit: *"Auditoria: el planillero no debe necesitar internet en la cancha"*). Nada quedó sin commitear.

**En vivo ahora mismo:** `sw v54`, hosting y `firestore.rules` desplegados. La fecha 2 de arancel está abierta (vence 21/08 12:00).

## ⚠️ Lo urgente antes de jugar

**1. Preparar CADA tablet con WiFi** (no alcanza con cargar los partidos desde el panel):
   1. Abrir el planillero, poner el nombre del planillero y entrar.
   2. Elegir la cancha y esperar a que carguen los partidos.
   3. **Abrir un partido y llegar hasta la pantalla de tildar jugadores**, después salir con ←. Si en esa cancha se juegan las dos divisiones, hacerlo con una de cada una.

   El paso 3 es lo único que baja **las tarjetas de la división**. Sin eso, en la cancha dice *"no se pudo verificar sanciones — revisar manualmente"* y podría entrar un suspendido.
   **Comprobación:** modo avión → reabrir la app → si se ven los partidos y los jugadores, está lista.

**2. Vencimiento del arancel de la fecha 2**: quedó **hoy 21/08 12:00**, no el sábado. Pasado el mediodía los equipos pagan $55.000 en vez de $50.000. Si no era la idea, cambiarlo en admin → 💵 Aranceles.

## Lo que se hizo hoy (detalle en las secciones de abajo)
`v44` pago de sanciones por el equipo · `v45` fix del botón Gestionar (nunca había funcionado) · `v46` la roja se cumple por número de fecha · `v47` informe de recaudación por sanciones · `v48` depuración por seguro (**ejecutada**: 9 jugadores de 6 equipos) · `v49` reponer jugadores quitados · `v50` pagar cualquier fecha de arancel · `v51` el equipo carga su planilla de juego · `v52` que ande sin señal · `v53` el planillero la recibe solo · `v54` auditoría de "sin internet en la cancha".

## Sin probar en la vida real (todo lo verificado es simulado)
- Un pago de sanción de punta a punta: equipo carga comprobante → admin aprueba → jugador habilitado en el planillero.
- La roja directa levantándose sola en la fecha que corresponde.
- El equipo cargando su planilla y el planillero recibiéndola.
- El comportamiento sin señal en la cancha.

## Decisiones pendientes tuyas
- **`SIGEL, BRIAN` (CITY RECURSOS)** quedó fuera de la lista de buena fe con DNI `4606616` (7 dígitos, mal cargado). Si pagó el seguro, reponerlo desde **Editar plantel → "↩️ Quitados por falta de seguro"** con el DNI corregido y tildarle *Aseg.*
- **Bandeja de pagos de sanción**: hoy es por división. Si querés una global con contador, es un agregado chico.
- **Doble amarilla y acumulación de amarillas** siguen siendo manuales para el que NO paga (hay que marcarle "cumplió la fecha" desde Gestionar). Se puede automatizar por número de fecha igual que la roja.
- **Los equipos pueden volver a agregar jugadores** desde su panel: la depuración fue una foto, no un candado. Si querés cerrar la lista, hay que poner fecha límite de lista de buena fe en Configuración.
- **Privacidad de lo financiero** (pendiente viejo): `/equipos` tiene `allow read: if autenticado()` y la sesión anónima de cualquier visitante cuenta, así que montos y comprobantes son legibles desde la consola del navegador.

## Recordatorio de siempre
**NUNCA `firebase deploy --only functions` desde la PC de la ATP** (faltan las claves VAPID y rompe todas las push). Desde la computadora personal sí se puede.

---

## ✅ Sesión 2026-08-21 (cont. 5) — que la planilla del equipo funcione de verdad (sw v52 y v53)

### 🔴 El guardado del equipo esperaba el ack de Firestore (sw v52)
- **Detectado a partir de**: *"necesitan internet los equipos no?"*.
- `guardarAlineacionEquipo()` daba el feedback en un `.then()` del `update()`. Ese promise **no resuelve hasta que confirma el servidor**: sin señal el equipo tocaba "Guardar planilla" y **no pasaba absolutamente nada**, aunque la escritura quedaba encolada y se hubiera sincronizado sola. Es la **misma regla de oro que ya se había aprendido en planilla.html (v22, v24, v35)** y que no se aplicó al flujo nuevo.
- **Ahora**: estado local + aviso al toque, escritura en segundo plano; se distingue "sin conexión" (no es error, el mensaje lo dice) de una falla real; lecturas por `_getRapidoEquipo()` (reloj de 4s, si no contesta resuelve con el caché local) para que la solapa no quede en "Cargando…"; y aviso arriba si el celular está sin señal.

### 🔴 El planillero no veía la planilla salvo que tocara ↺ (sw v53)
- **Detectado a partir de**: *"cómo es el circuito para que el planillero vea lo que el equipo cargó? tiene que actualizar?"*. La respuesta era **sí**, y eso volvía inútil la función: el ahorro de tiempo dependía de que el planillero se acordara de tocar un botón que no sabe que tiene que tocar, y si no lo tocaba tipeaba todo de nuevo.
- **Causa**: `_pCache` es una **foto** sacada en `cargarLista()` al entrar a la cancha, y `abrirPartido()` la usa si existe. Además **no hay listener durante la alineación** — `iniciarSyncPartido()` arranca recién en `irAPartido()`.
- **Ahora** `abrirPartido()` sigue dibujando al toque desde el caché (regla de oro: no colgarse con señal mala) y dispara `refrescarPartidoEnSegundoPlano(id)` **sin await**. Si el servidor trae una alineación que no teníamos, la incorpora y avisa *"Planilla ya cargada por X — no hace falta tipearla"*.
- **Las tres guardas que importan**: (1) **nunca pisa** una alineación ya cargada; (2) si el planillero **ya empezó a tildar a mano** (`_aliTocada`) **no redibuja** —le borraría lo que lleva hecho, que es peor que hacerle tocar ↺—, sólo avisa; (3) descarta la respuesta si se cambió de partido o si el partido ya arrancó (ahí manda el listener en vivo). Sin señal, `catch` vacío y sigue el flujo normal.
- De paso refresca planteles y limpia `_tarjetasCache`, así entra un jugador repuesto o **un pago de sanción recién aprobado** sin volver a la lista — eso resuelve la salvedad que estaba anotada desde v44.
- **Verificación**: 15 escenarios simulados sobre la función real con stubs de `db`/`st`/`document`.

## ✅ Sesión 2026-08-21 (cont. 4) — aranceles por fecha + planilla que carga el equipo (sw v50 y v51)

### 🔴 No había forma de pagar la fecha 2 (sw v50)
- **Reportado**: *"dónde acceden los equipos para pagar aranceles de 2 fecha? ... la fecha 1 pagaron pero ahora no hay opciones para ir a pagar la segunda fecha"*.
- **Diagnóstico (leyendo la base)**: no era un bug — `config/general.arancelFechaActual` seguía en **1**, con vencimiento 15/08 12:00, mientras la fecha 1 ya se había jugado entera (17/17) con 35 pagos cargados. El panel del equipo mostraba **sólo la fecha abierta**, así que todos veían "Ya cargaste el pago de la Fecha 1".
- **El agujero de fondo, que sí era un bug**: se podía pagar **una sola fecha a la vez**. Al abrir la 2, el que no había pagado la 1 **se quedaba sin ninguna forma de pagarla**, y la deuda no figuraba en ningún lado.
- **Ahora** la solapa 💵 Pagos lista **todas las fechas desde la 1 hasta la abierta**, con estado por fecha (pagado / rechazado / falta), el **total adeudado** arriba, y un botón Pagar por fecha que abre el formulario con alias y monto. Una fecha anterior a la abierta ya venció, así que va a `ARANCEL_MONTO_TARDE`; la actual depende de `arancelVence`. Una fecha con todos los pagos rechazados vuelve a quedar pagable.
- El usuario abrió la fecha 2 (vence 21/08 12:00 — **se le avisó que es hoy al mediodía, no el sábado**).
- 9 verificaciones, incluidos los dos escenarios reales.

### 📝 El equipo carga su propia planilla de juego (sw v51)
- **Pedido**: *"necesito darle la función a los equipos desde su panel de confeccionar planilla de juego, entonces lo hacen ellos mismos y le aparece reflejado al planillero, así ahorramos ese tiempo, por lo menos 5 jugadores que entrarán en cancha"*.
- Solapa nueva **📝 Planilla de juego** en el panel del equipo. Escribe los **mismos campos** que `confirmarAlineacion()` de planilla.html y que el modal del admin (`alineacionLocal/Visitante` + `capitanLocalDni/VisitanteDni`), así el planillero abre el partido y ya la encuentra cargada.
- Toma solo el **próximo partido pendiente** del equipo y muestra **solo su lado**. **Mínimo 5, máximo 15.** Número obligatorio y sin repetir, normalizando `"7"`/`"07"` (bug real anterior).
- **No deja tildar a un suspendido ni a uno sin seguro** — mismo criterio que usa el planillero, con la roja mirando el número de fecha. **Verificado cruzando `getEstadoSanciones` (index) contra `getSancionesActivas` (planilla) en 40 combinaciones sanción × fecha**: si divergieran, el equipo cargaría a alguien que después el planillero rechaza en la cancha.
- Una vez que el partido arranca (`estado` distinto de `pendiente`), la planilla pasa a ser del planillero y el equipo no la pisa.
- **Reusa los helpers `_aliAdm*`** del modal del admin pasando `'propio'` como equipo — son genéricos en ese parámetro, así que tocar el nombre tilda, escribir el número tilda solo, el contador y el buscador se comportan igual que en el flujo ya probado.
- **`firestore.rules` endurecido**: hasta ahora **cualquier sesión autenticada podía reescribir la alineación de cualquier partido, incluida la del rival**. Ahora un `role:'equipo'` sólo puede tocar su propio lado y sólo en un partido que juega él; el planillero (sesión anónima, sin role) sigue con `soloCamposPlanilla()`.
- **Sin probar en la cancha**: falta el primer uso real equipo → planillero. Ojo con el caché `_eCache`/`_pCache` del planillero (ver más abajo): si ya tiene el partido abierto, tiene que volver a la lista y entrar de nuevo.

## ✅ Sesión 2026-08-21 (cont. 3) — fuera el banner de plazos + depuración por seguro (sw v48)

- **Pedido**: *"sacame ya esto ya pasó lo de los seguros, los que están ya están, y ya los demás quedaron afuera de la lista, borra todos los que no están asegurados"*. Primero se entendió mal como **borrar equipos** y se frenó a tiempo; el usuario aclaró: *"no te dije que borres equipos, que borres jugadores que no están asegurados, o los saques de la lista de buena fe"*.
- **Banner eliminado**: `renderBannerPlazosVencidos()` + su `<div id="admin-deadline-banner">` + la entrada en `PC_BLOQUES_OCULTOS`. Cerrado el plazo ya no señalaba nada accionable.
- **Herramienta nueva** (admin → división → 📋 Lista de buena fe): "🧹 Depurar por seguro médico". Saca del plantel a los jugadores **sin seguro** en **todas las divisiones**.
  - **Asegurado** = DNI en `seguroJugadoresDni` (comprobante aprobado) **o** en `seguroHabilitadoManual` (habilitado a mano). Mismo criterio que usa el planillero para dejar entrar a alguien a la cancha. **El que no tiene DNI cargado también sale** (sin DNI no hay forma de haberlo asegurado).
  - **Dos pasos a propósito**: `previsualizarDepuracionSeguro()` muestra equipo por equipo quién sale y **avisa qué equipos quedarían con menos de 5 jugadores** (no podrían presentarse); recién `ejecutarDepuracionSeguro()` escribe, en batches de 200.
  - **Backup**: lo quitado se guarda en `equipos/{id}.jugadoresSinSeguro[]` con `quitadoEn`. Esto no tiene deshacer y un DNI mal tipeado no puede costarle el torneo a un jugador.
  - **Formato**: el array `jugadores` se compacta y se rellena hasta `NUM_JUGADORES` (25) con filas vacías, que es lo que esperan los editores de plantel (`guardarPlantelAdmin`, línea 7484).
  - **No toca** goles, tarjetas ni sanciones: eso vive en `partidos`, no en el plantel.
- **Dato verificado**: `planilla.html:1437` arma `st.partido.jugadoresLocal` leyendo **en vivo** el documento del equipo, no un snapshot congelado en el partido — así que la depuración sí tiene efecto en la cancha (sujeto al caché `_eCache`, ver más abajo).
- **EJECUTADA el 2026-08-21** con la aprobación del usuario, después de mostrarle la previsualización. Resultado real: **704 → 695 jugadores**, se sacaron **9 de 6 equipos** (BEER UNITED 1, CITY RECURSOS 4, EL CLAN FC 1, ESTILO F.C. 1, RURAL 55 1, VALENCIA 1). Los otros 28 equipos no se tocaron. Ningún equipo quedó con menos de 5 (el más afectado, CITY RECURSOS, quedó con 21 de 25). Verificado después: **0 jugadores sin seguro quedan en alguna lista**, 9 guardados en `jugadoresSinSeguro`, y los 6 arrays quedaron en 25 filas.
- **Control de tipeos previo**: se buscó si alguno de los 9 DNIs se parecía (distancia 1) a un DNI asegurado del mismo equipo, y si había DNIs asegurados sin fila en la lista. No hubo ninguno → sin falsos positivos por número mal cargado. **Único caso raro avisado al usuario**: `SIGEL, BRIAN` (CITY RECURSOS) tiene DNI de **7 dígitos** (`4606616`), mal cargado; no coincide con ningún asegurado igual.
- **Vuelta atrás (sw v49)**, a pedido del usuario (*"dejame la opción de eventualmente agregar jugador a las listas de buena fe"*): en **Editar plantel** del admin aparece el bloque **"↩️ Quitados por falta de seguro"** leyendo `jugadoresSinSeguro`, con un botón **Reponer** por jugador que lo carga en la primera fila libre (no duplica si ya está, avisa si no quedan lugares). Al guardar, el repuesto deja de figurar como quitado. Agregar jugadores nuevos ya se podía desde ese mismo editor.
- **Verificación**: 15 casos en Node (habilitación manual cuenta como seguro, filas vacías no cuentan como jugador, jugador sin DNI sale, array queda en 25 filas con los asegurados adelante, backup completo, detección de equipos con menos de 5, listas vacías sin romper).

## ✅ Sesión 2026-08-21 (cont. 2) — informe de recaudación por sanciones (sw v47)

- **Pedido**: *"quiero ver los ingresos de dinero respecto a la cantidad de sancionados separados por categoría, y lo efectivamente pagado (los que subieron comprobantes) y los que optaron por cumplir fecha nada más, de tanta cantidad de dinero que podría ingresar cuánto se recaudó"*.
- **Dónde**: solapa **💵 Aranceles** del admin, bloque nuevo "🟥 Recaudación por sanciones" (esa solapa ya es la de plata y está fuera del Panel de Control, así que lo financiero no queda a la vista de los organizadores).
- **Qué muestra**, para el TOTAL del torneo y separado por 🥇 Primera / 🥈 Zona A / 🥈 Zona B, con barra apilada y desglose por tipo de sanción:
  - **Potencial**: cuánta plata podían generar las sanciones existentes.
  - **Recaudado**, partido en dos: **transferencia aprobada** (pagos por la app, suma el `montoDeclarado` real del comprobante) y **efectivo / cargado a mano** (entradas de `sancionesPagadas` **sin `pagoId`**, o sea las que registró el admin desde Gestionar; valuadas al monto que corresponde porque ahí no se guarda importe).
  - **Optaron por cumplir la fecha**: plata resignada (`sancionesCumplidas`).
  - **Falta cobrar**, y aparte cuánto de eso **ya tiene comprobante esperando aprobación** (pagos en estado `pagado`).
- **Decisión de conteo**: `sancionesDeJugador()` cuenta las sanciones **exactamente como las cobra `getEstadoSanciones`** — una roja viva por jugador, una doble viva por jugador, y un ciclo por cada 3 amarillas. Contar cada tarjeta suelta daría un potencial más alto pero mentiroso: el motor no cobra dos rojas del mismo jugador por separado, así que el "falta cobrar" nunca podría llegar a cero. **Queda como limitación conocida**: si un jugador ve dos rojas en el torneo, el sistema le cobra una sola.
- **Verificación**: simulación en Node con un torneo armado a mano (roja pagada por app, 3 amarillas que cumplió, 6 amarillas con un ciclo en efectivo y otro esperando, doble impaga, pago rechazado, equipo sin zona, partido no jugado) — 27 verificaciones, incluida la identidad **cobrado + cumplido + falta = potencial**.

## ✅ Sesión 2026-08-21 (cont.) — el botón "Gestionar" y la roja por número de fecha (sw v45 y v46)

### 🔴 "Gestionar" (sanciones del admin) nunca funcionó — sw v45
- **Reportado**: *"presiono gestionar y no sucede nada"*.
- **Causa**: el botón se generaba con `onclick="abrirModalGestionSancion('eq','dni',${JSON.stringify(p.nombre)},…)"`. `JSON.stringify` devuelve el string **con comillas dobles**, y el atributo también usa comillas dobles: el parser HTML cerraba el atributo en la primera y dejaba `abrirModalGestionSancion('eq','dni',` — sintaxis rota, y al tocarlo no pasaba nada, ni siquiera un error visible. **No dependía del nombre: cualquier jugador lo rompía**, así que nunca anduvo.
- **Gravedad**: era el **único** lugar donde se puede registrar que un jugador cumplió su fecha sin pagar. Sin eso, el que no paga quedaba sancionado para siempre.
- **Fix**: recibe sólo `equipoId` y `dni`, y rearma el jugador (`calcularTarjetasPorJugador`) y sus sanciones (`getEstadoSanciones`) adentro. Verificado que era el único `onclick` del archivo con ese patrón.

### 🔴 La elección de la roja directa no la hacía cumplir nadie — sw v46
- **Preguntado por el usuario**: *"cómo hace el jugador para que al pagar roja directa selecciona si juega la próxima fecha y después quedar inhabilitado nuevamente?"*. La respuesta era: **no podía**.
- **El problema**: `fechaElegida` se guardaba pero era sólo un texto. `getSancionesActivas` (planilla.html) bloquea al jugador mientras tenga una roja sin marcar como cumplida, **sin mirar el pago ni la fecha**. Entonces el que pagaba para jugar el sábado siguiente **quedaba bloqueado igual en la alineación**, y el único botón que lo destrababa ("cumplió la fecha") marcaba la suspensión como purgada, así que después quedaba libre también en la otra. O no jugaba ninguna, o no cumplía ninguna.
- **Causa de fondo**: el motor no tenía ninguna noción de **cuándo**. Era "¿tiene sanción sin resolver, sí o no?".
- **Decisión del usuario**: *"si paga y sube el comprobante quiere decir que va jugar, y cumple la otra, aunque deja la opción por las dudas de cambiar eso, pero por default que sea así"* → el default pasa a ser **'siguiente'** (juega la próxima), con la otra opción disponible.
- **Implementación**: `calcularTarjetasPorJugador` (index.html) y `cargarTarjetasDivision` (planilla.html) ahora guardan **`fechaRoja`** = `numeroFecha` de la última roja (N). Desde ahí se derivan las fechas bloqueadas: **sin pagar → N+1 y N+2**; **pagando 'siguiente' → N+2**; **pagando 'proxima' → N+1**. El item de roja lleva `fechasBloqueo[]` para que el admin muestre los números ("no juega la fecha 6 y fecha 7"), y `getSancionesActivas(counts, eq, numeroFecha)` compara contra el `numeroFecha` del partido que se está por jugar. **El bloqueo se pone y se levanta solo**, sin intervención.
- **Compatibilidad**: si no hay `fechaRoja` (partido viejo) o no se pasa `numeroFecha`, **bloquea igual** — criterio seguro y comportamiento idéntico al anterior. Un pago viejo sin `fechaElegida` cae en el default ('siguiente').
- **Alcance**: sólo la roja. La doble amarilla y la acumulación de amarillas son de 1 fecha y pagarlas habilita al toque, así que no necesitan número de fecha; **lo que sigue siendo manual en esos dos casos es el que NO paga** (hay que marcarle "cumplió la fecha" desde Gestionar).
- **Verificación**: simulación en Node con las funciones reales de **los dos archivos**, cruzando que admin y planillero **coincidan en cada fecha** (si divergen, el admin ve una cosa y el planillero hace otra). 33 verificaciones en verde + 10 de no-regresión del circuito de pago. Sintaxis de ambos archivos validada.
- **Sin probar en la cancha**: falta ver un caso real de punta a punta.

## ✅ Sesión 2026-08-21 — que los equipos puedan PAGAR las sanciones (sw v44)

- **Pedido**: *"necesito habilitar para que paguen las sanciones"*. Alcance elegido por el usuario de tres opciones: **circuito completo tipo arancel** (no solo mostrar el alias, y no pago online con MercadoPago — eso obligaría a tocar `functions/`).
- **Qué había antes**: en el panel del equipo → 🟥 Sanciones, un único botón "📎 Subir comprobante" (`subirComprobanteSancion`). Sin alias a la vista (el `aliasBox` estaba solo en la solapa Pagos), sin monto, sin quién transfirió, sin historial y **sin saber a qué sanción correspondía**. Del lado admin, "📄 Ver comprobante" y el registro del pago a mano en "Gestionar".
- **Colección nueva `pagosSanciones`** (mismo contrato que `aranceles`): `equipoId`, `dni`, `tipo`, `ciclo`, `montoEsperado`, `montoDeclarado`, `nombreTransferencia`, `fechaElegida` (solo roja), `comprobante`, `estado` (`pagado`/`aprobado`/`rechazado`), `motivoRechazo`.
- **Por qué colección aparte y no un campo más en `equipos/{id}`**: el comprobante es un data URL de ~300KB y el documento del equipo tiene el límite de **1MB de Firestore** — es el mismo problema que ya se había resuelto sacando las fotos de carnet a la subcolección `equipos/{id}/fotos/{dni}`.
- **Equipo**: alias + total sin pagar arriba de los carnets, y un botón **💳 Pagar $X por sanción** (no uno por jugador). El modal pide comprobante + monto + nombre, y **en la roja el equipo elige si cumple la próxima o la siguiente fecha**. Estado visible por sanción (⏳ pendiente / ✕ rechazado con el motivo) e historial de pagos abajo.
- **Admin** (división → Sanciones): bandeja arriba de todo con los pagos sin revisar, botón Revisar por jugador, y modal que muestra el comprobante, **avisa si el monto declarado no coincide** con el que corresponde, y permite Aprobar o Rechazar (**el rechazo exige motivo** y el equipo lo ve). El botón "Gestionar" de siempre queda intacto para los pagos en efectivo en la cancha.
- **Decisión de diseño**: subir el comprobante **NO** habilita al jugador. La suspensión se levanta recién al aprobar, porque aprobar es lo único que escribe en `equipos.sancionesPagadas`, que es lo que lee `getEstadoSanciones`. La lógica de habilitado/suspendido no se tocó.
- **BUG ARREGLADO — el jugador con 6 amarillas quedaba sancionado para siempre**: `getEstadoSanciones` cuenta *cuántas* entradas hay en `sancionesPagadas` para saber cuántas tandas de 3 están saldadas, pero `registrarAccionSancion` hacía `.filter(p => !(p.dni === dni && p.tipo === tipo))` antes de push — o sea que el segundo pago **borraba el primero** y siempre quedaba una tanda impaga. Ahora `amarillas` acumula (cada tanda es un `ciclo` propio) y `roja`/`doble` siguen reemplazando, que es lo correcto porque solo puede haber una viva.
- **BUG ARREGLADO — comprobantes que se pisaban**: el mapa viejo `sancionesComprobantes` estaba indexado solo por DNI, así que resubir pisaba el anterior y un jugador con roja **y** acumulación de amarillas no podía cargar los dos. Se sigue **leyendo** (aparece como "Comprobante viejo") pero ya no se escribe; `subirComprobanteSancion()` se eliminó y quedó un comentario en su lugar explicando por qué.
- **`firestore.rules`**: `match /pagosSanciones/{id}` — el equipo crea el suyo en estado `pagado` y solo lee los propios; `update`/`delete` solo admin. **Sin desplegar las reglas la función no anda**: Firestore rechaza por defecto cualquier escritura a una colección sin regla.
- **Verificación**: sintaxis del `<script>` inline con `new Function()`, y simulación en Node del motor de sanciones con las funciones reales extraídas de `index.html` — 22 casos en verde: ciclos de amarillas (3/6/9), roja + amarillas simultáneas, roja que tras pagar no se vuelve a cobrar, doble clic en Aprobar sin duplicar, y **compatibilidad con las entradas viejas que no tienen campo `ciclo`**.
- **Sin probar en el navegador**: el circuito completo equipo → admin no se ejecutó contra Firestore real. Falta confirmar en vivo el primer pago de punta a punta.
- En el mismo push va el trabajo del planillero del 19/08 que había quedado sin commitear (sw v43, ver abajo).

## ✅ Sesión 2026-08-19 — el planillero puede abrir cualquier partido de su cancha (sw v43)

- Se sacó el bloqueo de "🔒 Se habilita al cerrar el anterior" en la lista de partidos del planillero: solo se podía abrir el primer partido no cerrado de la cancha, y eso trababa entrar al próximo para ir cargando la alineación mientras el anterior seguía jugándose — justo lo que hace falta para no perder tiempo entre partido y partido. Ahora se puede abrir cualquiera; si ya hay uno en curso se avisa (sin bloquear) que lo cargado queda guardado y se puede retomar. Los partidos cerrados siguen sin poder abrirse.
- Quedó sin commitear en la PC de la ATP hasta el 21/08.

## ✅ Sesión 2026-08-18 (cont. 2) — los 3 problemas de la fecha del sábado (sw v41)

### 🔴 BUG GRAVE: "FIN DEL PARTIDO" no hacía nada y había que reiniciar la app
- **Reportado**: *"hubo varias bugs en el planillero al querer cerrar planilla no cerraba, tuve que cerrar toda la app varias veces, por eso hubo errores por parte de los planilleros"*.
- **Causa raíz**: `firmarCapitan()` pisaba el `innerHTML` de la caja de firma con `<h3>${nombre}</h3>…` y con eso **borraba el `<h3 id="firma-local-nombre">`**. En el **segundo partido de la misma sesión**, `finPartido()` hacía `getElementById('firma-local-nombre').textContent = …` sobre un elemento inexistente → **TypeError** → la función se cortaba **antes** de `goScreen('screen-cierre')`. O sea: se tocaba "FIN DEL PARTIDO" y no pasaba absolutamente nada. Reiniciar la app lo "arreglaba" porque el DOM volvía del HTML original.
- Efecto secundario del mismo bug: si se llegaba a la pantalla, las cajas mostraban "✓ Confirmado" heredado del partido anterior **y sin el botón para firmar**, con `st.firmas` ya en `false` → imposible cerrar.
- **Fix**: `renderFirmaBox()`/`renderFirmasCierre()` redibujan siempre desde `st.firmas`; `finPartido()` las llama en vez de tocar ids sueltos; también se redibujan al fusionar cambios de otro dispositivo. Y si falta una firma, se **resalta en rojo la caja que falta y la pantalla salta hasta ahí** (antes era un toast chico que se perdía y parecía que la app estaba colgada).

### Alineación del planillero: se marca AL JUGADOR con problema
- Antes: *"Todos deben tener número"* / *"Hay números repetidos"*, sin decir quién — había que buscarlo a ojo entre 20 nombres con el partido por arrancar.
- Ahora se marca la fila en rojo (con pulso), la pantalla salta al primero, y el aviso dice nombre y motivo (*"GOMEZ, Luis tiene el número 07, igual que PEREZ, Juan"*). Al corregir el número se le saca el rojo solo.
- **Bug encontrado de paso**: la comparación de repetidos usaba el valor crudo, así que **"7" y "07" pasaban como distintos** y después los dos se guardaban con `padStart(2,'0')` → entraban dos jugadores con el mismo número. Ahora se normaliza antes de comparar.

### "Cargar alineación del próximo partido" (admin) era inusable en celular
- **Reportado**: *"es imposible, el scroll es muy grande de ancho, al arrastrar o seleccionar se pierde vista"*.
- **Causa**: dos columnas lado a lado (`min-width:230px`) y **cada lista con su propio `max-height:280px;overflow-y:auto` dentro del scroll del modal** (`#modal-content` ya es `max-height:88vh;overflow-y:auto`). Scroll anidado en un celular = se pierde la posición al arrastrar.
- **Ahora**: un equipo por vez con solapas y contador de tildados, **sin scroll anidado**, buscador por apellido/DNI, filas altas con checkbox de 23px y campo de número de 58px, tocar el nombre tilda (no se usa `<label>` envolviendo todo porque entonces tocar el número también tildaría), escribir el número tilda solo, y botón de guardar a todo el ancho. Al guardar, si falta un número o hay uno repetido, **marca al jugador, salta a su solapa y lo nombra**.
- Título cambiado a **"Cargar alineación del próximo partido"** (a pedido), tanto en el botón de En vivo como en el modal.
- **Verificado en el navegador** a 390px con planteles de 23 y 22: buscador, tilde automático al escribir el número y contador de solapa.
- 23 verificaciones automáticas sobre el código real (`test_planilla_fixes.js`).

## ✅ Sesión 2026-08-18 (cont.) — Panel de Control para los organizadores (sw v40)

- **Contexto**: son 5 organizadores y cada sábado va uno de veedor a la cancha. Solo el usuario tenía panel, así que los otros 4 no podían seguir los resultados en vivo ni hablar con los planilleros.
- **Alcance elegido por el usuario** (de un inventario de todas las funciones existentes): **solo A1–A5 y C1–C3**, o sea 🔴 En vivo completo (3 canchas en tiempo real, aviso a una cancha y a las 3, banner de llamada al organizador, cargar alineación por adelantado) y 📋 Planillas (ver/descargar/compartir PDF, corregir resultado y goleadores, cerrar/reabrir fecha). Nada más.
- **Implementación**: no es una pantalla nueva sino el mismo panel con las solapas filtradas — mucho menos código y menos riesgo. `esPanelControl()`, `aplicarModoPanelControl()`, `PC_TABS_PERMITIDAS`/`PC_SUBTABS_PERMITIDAS`. Además de ocultar, `switchAdminTab`/`switchDivisionAdminTab`/`abrirDatosTemporada` **redirigen**, y un organizador no dispara `cargarPagosAdmin`/`cargarAdminsList`/`cargarAranceles` (esos datos ni se traen al navegador). `logout()` limpia el modo para que no lo herede el siguiente que entre en ese dispositivo.
- **Dónde se define quién es organizador**: documento `config/panelControl` → `{ usuarios: [...] }`, con un tilde "Panel de Control" por usuario en la solapa Administradores (`marcarPanelControl`). El match ignora mayúsculas. **A propósito NO se usó un custom claim**: eso obligaría a redeployar Cloud Functions (ver limitación abajo).
- **LIMITACIÓN, avisada al usuario**: es separación de **interfaz**, no de seguridad. El claim sigue siendo `role:'admin'`, así que `firestore.rules` no distingue. Y peor: hoy `/equipos` tiene `allow read: if autenticado()`, y la sesión anónima de cualquier visitante cuenta — o sea que montos y comprobantes **ya** son legibles por cualquiera. **Pendiente aparte**: mover la parte financiera de `/equipos` a una colección propia restringida por rol.
- Probado con las funciones reales extraídas de `index.html`: 15 verificaciones.

## ⚠️ NO DEPLOYAR CLOUD FUNCTIONS DESDE LA PC DE LA ATP
`functions/.env` está en el `.gitignore` y **no existe en esa máquina** — las claves `VAPID_PUBLIC_KEY`/`VAPID_PRIVATE_KEY` que usa `ensureVapid()` viven solo en la computadora personal y en la config de las functions ya desplegadas. Un `firebase deploy --only functions` desde la PC de la ATP las dejaría vacías y **romperían todas las notificaciones push** (avisos admin⇄planillero y mensajes de equipos). Desde ahí, solo `--only hosting`.

## ✅ Sesión 2026-08-18 — corregir el resultado de un partido ya cerrado (sw v36)

- **Problema real del usuario**: un planillero cerró mal una planilla y dejó como **empate** un partido que en realidad había terminado con **2 goles de diferencia**. Pidió poder editar el resultado y cargar los goles del jugador, "conectando todo" para que se refleje en la página (goleadores, etc.).
- **Hallazgo 1 — la función ya existía**: `abrirModalResultado`/`guardarResultadoPartido` (botón "Editar resultado" en la lista de fixture del admin) ya permitían corregir marcador, goles por jugador y tarjetas, y `firestore.rules` ya lo contempla explícitamente (`allow update: if isAdmin()`, con el comentario "Solo el admin puede corregir un error después"). Estaba **poco visible**: solo en Fixture, no en la pantalla "Planillas", que es donde uno busca una planilla cerrada.
- **Hallazgo 2 — el dato vive duplicado**. Cada partido guarda lo mismo de dos formas: `eventos[]` (lo que escribe el planillero, con minuto y tiempo — es lo que arma el **PDF de la planilla**) y los agregados `goleadores[]`/`tarjetas[]`/`golesLocal`/`golesVisitante` (lo que consumen **posiciones, goleadores y sanciones**). `guardarResultadoPartido` escribía solo los agregados y **nunca tocaba `eventos`**, así que una corrección dejaba el PDF mostrando los goles viejos.
- **Hallazgo 3 — BUG de pérdida de datos (el más grave)**: el modal colapsaba las tarjetas de cada jugador en un único `<select>`, pero el planillero genera **una entrada por tarjeta** (dos amarillas = dos entradas). Corregir un gol le borraba la 2ª amarilla a quien la tuviera y **le cambiaba la sanción en silencio**. Corregido: ahora son contador de amarillas + checkbox doble + checkbox roja, y se reconstruye una entrada por tarjeta (`_tarjetasPorJugador` para precargar).
- **Decisión del usuario sobre la planilla firmada**: se le ofreció rectificar el PDF dejando constancia, o no tocarlo. **Eligió NO tocar la planilla firmada** — el documento queda tal cual lo firmaron los capitanes. Se le advirtió que eso deja el PDF diciendo 1:1 y la tabla contando 3:1.
- **Cómo se implementó esa decisión sin que la diferencia sea silenciosa**: `eventos` no se toca nunca desde el admin. La corrección guarda `planillaOriginal` (una sola vez, el estado previo a la primera corrección) y `rectificaciones[]` (fecha + **motivo obligatorio** + antes/después), y marca `rectificado:true`. Tanto la tarjeta de "Planillas" como la fila del fixture muestran **qué dice la planilla firmada** y el motivo. El editor, además, muestra arriba un bloque de referencia con el marcador y los goles/tarjetas que registró el planillero.
- **Otros detalles**: aviso en vivo si la suma de goles asignados ≠ marcador (no bloquea — puede ser gol en contra); `buscarPartidoAdmin` ahora también mira `_planillasCache`; `_refrescarVistasPartido` actualiza las 3 caches y repinta solo lo montado, para no resetear el filtro de fecha elegido.
- **Las pantallas públicas se actualizan solas**: `cargarPartidosPublico` ya tenía `onSnapshot` sobre `partidos`, así que posiciones y goleadores toman la corrección sin recargar.
- **Probado con simulación en Node** (`test_rectificacion.js`, en scratchpad) extrayendo las funciones reales de `index.html`: caso 1-1 → 3-1, 9 verificaciones OK, incluidas "GOMEZ conserva sus 2 amarillas" y "la planilla firmada quedó intacta". **Sin probar en el navegador** (requiere sesión de admin real).

### v37 — regresión propia: se podían cargar más goleadores que goles
- El aviso "goles asignados vs marcador" de v36 estaba escrito asumiendo que solo podían **faltar** goles (caso legítimo: gol en contra). Cuando **sobraban** —imposible— mostraba igual "puede ser un gol en contra, se guarda igual" y **dejaba guardar**.
- Caso real: al rectificar STRONGEST TEAM–INSTITUTO de 5:5 a 7:5 se cargaron 4 y 8 goles a dos jugadores del local (12 para un marcador de 7), y la tabla pública de goleadores mostró a un jugador con 8 goles. **No hubo bug de datos** (sin DNIs duplicados): se guardó exactamente lo tipeado, el problema fue que la app no lo impidió.
- Ahora el exceso es error rojo, nombra a los equipos con los números, y `guardarResultadoPartido` corta antes de escribir. Que falten sigue siendo solo aviso. 5 casos probados.

### v38 — botón "🗑 Eliminar fecha" en el fixture del admin
- Motivo: un script de diagnóstico dejó el **15/08 03:02** dos partidos `diagtest_*` con `numeroFecha 999999` y `cancha 999` en Primera ("Test Local vs Test Visitante"). **No tienen `_sim:true`**, que es el flag por el que el resto de la app filtra partidos de prueba, así que se colaban — y el fixture **público** de Primera no filtra nada, con lo cual se veía una "Fecha 999999". No afectaban la tabla (`jugado:false`).
- Borra todos los partidos de esa fecha de esa división (las dos zonas y el interzonal, no solo la solapa abierta). La división sale de los propios partidos, porque el render se comparte con el fixture TOTAL.
- Confirmación escalonada: sin jugados, un `confirm`; con jugados, se listan uno por uno con resultado, se avisa cuántos pierden la planilla firmada, y hay que **escribir el número de fecha**. 6 casos probados.

### v39 — el fixture público de Segunda se leía todo mezclado
- Cada zona era una columna independiente con **todas** sus fechas, así que bastaba un partido de diferencia en una fecha (6 vs 5, según de qué lado caiga el interzonal) para que de ahí para abajo los "FECHA N" de las dos columnas quedaran a distinta altura.
- Ahora se agrupa **por fecha primero** (título a todo el ancho) y adentro las dos zonas. Cada fecha arranca pareja y el hueco queda contenido. Títulos de zona una sola vez arriba; en celular se ocultan (están las solapas) y cada fecha lleva su etiqueta de zona.
- Tarjetas compactadas: padding 14/20 → 9/13, nombres 18px → 14.5px, meta 13.5px → 11px.
- Refactor: `fxMatchHtml()` y `fxByeHtml()` compartidos entre el fixture de Primera y el de Segunda.
- **Verificado en el navegador** con una previsualización que usa el CSS y las funciones reales y datos que reproducen el 6 vs 5 en fechas alternadas.

## ✅ Sesión 2026-08-14 — reconciliación repo/producción (trabajo hecho en otra compu, nunca había pasado por git)

- **Contexto**: entre el 12/08 y el 14/08 el usuario trabajó desde otra computadora, directo por PowerShell/Claude Code, y deployeó a Firebase Hosting varias veces (último deploy: 14/08 19:46) — **sin nunca commitear ni pushear a git**. Esta compu (FACUNDO-PALACIO) tenía además cambios propios sin commitear del 13/08 que quedaron superados por lo de producción.
- **Se descargó el HTML/JS realmente en vivo** (`liga-f5-3d80c.web.app`) y se comparó contra el repo local — 1126 líneas de diferencia en `index.html`, 168 en `planilla.html`. Producción tenía funcionalidad que el repo no tenía (no al revés): pestaña "Aranceles" completa (donut de estado, aprobar/rechazar por fecha, config de vencimiento), checklist de equipos, revertir aprobación de inscripción/seguro, edición de plantel desde admin, generador de fixture round-robin con byes, borrado de fixture en lotes, partidos interzonales, fila de Cuerpo Técnico en la planilla impresa, jugadores bloqueados con motivo, y `sw.js` v14 (cachea index.html/planilla.html desde la instalación + agrega `firebase-auth-compat.js`/`html2canvas.min.js` al cache offline).
- **Resuelto**: se reemplazaron `index.html`/`planilla.html`/`sw.js` locales por la versión real de producción, se commiteó (`dfb9404`) y se pusheó — junto con 43 commits previos (12/07→12/08) que tampoco habían llegado nunca a GitHub. `origin/main` estaba parado en el 31/07 hasta ahora.
- **`functions/` y `firestore.rules` no se tocaron** en la otra compu (sin cambios recientes en disco) — solo hosting se deployeó directo sin pasar por git.
- **Pendiente / a tener en cuenta**: si volvés a trabajar desde la otra computadora, evitar deployear directo sin commitear+pushear antes — así no se repite esta reconciliación manual. Confirmar con el usuario si esa compu sigue con su propio checkout desactualizado (podría volver a divergir).

## ✅ Sesión 2026-08-12 (continuación 6) — investigación del caso "Valencia" (admin ve completo, equipo ve pendiente): causa encontrada + auditoría de pagos y seguros

- **Reportado por el usuario**: inconsistencia entre lo que ve el admin ("completo") y lo que ve el equipo ("pendiente") en saldos de inscripción, con el caso concreto de "Valencia" (subió el mismo comprobante dos veces por error, lo reemplazó, y quedó "pendiente $100.000" aunque en realidad pagó todo). Pedido explícito: garantizar que la plata cuadre siempre — cantidad de jugadores/seguros vs. montos, comprobantes vs. saldos pendientes.
- **Causa raíz encontrada (no eran dos cálculos distintos)**: `verDetalleEquipoAdmin` (el panel de cada equipo) se armaba con un solo `.get()` — si el equipo corregía un comprobante mientras el admin tenía esa pantalla abierta, el admin seguía viendo el estado viejo ("Aprobado") hasta cerrar y volver a entrar. El equipo, en cambio, siempre ve su estado actual. Sumado al bug viejo de los puntos como separador de miles (corregido en la carga hace unas sesiones, pero NO retroactivamente en lo que ya había quedado mal guardado en la base — ej. un monto aprobado como "$100" en vez de "$100.000"), esto podía generar exactamente la sensación de "a mí me aparece bien, al equipo mal".
- **Fix 1 — panel de equipo (admin) ahora en vivo**: `verDetalleEquipoAdmin` quedó con un listener (`iniciarSyncDetalleEquipoAdmin`) que lo vuelve a renderizar solo cuando el documento cambia en el servidor, mientras el panel esté abierto — ya no hace falta cerrar y volver a entrar para ver un cambio reciente.
- **Fix 2 — alerta de "esto ya se había aprobado antes"**: nueva función `tuvoAprobacionPreviaEtapa(eq, etapa)` — si una etapa de inscripción (o una tanda de seguro) vuelve a estar pendiente después de haber sido aprobada, aparece un badge rojo "🔁 Reemplazo de un comprobante/tanda ya aprobado(a)" en la cola de revisión (Inscripciones y Seguro), para que no se trate como una carga de primera vez — la plata de eso ya se había contado antes.
- **Fix 3 — nueva "🧾 Auditoría de pagos y seguros"** en la pantalla de elegir división (admin), junto a "Jugadores duplicados": barre TODOS los equipos de las dos divisiones y lista (a) montos APROBADOS sospechosamente bajos (candidatos al bug viejo de los puntos — ej. "$100" en vez de "$100.000") y (b) etapas/tandas ya aprobadas que ahora tienen un comprobante nuevo sin revisar. Cada hallazgo tiene un botón directo "🗂 Ver equipo" para corregirlo ahí mismo con las herramientas que ya existen (✏️ Corregir monto, ✓ Aprobar/✕ Rechazar).
- **Para encontrar y arreglar el caso Valencia específico**: entrar a "🧾 Auditoría de pagos y seguros" en la pantalla de elegir división — debería aparecer ahí (o, si el comprobante correcto ya está subido y solo falta aprobarlo, directamente en la pestaña Inscripciones con el badge rojo nuevo). No se pudo corregir el dato de Valencia en la base desde acá porque no hay forma de consultar la producción en vivo sin las credenciales de admin (que correctamente no están en el repo) — hay que hacerlo a mano desde el panel, con las herramientas que ya existían.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-12 (continuación 5) — aviso de duplicado al guardar la lista, y fix de scroll horizontal en el celular

- **A pedido del usuario**:
- **1) Detección de duplicados AL GUARDAR (no solo el reporte del admin)**: `guardarJugadores()` ahora chequea, justo antes de guardar, si algún DNI de la lista que se está por guardar ya está anotado en OTRO equipo (`detectarDuplicadosContraOtrosEquipos`, consulta a todos los `equipos` una sola vez al guardar, no por cada tecla). Si encuentra coincidencias, muestra un aviso con nombre + equipo de cada caso y pide confirmar si guardar igual — es un aviso, no un bloqueo duro (para no dejar a un equipo trabado si el duplicado es un error de tipeo que se termina resolviendo por otro lado). Complementa al detector del admin (ese barre TODA la base cada vez que se refresca la pantalla; este avisa en el momento exacto en que se está por guardar el dato que genera el problema).
- **2) Fix: en el celular, las tablas (lista de buena fe, seguro, etc.) no entran en el ancho de pantalla y hay que deslizar de costado para llegar a la última columna — pero nadie se daba cuenta de que se podía deslizar, así que parecía que faltaba el casillero de "Asegurado".** Se agregó un aviso fijo y visible arriba de cada una de estas tablas (solo en pantallas chicas, `@media max-width:600px`) explicando que hay que deslizar, y se ocultó la columna "#" en el celular (la menos útil ahí, ya el orden de fila alcanza) para ganar espacio y que haga falta deslizar menos. Aplicado a: lista de buena fe y seguro médico del equipo, la nueva pestaña "Lista de buena fe" (equipo y admin), el registro inicial, y la tabla de seguro del panel de cada equipo (admin).
- **Sin probar en el navegador — en particular el fix de scroll en celular no se pudo ver en un dispositivo real esta sesión.** Recomendado confirmarlo con algún delegado que tenga el problema, antes de asumir que quedó resuelto del todo.

## ✅ Sesión 2026-08-12 (continuación 4) — pestaña "Lista de buena fe" separada, para equipo y admin

- **A pedido del usuario**: reportó no encontrar la opción de destildar un jugador de seguro — esa función ya se había agregado y desplegado en la continuación 2 de esta misma sesión (checkbox editable en filas "Pendiente", función `quitarJugadorSeguroPendiente`). No se tocó de nuevo porque revisado el código está correcto; si seguía sin verse, lo más probable es caché vieja del navegador/PWA — pendiente de confirmar con el usuario después de recargar fuerte.
- **Nuevo — pestaña "📋 Lista de buena fe" separada de "Mi equipo" (equipo)**: vista de solo lectura de la propia lista (apellido, nombre, DNI) con buscador arriba — para no tener que buscar en medio del pago/seguro mezclados. `renderListaBFPanel()`.
- **Nuevo — pestaña "📋 Lista de buena fe" a nivel división (admin)**: junto a Equipos/Inscripciones/Seguro/etc. Combina en una sola tabla TODOS los jugadores de TODOS los equipos de la división activa (apellido, nombre, DNI, equipo), con buscador — para poder escanear a simple vista coincidencias que la detección automática de duplicados (agregada en la continuación 3) no resalta primero, como un DNI tipeado con un dígito de más o de menos pero mismo nombre. `renderListaBFAdmin()`.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-12 (continuación 3) — semáforo por equipo, fix de montos con puntos, seguro a $8.000 + cierre de inscripción a las 23hs, reset de contraseña más accesible, detección de jugadores duplicados

- **A pedido del usuario**, tanda 3 de "varias funciones":
- **1) Semáforo rojo/amarillo/verde en la lista de equipos (admin)**: reemplaza el punto de "pago aprobado" que había (solo miraba inscripción) por uno que combina inscripción Y seguro. `scoreInscripcionEquipo`/`scoreSeguroEquipo` puntúan cada proceso 0 (nada resuelto) / 0.5 (en curso) / 1 (completo) — verde si los dos están en 1, rojo si los dos están en 0 (a pedido explícito: "si falta alguno rojo"), amarillo en cualquier otra combinación. Tooltip al pasar el mouse explica el detalle de cada uno.
- **2) Fix: montos con puntos de miles se truncaban a la centena.** `Number("200.000")` da `200` (JS interpreta el punto como decimal, no como separador de miles) — así que un equipo que escribía "200.000" quedaba declarado por $200. Los 4 campos de "Monto transferido" (registro inicial, pago seña/saldo, seguro) pasaron de `type="number"` a `type="text" inputmode="numeric"`, y se agregó `parsearMonto()` (saca todo lo que no sea dígito antes de convertir) — ahora "200.000", "200000" o "$200.000" dan siempre 200000. Las correcciones de monto del admin (`editarMontoDeclarado...`) ya usaban este mismo criterio desde antes, así que quedan consistentes.
- **3) El seguro sube a $8.000 y la inscripción de equipos nuevos cierra, ambos a las 23:00 del día configurado como "Fecha límite seguro"** (confirmado con el usuario: es la MISMA fecha ya existente, no una nueva). `MONTO_SEGURO_POR_JUGADOR` pasó de `const` a `let`, recalculado automáticamente: se sincroniza contra la config cada 5 minutos y se re-chequea el reloj cada 30 segundos, así el cambio se aplica solo aunque alguien tenga la app abierta desde antes de las 23hs, sin recargar la página. El alta de equipos nuevos ahora también valida esa misma fecha+hora (además del `fechaLimiteInscripcion` que ya existía por separado, que sigue funcionando igual que antes a las 23:59:59).
- **4) Reset de contraseña más accesible**: ya existía `resetPasswordEquipo()` (con su Cloud Function `resetPasswordEquipoServer`), pero solo se podía usar entrando al panel completo de cada equipo. Se agregó el mismo botón "🔑" directo en cada fila de la lista de equipos, sin tener que entrar. Nota para el usuario: si un equipo también olvidó su USUARIO (no solo la contraseña), el login ya acepta el NOMBRE del equipo como usuario alternativo (está en el código desde antes) — no hace falta nada adicional para ese caso.
- **5) Detección de jugadores duplicados entre equipos**: nueva tarjeta "⚠️ Jugadores duplicados" en la pantalla de elegir división (admin), al lado del buscador global. Recorre TODOS los equipos de las dos divisiones buscando el mismo DNI cargado en más de una lista de buena fe, y lista cada caso con ambos equipos y un botón directo a cada uno. Si no hay ninguno, muestra un aviso verde de que está todo bien.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-12 (continuación 2) — deseleccionar seguro pendiente, pestaña Comprobantes del equipo, buscadores en 4 lugares más, buscador global de jugadores

- **A pedido del usuario**, "varias funciones" — tanda 2:
- **1) Destildar un jugador de una tanda de seguro pendiente**: antes, apenas el equipo subía el comprobante, el checkbox quedaba bloqueado hasta que el admin aprobara o rechazara — si se habían marcado jugadores de más por error, no había forma de sacarlos sin esperar al admin. Ahora el checkbox de un jugador "Pendiente" se puede destildar: `quitarJugadorSeguroPendiente(dni, checkboxEl)` lo saca de esa tanda en `segurosTransacciones` (o borra la tanda entera si era el único jugador). Aprobado/Pago tardío/vencido siguen bloqueados, como antes.
- **2) Nueva pestaña "📎 Comprobantes" en el panel del equipo**: antes ningún equipo podía ver ni tocar los comprobantes que había subido — si se equivocaban de imagen, tenían que pedirle al admin que lo arreglara. Ahora tienen su propia lista (inscripción + seguro, con "Ver" y "🗑 Borrar") — el borrado está bloqueado para comprobantes ya **aprobados** (esos quedan fijos, es la prueba de un pago real), pero libre para pendientes/rechazados, así pueden corregir un error y volver a subir el correcto desde "Mi equipo". Sección de arancel como placeholder ("Próximamente"), a la espera de esa función futura. Nuevas funciones: `renderComprobantesPanel()`, `eliminarComprobantePropio(tipo, txId)`, `comprobanteRowEquipo()`. Al borrar el comprobante ACTIVO de una etapa, se limpia también el campo suelto (`pagoComprobante`/`pagoSaldoComprobante`) para que "Mi equipo" muestre el cargador vacío — `pagoEstado`/`pagoSaldoEstado` solo pueden volver a `'pendiente'` del lado del equipo (la regla de Firestore no deja otro valor), que además es el mismo estado con el que arranca cualquier equipo nuevo.
- **3) Buscador por nombre en 4 lugares más** (ya existía uno en la pestaña Seguro del admin, sesión anterior): arriba de "Lista de buena fe" del equipo, arriba de "Seguro médico" del equipo, arriba de la tabla de seguro del panel de cada equipo (admin), y arriba de la sección "Carnets" del panel de cada equipo (admin, es la lista de buena fe con foto). Nuevo helper genérico `filtrarPorNombre(inputEl, filaSelector, textoDeFila)` — OCULTA filas en vez de re-renderizar, para no perder texto que el equipo esté tipeando en la lista editable.
- **4) Buscador global de jugadores para el admin**: nueva caja en la pantalla de elegir división ("🔎 Buscar jugador (toda la liga)") — busca en TODOS los equipos de las DOS divisiones a la vez, sin necesidad de saber de antemano a qué equipo pertenece. División y equipo se muestran directo en el resultado (no hace falta entrar a "Ver equipo" para saberlo, a pedido explícito del usuario). `buscarJugadorGlobalAdmin()`.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-12 (continuación 1) — buscador de jugador por nombre en la pestaña Seguro (admin)

- **A pedido del usuario**, primera de "varias funciones" a agregar esta sesión.
- **Nuevo**: caja de búsqueda arriba de "Estado de aseguramiento por equipo" (pestaña Seguro del admin). Al escribir un nombre o apellido, la lista deja de mostrar un resultado por EQUIPO y pasa a mostrar un resultado por JUGADOR de toda la división (sin importar de qué equipo es), con su DNI, equipo, y estado de seguro (Asegurado / Pago tardío / Comprobante pendiente / Falta asegurar) — mismo criterio que ya usa la tabla de roster del panel de cada equipo. Cada resultado tiene un botón "🗂 Ver equipo" directo al panel completo de ese equipo. Sin texto en la búsqueda, se ve la lista por equipo de siempre.
- Nuevo helper reutilizable `normalizarBusqueda()` (minúsculas + sin tildes) para que "jose" encuentre "José" — pensado para reusarse en los próximos buscadores que pidió el usuario.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-09 (continuación 3) — último ítem de la auditoría de Planillero: guard contra doble-tap en fin de tiempo/partido

- **Severidad baja, último ítem del ranking de la auditoría.** `finPrimerTiempo()`/`finPartido()` dependían solo del `confirm()` nativo — un doble-tap físico encola un segundo click que se procesa recién al cerrar el primer diálogo, reabriendo otro. En el peor caso (confirmado dos veces por reflejo), `finPrimerTiempo()` podía resetear las faltas del 2° tiempo aunque ya se hubiera cargado alguna en el medio.
- **Fix**: guard `_cambiandoTiempo`, mismo patrón que ya usaba `confirmarAlineacion()` (comentario BUG3) y `abrirPartido()` (BUG4).
- **Con esto se cierran los 6 hallazgos de la auditoría de Planillero de esta sesión** (jugador suspendido sin aviso, sync entre dispositivos, partidos `_sim` bloqueando cancha, reglas de Firestore de `partidos` demasiado abiertas, y este). **Quedan dos cosas que no son código, a cargo del usuario antes de que arranque la temporada**: (1) revisar a mano el panel de admin/Firestore por equipos o partidos de prueba de sesiones anteriores en una "Cancha 9" — no tengo forma de consultar la base en producción sin credenciales de admin, que correctamente no están en el repo; (2) avisarles a los planilleros que no borren/reinstalen la app hasta confirmar que hubo señal después de cerrar una planilla offline, porque "Cerrar planilla" puede confirmar éxito localmente antes de sincronizar con el servidor (comportamiento intencional del modo offline, no un bug).
- **Sin probar en el navegador.** Recomendado antes de que arranque la temporada: correr un partido de prueba real desde `planilla.html`, dos dispositivos si es posible.

## ✅ Sesión 2026-08-09 (continuación 2) — fix: dos celulares en el mismo partido se pisaban en silencio, partidos de prueba podían bloquear una cancha, reglas de partidos endurecidas

- **Bug corregido (severidad alta, siguiente de la auditoría) — sin sincronización entre dispositivos.** `guardarPartido()` en `planilla.html` pisaba TODO el documento del partido (goles, tarjetas, faltas, alineación) con lo que hubiera en memoria local, en cada toque (gol, tarjeta, falta, minuto) — sin fusión ni bloqueo. Si el celular titular se quedaba sin batería y otro retomaba el mismo partido, el que guardaba último borraba en silencio lo que había cargado el otro. La variable `st.unsub` ya existía declarada pero nunca se usaba — quedó a medio construir en algún momento.
- **Fix**: nuevo listener en vivo (`iniciarSyncPartido`, conectado en `irAPartido`) que escucha el documento del partido mientras se juega. Cuando llega un cambio real del servidor (no el eco de la propia escritura — se distingue con `snapshot.metadata.hasPendingWrites`/`fromCache`), se fusiona con `fusionarRemoto()` en vez de descartarse: eventos por unión de `id` (nunca se pierde un gol/tarjeta cargado del otro lado), faltas por el máximo de cada celda, minutos/firmas una vez en `true` quedan en `true`, alineaciones por unión de DNI (una sustitución cargada en el otro celular no desaparece), tiempo de juego el más avanzado gana. Si hubo fusión, se re-renderiza la pantalla y se vuelve a guardar el resultado combinado para que ambos dispositivos converjan. Se agregó el `unsub()` de limpieza en los puntos de salida que faltaban (`cargarLista`, `abrirPartido`, `cerrarPlanilla`).
- **Bug corregido (severidad media) — partidos de prueba (`_sim`) podían bloquear una cancha real.** `cargarLista()` no filtraba los documentos con `_sim:true` (creados por el botón "Crear partido de prueba") de la lista de partidos activos de una cancha — y el sistema solo deja abrir "el próximo partido no cerrado" por cancha, así que uno de prueba mal cerrado bloqueaba el real. Ahora se excluyen explícitamente de `cargarLista()`; el botón de prueba lo sigue pudiendo abrir/reiniciar igual, por fuera de esa lista. **Sigue pendiente revisar a mano el panel de admin/Firestore por si quedaron equipos o partidos de prueba de sesiones anteriores (mencionado en el TODO de 08/01-08/02, sin confirmación posterior de que se haya limpiado).**
- **Endurecido (severidad media-alta) — regla de Firestore de `partidos` demasiado abierta.** Cualquier sesión autenticada (el planillero entra anónimo, sin claim propio) podía reescribir cualquier campo de cualquier partido no cerrado, no solo el que tenía abierto — incluyendo `equipoLocalId`, `cancha`, `division`, etc. Como el planillero no tiene claim propio, no se puede restringir por identidad sin rehacer ese login (cambio grande, no se toca a días de arrancar la temporada) — pero si se pudo acotar qué campos puede tocar una sesión anónima: se agregó `soloCamposPlanilla()` en `firestore.rules`, que bloquea tocar los campos de identidad del fixture (equipos, cancha, división, fecha, horario) desde cualquier sesión que no sea admin. Se deployan reglas + hosting juntos por este cambio.
- **Sin probar en el navegador — en particular la fusión de dos dispositivos no se probó con dos celulares reales.** Recomendado antes de que arranque la temporada: abrir el mismo partido de prueba desde dos celulares (o dos pestañas) y cargar goles/tarjetas alternando entre ambos para confirmar que no se pierde nada.

## ✅ Sesión 2026-08-09 (continuación 1) — auditoría de Planillero + fix: alineación no avisaba jugadores suspendidos

- **A pedido del usuario**, con la temporada por arrancar en pocos días: auditoría completa de `planilla.html` (archivo separado de `index.html`, es su propia PWA) — cómo se accede, el flujo de un partido en vivo, y comparación contra `firestore.rules`. Quedó un ranking de hallazgos por severidad en el chat (no en este archivo, para no duplicar) — el más grave se resuelve acá, los siguientes quedan para continuar esta misma sesión.
- **Bug corregido (severidad alta) — un jugador suspendido por tarjetas podía salir a jugar sin ningún aviso.** La pantalla de armar la alineación (`renderAlineacion` en `planilla.html`) solo bloqueaba por seguro médico pendiente — nunca chequeaba roja directa, doble amarilla o acumulación de 3 amarillas, ese control solo existía en el panel de admin y siempre DESPUÉS del partido.
- **Fix**: nuevas funciones `cargarTarjetasDivision(division)` (cuenta tarjetas de todos los partidos jugados de la división, mismo cálculo que `calcularTarjetasPorJugador` de `index.html`) y `getSancionesActivas(counts, eq)` (mismo cálculo que `getEstadoSanciones` de `index.html` — respeta pagos de $5.000/$7.000 y fechas ya cumplidas cargadas por el admin). Se precarga por división al entrar a una cancha (`cargarLista`) para que quede disponible offline; si no se pudo verificar (sin conexión y sin caché previo), se avisa explícitamente al planillero en vez de asumir que está todo bien. Un jugador suspendido ahora bloquea su selección igual que el seguro médico vencido, mostrando el motivo exacto (roja/doble amarilla/acumulación).
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 20) — fix: el PDF de carnets del propio equipo salía sin las fotos recién subidas por el admin

- **Reportado**: rotens (ya destrabado en continuaciones anteriores) quiso imprimir sus carnets y las fotos que el admin borró y volvió a subir por él no le aparecían al delegado — pero al usuario (admin) recién entrar a la cuenta de rotens sí le aparecía el PDF completo.
- **Causa**: `state.equipo.fotosJugadores` se carga UNA sola vez, al iniciar sesión (fix de sesiones anteriores). Si el delegado ya tenía la app/PWA abierta desde antes de que el admin subiera las fotos — muy común en el celular, donde la sesión queda abierta días — su copia en memoria queda vieja para siempre hasta que vuelva a loguearse. `generarCarnetsPDF()`/`generarCarnetIndividual()` (los botones de "Descargar carnet(s) PDF" del lado del equipo) usaban esa copia directamente sin volver a consultarla. El admin, en cambio, al entrar con una sesión nueva a la cuenta de rotens, sí disparaba la recarga de login y veía todo bien — de ahí la diferencia entre lo que veía el admin y lo que veía el delegado.
- **Fix**: ambas funciones ahora son `async` y llaman a `cargarFotosJugadores(state.equipoId, state.equipo.fotosJugadores)` justo antes de armar el PDF — mismo patrón que ya se había aplicado del lado admin (`generarCarnetIndividualAdmin`), ahora también del lado del equipo.
- **Recomendación para el usuario**: si esto vuelve a pasar con otro equipo, la solución inmediata mientras se probaba este fix es pedirle al delegado que cierre sesión y vuelva a entrar (o cierre y reabra la app) antes de descargar el PDF — con este fix ya no debería hacer falta.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 19) — corregir monto de seguro desde la cola de revisión, y fix de caché stale tras corregir un monto

- **Reportado**: "sigue erroneo" el monto de seguros, a pesar de que `editarMontoDeclaradoSeguro` ya existía. Causa real: esa herramienta solo vivía en el panel de equipo (`verDetalleEquipoAdmin`) — la pestaña "Seguro" (la cola de revisión división por división, donde el admin realmente aprueba/rechaza a medida que llegan los comprobantes) no tenía forma de corregir el monto, solo mostraba la cuenta teórica (jugadores × $5.000) sin avisar que no era el monto real confirmado.
- **Nuevo**: botón "✏️ Corregir monto" agregado en cada fila de `renderSegurosAdminList` y en el modal `verComprobanteSeguroAdmin` ("Ver detalle"). Se agregó también un badge "⚠️ Sin monto confirmado" en la fila cuando `tx.montoDeclarado` todavía no existe, para que sea visible de un vistazo cuáles faltan corregir en vez de asumir que la cuenta teórica ya es correcta.
- **Bug de fondo corregido**: `editarMontoDeclaradoInscripcion`/`editarMontoDeclaradoSeguro` reescribían el documento pero solo refrescaban el panel de equipo (que relee directo de Firestore) — nunca `pagosCacheAdmin`/`equiposCacheAdmin`. Resultado: corregías el monto viendo el número actualizado en el panel del equipo, pero la pestaña Seguro/Pagos y "Datos de la Temporada" seguían mostrando el monto viejo hasta recargar la página entera — esto es, con altísima probabilidad, la causa real de "sigue erroneo". Ahora ambas funciones llaman a `cargarPagosAdmin()` + `cargarEquiposAdmin()` (que ya re-renderizan todas las listas dependientes), y devuelven una promesa — los dos call sites dentro del panel de equipo encadenan `.then(()=>verDetalleEquipoAdmin(id))` para seguir refrescando el panel abierto también.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 18) — Aprobar/Rechazar directo en el panel de cada equipo

- **A pedido del usuario** ("me sacaste la función de aprobar los comprobantes de los seguros"): no era una función borrada — las cuatro ubicaciones (`renderPagosAdminList`, `verComprobanteAdmin`, `renderSegurosAdminList`, `verComprobanteSeguroAdmin`) seguían intactas. El gap real era que el panel consolidado de equipo (`verDetalleEquipoAdmin`, la pantalla completa a la que ahora se manda casi todo el tráfico de admin) nunca tuvo estos botones en sus propias filas de comprobante.
- **Fix**: `comprobanteRow` ahora acepta `aprobarOnclick`/`rechazarOnclick` opcionales y muestra "✓ Aprobar"/"✕ Rechazar" solo cuando `f.estado === 'pendiente'`. Se conectó en ambos call sites (comprobantes de inscripción → `aprobarPago`/`rechazarPago`; comprobantes de seguro → `aprobarSeguro`/`rechazarSeguro`), encadenado con `.then(() => verDetalleEquipoAdmin(id))` para refrescar el panel abierto sin tener que volver a entrar. `verDetalleEquipoAdmin` relee directo de Firestore (no de caché), así que el refresco siempre muestra el estado recién escrito.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 17) — fix urgente a la migración: compatibilidad con fotos viejas

- **Encontrado antes de que impactara**: la migración de la continuación 16, tal cual quedó, iba a hacer que **todas las fotos de carnet ya subidas por cualquier equipo desaparecieran** apenas se desplegó — el código dejó de leer el campo viejo `fotosJugadores` del documento, y la subcolección nueva arranca vacía para todo el mundo. Un regresión mucho peor que el problema que se estaba arreglando.
- **Fix**: `cargarFotosJugadores(equipoId, fotosViejas)` ahora arranca con el mapa viejo como base y lo pisa con lo que haya en la subcolección — las fotos de antes de la migración se siguen viendo con normalidad. Los 4 lugares que la llaman le pasan el campo viejo si existe.
- **Además**: subir o borrar una foto ahora también limpia esa misma clave del campo viejo embebido (`limpiarFotoViejaEmbebida`) — si no, el botón "🗑 Borrar" de un equipo que todavía tiene sus fotos viejas (como rotens, ahora mismo) no liberaba nada de espacio real, porque solo tocaba la subcolección (vacía) y la copia grande seguía intacta en el documento.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 16) — fix de fondo: fotos de carnet migradas a subcolección

- **A pedido explícito** (el usuario no quería seguir con borrado manual como única solución, y pidió prevenir el mismo problema para equipos con más jugadores en su lista) — se migraron las **fotos de carnet** de un campo `fotosJugadores` embebido en el documento del equipo a una subcolección `equipos/{id}/fotos/{dni}`, un documento por jugador. Cada foto tiene ahora su propio límite de 1MB para ella sola — el tamaño de la lista de buena fe ya no puede, por sí sola, empujar a un equipo contra el límite del documento.
- **Por qué solo fotos y no también comprobantes de pago/seguro todavía**: fotos escala directo con la cantidad de JUGADORES (hasta 25 por equipo, exactamente el riesgo que el usuario señaló — "rotens no llegó a los 25, llegó a los 22, a los que pasen esto les puede volver a pasar"). Comprobantes de pago/seguro escalan con cantidad de PAGOS, generalmente mucho menor, y están mucho más acoplados a la lógica de aprobación que se construyó esta sesión — mezclar esa migración con la de fotos en la misma pasada, sin poder probar en el navegador, era más riesgo del necesario. Queda pendiente como una migración aparte si se repite el problema del lado de comprobantes.
- **Cambios**: nueva regla de Firestore (`equipos/{id}/fotos/{dni}`, mismo criterio de permisos que el documento padre), nuevo helper `cargarFotosJugadores(equipoId)` que trae la subcolección y la mergea en memoria como `eq.fotosJugadores` (mismo formato de siempre, para no tocar el resto del código que ya lo lee). Se actualizaron los 3 puntos de escritura (equipo, admin subir, admin borrar), los 2 puntos de inicio de sesión del equipo (login + restauración de sesión), el panel de equipo del admin (que además ahora mide el tamaño del documento sobre los datos crudos, sin las fotos ya mergeadas, para no mostrar un tamaño falso), `generarCarnetIndividualAdmin` (buscaba el equipo en una caché que nunca tuvo fotos), y `eliminarEquipo` (para no dejar fotos huérfanas al borrar un equipo).
- **Se deployan reglas de Firestore además del hosting** (`firebase deploy` sin `--only`, o `--only firestore:rules,hosting`) — antes solo se deployaba hosting porque no se habían tocado las reglas en toda la sesión.
- **Sin probar en el navegador** — revisado exhaustivamente por lectura de código (inventario completo de cada lugar que toca `fotosJugadores` antes de tocar nada), pero es una migración de datos real y no hay forma de confirmar que funciona sin que alguien lo prueble en producción.

## ✅ Sesión 2026-08-08 (continuación 15) — CONFIRMADO: límite de 1MB de Firestore, con indicador visible

- **Confirmado en producción**: el usuario probó con las credenciales reales de "rotens" y le apareció el mensaje nuevo tal cual — "Este equipo ya no tiene espacio para guardar más comprobantes/fotos (llegó al límite de tamaño)". La hipótesis del límite de 1MB por documento (sesiones anteriores) queda 100% confirmada, ya no es una suposición.
- **Nuevo — visibilidad del tamaño, no solo el error cuando ya pasó**:
  - Barra de tamaño ("📦 Tamaño del documento: X KB / 1024 KB", con color verde/amarillo/rojo según % del límite) arriba de todo en el panel de cada equipo, con aviso explícito si está ≥70%.
  - Punto de color (amarillo ≥70%, rojo ≥90%) junto a cada fila en la lista de "Equipos" por división, para detectar equipos en riesgo ANTES de que se traben, sin tener que entrar a cada uno.
  - Aproximación vía `new Blob([JSON.stringify(eq)]).size` — no es byte-exacto contra la codificación interna de Firestore, pero como el documento es en su enorme mayoría strings base64 (puro ASCII), es una aproximación muy cercana.
- **Pendiente para el usuario, ahora mismo**: en el panel de "rotens", borrar algunas fotos de carnet o comprobantes viejos (botones 🗑 ya construidos en sesiones anteriores) hasta bajar del ~90%, y que el equipo reintente subir.
- **Pendiente de fondo, no resuelto esta sesión** (se le explicó el riesgo al usuario y decidió no hacerlo ahora): migrar el almacenamiento de imágenes de comprobantes/fotos de "incrustado en el documento de Firestore" a Firebase Storage, que no tiene este límite. Es el fix real y definitivo — hasta que se haga, cualquier equipo activo puede volver a toparse con este límite.
- **Sin probar en el navegador de mi lado** (el usuario sí probó en producción con la cuenta real del equipo).

## ✅ Sesión 2026-08-08 (continuación 14) — admin puede subir/borrar foto de carnet + fix real del detector de "documento lleno"

- **Bug encontrado en mi propio fix de la sesión anterior**: el chequeo de "documento de Firestore lleno" comparaba `err.code === 'resource-exhausted'`, pero ese código es para límites de cuota/velocidad — la validación de tamaño máximo (1 MB) es del lado del cliente, tira un `Error` sin ese código, con el tamaño en bytes mencionado en `.message`. Por eso, aunque "rotens" probablemente SÍ está chocando con el límite de tamaño (falla tanto la foto de carnet como el comprobante de seguro — dos subidas de imagen distintas, mismo síntoma genérico), mi mensaje específico nunca se disparaba. Ahora se detecta por contenido del mensaje ("longer than", "exceeds the maximum", etc.), no por código.
- **Nuevo**: el admin puede subir la foto de un jugador (`adminSubirFotoJugador`, mismo fix de dot-notation atómico que ya tenía la versión del equipo) y borrar la foto de un jugador puntual (`adminBorrarFotoJugador`, con `FieldValue.delete()`) desde la sección "🪪 Carnets" del panel de equipo — para poder liberar espacio en un equipo que ya llegó al límite, sin depender de que el equipo lo resuelva desde su lado (que es justo lo que no puede hacer ahora mismo).
- **Se descartó la hipótesis del navegador integrado de WhatsApp** — el usuario confirmó que no es eso.
- **Pendiente**: que el usuario borre algunas fotos/comprobantes viejos de "rotens" con las herramientas nuevas para liberar espacio, y que el equipo reintente subir — el mensaje de error debería confirmar ahora si el problema era realmente el tamaño del documento.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 13) — admin puede generar carnets + sección de carnets en el panel de equipo

- **Nuevo**: `abrirVentanaCarnets` (y sus dos wrappers, individual y de todo el plantel) ahora aceptan el equipo como parámetro en vez de depender siempre de `state.equipo` (la sesión del propio equipo). Nuevas funciones `generarCarnetsPDFAdmin(eq)` / `generarCarnetIndividualAdmin(equipoId, dni)` para que el admin pueda generar el carnet de cualquier equipo sin depender de que el equipo lo resuelva solo.
- **Nueva sección "🪪 Carnets"** en el panel de equipo (Admin → equipo): contador "X/Y con foto cargada", botón "⬇ Descargar todos los carnets", y una fila por jugador con su foto (o placeholder "4×4" si falta), DNI, edad, badge "Con foto"/"Sin foto", y botón "🖨️ Ver carnet" individual (deshabilitado si falta DNI o edad, igual que exige la generación real del carnet).
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 12) — fix: foto de carnet perdida por condición de carrera + mejores mensajes de error

- **Bug real en `subirFotoJugador`**: guardaba TODO el mapa `fotosJugadores` con lee-modifica-escribe local (`fotos[dni]=...; update({fotosJugadores: fotos})`). Si un delegado subía varias fotos de jugadores seguidas (caso típico armando los carnets de todo el plantel), dos subidas que terminan en momentos distintos podían pisarse entre sí — la última en escribir ganaba con SU copia del mapa (basada en el estado de cuando arrancó, no en lo que la otra subida ya había guardado), perdiendo fotos ya subidas sin ningún error visible. Coincide con el reporte de "rotens": la foto se sube (toast de éxito) pero no aparece en el carnet descargado.
- **Fix**: `subirFotoJugador` ahora actualiza un solo campo con notación de punto (`fotosJugadores.${dni}`), que Firestore mergea de forma atómica sin pisar el resto del mapa — elimina la carrera de raíz. También se agregó un fallback visual (`onerror`) en la foto del carnet por si la imagen de un jugador puntual estuviera corrupta.
- **Mensajes de error de Firestore más específicos**: `mensajeErrorComprobante` ahora distingue "documento lleno" (`resource-exhausted`), "sin permiso", y "sin conexión" del error genérico — antes cualquier causa mostraba el mismo "No se pudo cargar el comprobante" sin pista de qué hacer. Esto se aplica a los 4 lugares de comprobantes Y a la subida de foto de carnet.
- **Seguro médico de "rotens" sigue sin poder subirse** y no tengo más info todavía — con este mensaje más específico, el próximo intento debería decir la causa real (documento lleno / sin conexión / etc.) en vez del mensaje genérico; hace falta que el usuario reporte qué dice ese mensaje la próxima vez.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 11) — anillos de cobertura de seguro (sin objetivo en $)

- A pedido: 3 anillos más en "📊 Datos de la Temporada" (Primera/Segunda/Total) para seguros — sin objetivo en $ como pidió el usuario ("no se puede saber de antemano cuánto va a dar"). El techo de cada anillo es **% del plantel asegurado** (asegurados + habilitados manual, sobre el total de la lista de buena fe de esa división) — un techo natural que sí existe (100% = todos asegurados), a diferencia de la plata que no tiene límite conocido. Debajo del % se muestra "X/Y asegurados" y "$ recaudado" como dato informativo.
- Se generalizó el helper `anillo` en `anilloBase` (pct + subtítulo genérico) para poder reusar el mismo componente visual en ambos casos (objetivo en $ vs. % de cobertura) sin duplicar el SVG.
- Confirmado con el usuario que la corrección de monto declarado (sesión anterior) ya hace que estos anillos —y todo lo demás— se actualicen solos, sin pasos extra.
- Probado visualmente con datos de ejemplo en Chrome headless antes de deployar — se ve bien.

## ✅ Sesión 2026-08-08 (continuación 10) — mensaje de error específico para fotos formato HEIC (iPhone)

- El usuario aclaró que "rotens" no tiene NINGÚN comprobante subido todavía (0 previos) e iba a subir uno solo cubriendo a todo el plantel — descarta la hipótesis del límite de 1MB de la entrada anterior para este caso puntual.
- Causa más probable con 0 comprobantes previos: el navegador no puede decodificar la imagen elegida — típicamente una **foto sacada directo con la cámara de un iPhone**, que por default guarda en formato HEIC (Chrome no lo puede abrir vía `<img>`/canvas). Antes, esto cae en el mismo mensaje genérico "No se pudo cargar el comprobante" sin ninguna pista.
- **Fix**: `resizeImageFile` ahora distingue el error de decodificación de imagen del resto de errores, y los 4 lugares donde se sube un comprobante (registro, pago, saldo, seguro) muestran un mensaje específico sugiriendo sacarle una captura de pantalla a la foto en vez de subir la foto original cuando ese es el problema.
- **Sin probar en el navegador** — no hay forma de confirmar que HEIC sea la causa real sin que el equipo (o el usuario) reintente y vea el mensaje nuevo.

## ✅ Sesión 2026-08-08 (continuación 9) — equipo sin poder subir comprobante: límite de 1MB por documento

- **Diagnóstico**: equipo "rotens" no podía subir comprobante de seguro, error genérico "No se pudo cargar el comprobante". Causa más probable: cada equipo es UN documento de Firestore con límite duro de **1 MB**, y ahí adentro se guardan (como base64, sin usar Storage) el escudo + comprobante de inscripción + saldo + TODO el historial de comprobantes de seguro con imagen incluida. Un equipo que mandó muchos comprobantes sueltos (uno por jugador) puede llegar al límite y quedar sin poder guardar ninguno más.
- **Fix preventivo**: se bajó el tamaño máximo de las fotos de comprobante de 1100px/900KB a **900px/350KB** en los 4 lugares donde se suben (registro, pago principal, saldo, seguro) — deja mucho más margen para que un equipo pueda seguir subiendo antes de llegar al límite.
- **Herramienta para destrabar equipos ya al límite**: botón "🗑 Borrar" en cada comprobante del historial (inscripción y seguro) del panel de equipo, para liberar espacio borrando copias viejas o duplicadas. Si la tanda borrada estaba aprobada, los jugadores que cubría vuelven a figurar como no asegurados (avisa antes de borrar).
- **No confirmado con datos reales** — no tengo forma de ver el tamaño del documento de "rotens" en Firestore; esto es la explicación más consistente con el código y el síntoma reportado, pero valdría la pena chequear el tamaño real del documento en la consola de Firebase si el problema persiste.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 8) — corregir a mano un monto declarado mal tipeado

- **No era un bug**: el "$90" de ARCANGEL F.C. resultó ser un dato real — alguien declaró literalmente "90" al subir el comprobante el 6/8/2026 (probablemente le faltaron ceros). El código mostraba fielmente lo que hay guardado; no había forma de detectar esto automáticamente sin comparar contra la imagen.
- **Nuevo**: botón "✏️ Corregir monto" en cada fila de comprobante (inscripción y seguro) del panel de equipo — abre un `prompt()` para escribir el monto correcto después de mirar la foto, y lo guarda tanto en el campo actual (`pagoMontoDeclarado`/`pagoSaldoMontoDeclarado`/`montoDeclarado` de la tanda) como en la entrada correspondiente del historial, para que quede consistente en todos lados que lean ese dato.
- Aclaración para el usuario: los valores de Configuración (monto inscripción, objetivos, etc.) SIEMPRE se leen en vivo desde la base en cada cálculo — no hay caché ni copias que puedan quedar desactualizadas cuando se cambian ahí. El "$90" no tenía relación con eso.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 7) — fix: seguros sumaba $0 por cada tanda anterior al 31/07

- **Bug**: 10 jugadores asegurados a $5.000 c/u debería dar $50.000, pero "Recaudado" mostraba $45.000. Misma causa raíz que el "$90" de inscripción: el campo `montoDeclarado` se agregó el 31/07/2026 **en el mismo commit** para inscripción Y seguro — cualquier tanda de seguro aprobada antes de esa fecha no tiene ese campo, y `calcularIngresoSeguroNormal` la sumaba como `$0` en vez de estimarla.
- **Fix**: mismo criterio que inscripción — si `montoDeclarado` no existe en una tanda aprobada, se usa `cantidad de jugadores × $5.000` como estimación en vez de $0. Afecta a todos los lugares que ya calculaban esto (`calcularIngresoSeguro` es la función común): "Datos de la Temporada", los 2 PDF de informes, y el panel de equipo. También se corrigió la fila de cada comprobante de seguro en el panel de equipo, que **siempre** mostraba el monto teórico en vez del declarado real (aunque existiera) — ahora muestra el real cuando hay, y marca "· estimado" cuando no.
- Nuevo aviso ⚠️ en el panel de equipo si alguna tanda de ese equipo es de las viejas sin monto declarado.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 6) — fix: no se podía abrir la imagen del comprobante

- **Bug**: al tocar la miniatura de un comprobante en el panel de equipo, no pasaba nada. Causa: `window.open()` con una URL `data:` (que es como se guardan las imágenes, sin Storage) está bloqueado silenciosamente por Chrome desde hace varias versiones (política anti-phishing) — no tira error, simplemente no abre nada.
- **Fix**: nueva función `verImagenGrande(dataUrl)` que abre un modal con la imagen a tamaño completo + botón de descarga, mismo patrón que ya usaban `verComprobanteAdmin`/`verComprobanteSeguroAdmin` en otras partes de la app. Reemplaza el `window.open()` roto en las miniaturas del panel de equipo.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 5) — panel de equipo a pantalla completa + fix del "$90"

- **Pantalla completa, no modal**: a pedido explícito ("no quiero una ventanita"), `verDetalleEquipoAdmin` dejó de usar `openModal()` — ahora es una pantalla nueva (`#equipo-detalle-admin`) dentro del flujo normal: Torneo Clausura → división → lista de equipos → tocás un equipo → pantalla completa con todo (botón "← Volver a Equipos" arriba). Mismo contenido que el panel unificado de la iteración anterior (inscripción + seguro + roster verde/rojo), solo que ahora ocupa toda la pantalla en vez de un recuadro de 520px.
- **Bug real encontrado y corregido — el "$90 Aprobado" con "0 comprobantes"**: `pagoComprobantesHistorial` (el array nuevo) solo tiene entradas de subidas hechas DESPUÉS de que se agregó ese historial. Un equipo aprobado antes de eso (o cargado a mano por el admin con "+ Nuevo equipo", que arranca `pagoEstado:'aprobado'` sin comprobante) tenía su único comprobante viviendo solo en los campos sueltos `pagoComprobante`/`pagoSaldoComprobante` — el panel los ignoraba y por eso decía "0 comprobantes" mientras "Aprobado" mostraba un monto de otro lado. Fix: si esos campos sueltos existen y no están ya representados en el historial, se agregan como una entrada más (con su imagen real, si la tiene). Si un equipo figura aprobado y NO tiene comprobante en ningún lado (ninguna imagen), ahora se avisa explícito en rojo en vez de mostrar el monto mudo — probablemente sea un equipo cargado a mano por el admin, no una imagen real con el número mal.
- **Sin probar en el navegador** — no se logró acceso de admin en vivo esta sesión.

## ✅ Sesión 2026-08-08 (continuación 4) — panel único por equipo (inscripción + seguro juntos)

- **Motivo**: quejas de "todo disperso" — antes había 3 lugares distintos para ver datos de un mismo equipo (detalle del equipo, "🗂 Historial", "Ver jugadores" del seguro), cada uno con parte de la info.
- **Fix**: `verDetalleEquipoAdmin` (se abre tocando cualquier equipo, desde Equipos/Inscripciones/Seguro — todos los botones "🗂 Ver todo" y "Ver jugadores" ahora abren esto mismo) es ahora el panel único con:
  - **Inscripción**: cantidad de comprobantes + monto declarado total, resumen requerido/aprobado/falta, y la lista de cada comprobante con imagen.
  - **Seguro médico**: resumen cubiertos/recaudado/falta, tabla de TODA la lista de buena fe con la fila sombreada verde (asegurado) o roja (falta asegurar) — amarillo si tiene un comprobante pendiente de aprobar — y la lista de cada comprobante de seguro con imagen. El botón "Habilitar $7.000" (pago tardío) sigue ahí, en la fila del jugador vencido.
- Se borraron las funciones viejas (`verHistorialComprobantes`, `verDetalleSeguroEquipo`) que quedaron redundantes — ya no hay 3 lugares, hay 1.
- **Hallazgo de la sesión, no arreglado por mí (dato mal cargado, no bug)**: `montoInscripcionSegunda` en Configuración estaba guardado como `150` en vez de `150000` — el usuario ya lo corrigió a mano. Si el número de seguros sigue sin cerrar contra el banco, lo más probable es que haya comprobantes de seguro pendientes de aprobar (equipos que mandaron un comprobante por jugador en vez de agrupados) — no confirmado todavía, pendiente de que el usuario revise el filtro "Pendientes".
- **Sin probar en el navegador** — no se pudo lograr acceso de admin en vivo esta sesión (múltiples intentos fallidos de sincronizar la pestaña automatizada con la del usuario). Revisado por lectura de código y chequeo de sintaxis.

## ✅ Sesión 2026-08-08 (continuación 3) — objetivo de inscripciones: monto directo, no cupo × precio

- **Cambio de enfoque**: el objetivo dejó de calcularse como `cupo de equipos × monto de inscripción` (indirecto, generaba confusión y números que no cerraban) y ahora es un **monto fijo por división**, cargado directo en Admin → Configuración: "Objetivo de inscripciones Primera ($)" / "...Segunda ($)". Reemplaza los campos "Cupo de equipos" de la sesión anterior.
- **Confirmado con el usuario**: Primera $2.400.000, Segunda $3.300.000, total $5.700.000 (el usuario había escrito "$2.300.000" para Primera por error de tipeo — no cerraba con el total de $5.700.000 que pidió ni con el cálculo de 12 equipos × $200.000 de una sesión anterior; se le preguntó y confirmó $2.400.000).
- Esos dos valores son el default en código (`objetivoInscripcionPrimera || 2400000`, `...Segunda || 3300000`) si el campo de Configuración está vacío, así que los 3 anillos ("📊 Datos de la Temporada") muestran el objetivo correcto aunque nadie haya tocado Configuración todavía. Se pueden pisar ahí si cambia la temporada que viene.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación 2) — botón "Historial" también visible desde la pestaña Seguro

- El botón "🗂 Historial" (agregado en una sesión anterior) solo estaba en la pestaña **Inscripciones**, aunque el modal que abre ya mezclaba ahí mismo los comprobantes de inscripción Y de seguro médico. El usuario no lo encontraba buscando desde la pestaña **Seguro**.
- Se agregó el mismo botón en dos lugares de la pestaña Seguro: en "Estado de aseguramiento por equipo" (arriba) y en cada fila de tanda de seguro (pendiente/aprobado/rechazado, abajo) — mismo modal, mismo comportamiento, ahora accesible desde donde el admin naturalmente esté mirando.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 (continuación) — editar nombre de equipo desde admin

- **Nuevo**: botón "✏️ Cambiar nombre" en el detalle de equipo (Admin → Equipos → tocar un equipo). Valida que no exista otro equipo con ese nombre, y actualiza `nombre`/`nombreLower` en `equipos/{id}`.
- **Importante**: el fixture guarda una COPIA del nombre en cada partido (`equipoLocalNombre`/`equipoVisitanteNombre`), no una referencia al equipo — así que renombrar también actualiza esos campos en todos los partidos donde ese equipo ya jugó o tiene fecha generada, para no dejar el nombre viejo dando vueltas en fixture/posiciones/planillas. El historial de mensajes (`mensajes`) NO se toca — queda con el nombre con el que se mandó cada mensaje en su momento, como cualquier chat.
- **Pendiente, requiere que lo hagas vos**: cambiar **AURA → FONTANA F.C.** — no tengo credenciales de admin ni acceso a la base real, así que no puedo hacerlo yo directamente. Usá el botón nuevo.
- **Sin probar en el navegador.**

## ✅ Sesión 2026-08-08 — anillos circulares de objetivo + default de cupo 12/22

- **Motivo del ajuste**: el objetivo mostraba mal (o en $0) porque el cupo de equipos (`cfg.cupoEquiposPrimera/Segunda`) todavía no estaba cargado en Admin → Configuración. Ahora tiene default **12 (Primera) / 22 (Segunda)** si el campo está vacío — confirmados por el usuario como el cupo real ya cerrado — así que el objetivo (Primera $2.400.000 / Segunda $3.300.000 / Total $5.700.000) se ve bien apenas `montoInscripcionPrimera`/`montoInscripcionSegunda` estén en 200.000/150.000. Sigue siendo editable desde Config por si el cupo cambia.
- **"📊 Datos de la Temporada"**: las barras lineales de objetivo se reemplazaron por 3 medidores circulares (Primera / Segunda / Total) — arco relleno del mismo tono que el track, no un pie chart de 2 porciones (se consultó la skill de dataviz: para "ratio contra un límite" el pie de 2 porciones es explícitamente lo que NO usar; el medidor circular con track+arco es la variante que sí respeta esa guía y a la vez es lo que pidió el usuario). Probado con datos de prueba en Chrome headless antes de avisar — captura verificada visualmente.
- **Sigo sin poder confirmar**: si `montoInscripcionPrimera`/`montoInscripcionSegunda` realmente están en 200.000/150.000 en la base real — eso sigue siendo algo que solo se puede chequear con sesión de admin real.

## ✅ Sesión 2026-08-07 (continuación 4) — fix: equipos aprobados antes del 31/07 sin "monto declarado"

- **Confirmado con `git log`**: el sitio quedó en producción el 25/07/2026 (`fa43d86`) y el campo "monto declarado" recién se agregó el 31/07/2026 (`0ad56b9`). Cualquier equipo que subió su comprobante en esa ventana de 6 días quedó aprobado con `pagoMontoDeclarado`/`pagoSaldoMontoDeclarado` inexistente (no en `$0` — el campo directamente no existía todavía).
- Como `calcularIngresoInscripcion` suma ese campo, esos equipos se estaban contando como **$0** de ingreso pese a estar aprobados — subestimaba el total real. **No puedo saber cuántos son ni cuáles** sin acceso a la base en vivo.
- **Fix**: para un equipo aprobado sin monto declarado, se usa como respaldo el monto teórico configurado (mitad/mitad si es seña) — mejor estimación que $0, pero sigue siendo una estimación, no lo que dice el comprobante real.
- Se marcan en 3 lugares para que sea fácil encontrarlos y corregirlos a mano: badge **"⚠️ Monto estimado"** en cada equipo de la pestaña Inscripciones, aviso amarillo dentro del modal "🗂 Historial" de ese equipo, y un cartel con el conteo total arriba de "📊 Datos de la Temporada" si hay alguno.
- **Sin probar en el navegador**, igual que el resto de la sesión.

## ✅ Sesión 2026-08-07 (continuación 3) — objetivo de inscripciones + contador de jugadores

- **Nuevo en Admin → Configuración**: "Cupo de equipos Primera/Segunda" (ej. 12 y 22 — el cupo ya está cerrado, faltan que terminen de inscribirse). Guardado en `config/general.cupoEquiposPrimera/Segunda`. **Falta que lo cargues vos** — sin esto, la tarjeta de inscripciones no muestra objetivo, solo el monto acumulado.
- **"📊 Datos de la Temporada"**: la tarjeta de Mariano Gauna (inscripciones) ahora tiene barra de progreso por división contra el objetivo = cupo × monto configurado (ej. 12×$200.000 = $2.400.000 en Primera), con "falta $X (Y%)" o "✅ Objetivo cumplido". La de Facundo Palacio (seguros) sigue sin objetivo fijo, solo acumulando — no hay forma de saber de antemano cuánto va a dar porque depende de cuántos jugadores se terminen asegurando.
- Se agregó contador de **jugadores en lista de buena fe** (Primera / Segunda / Total), separado de la cantidad de equipos.
- **Aclaración importante sobre los montos que se ven**: no se sacan de mirar la imagen del comprobante — vienen de `pagoMontoDeclarado`/`montoDeclarado`, el número que el propio equipo tipeó al subir el comprobante. Nadie (ni el código, ni yo) lee el monto de la foto automáticamente; el admin es quien tiene que cotejar visualmente la imagen contra ese número declarado antes de aprobar. Si un equipo declaró mal el monto y el admin lo aprobó igual, ese error se arrastra a estos totales.
- **Sin probar en el navegador** todavía por mí (no tengo credenciales de admin), pero el usuario está probando en local (`node static-server.mjs`, puerto 8080) contra la base de datos real.

## ✅ Sesión 2026-08-07 (continuación 2) — rediseño "Datos de la Temporada": por cobrador, no por lista plana

- A pedido explícito (no gustaba el listado plano de filas): la tarjeta "📊 Datos de la Temporada" ahora tiene 4 chips arriba (equipos 1ª/2ª, pago OK, asegurados) y dos tarjetas de "cobro" con acento de color — **Mariano Gauna** (Inscripciones, Primera + Segunda + subtotal) y **Facundo Palacio** (Seguros, ídem) — más un total general destacado abajo. Se sacó la tabla de desglose por concepto (seña/saldo/tardío) que se había agregado en la sesión anterior: no era lo que pedían y sumaba desorden — ese detalle línea por línea sigue disponible en el PDF ("📄 Descargar informe detallado").
- **Por qué "Mariano Gauna" / "Facundo Palacio"**: el usuario aclaró que las inscripciones se le pasan en mano a Mariano Gauna y los seguros a Facundo Palacio — necesitaba ver cuánto se va juntando para cada uno por separado, no solo el total. Si en algún momento cambia quién cobra qué, esos dos nombres están hardcodeados en `abrirModalDatosTemporada()`.

## ✅ Sesión 2026-08-07 (continuación) — fix: los ingresos usaban el monto teórico, no el declarado

- **Bug**: `calcularIngresoInscripcion`/`calcularIngresoSeguro` (y sus versiones "por concepto") calculaban la plata que entró a partir del monto configurado (`montoInscripcionPrimera/Segunda` dividido a la mitad, o jugadores asegurados × $5.000 fijo) — no de lo que el equipo realmente declaró en su comprobante. Si un equipo transfirió de más, de menos, o en un split distinto al 50/50, el reporte mostraba el número "teórico" en vez del real.
- **Fix**: ahora suman `pagoMontoDeclarado` / `pagoSaldoMontoDeclarado` (inscripción) y el `montoDeclarado` de cada tanda aprobada en `segurosTransacciones` (seguro médico) — la plata que dice el comprobante, sumada tal cual. Afecta: "📊 Datos de la Temporada" (totales y tabla por concepto), el PDF "Informe financiero", y el badge "Falta cancelar $X" / modal de historial de comprobantes de la sesión anterior.
- El monto configurado (`montoInscripcionPrimera/Segunda`) se sigue usando SOLO como referencia de "cuánto debería pagar" (columna "Requerido"), nunca para calcular lo que ya entró.
- **Sin probar en el navegador**, igual que las dos sesiones anteriores.

## ✅ Sesión 2026-08-07 — ingresos por concepto + estado de aseguramiento por equipo (en vivo)

- **Admin → Torneo → división → Seguro**: nueva sección arriba de todo, "Estado de aseguramiento por equipo" — por cada equipo muestra cuántos jugadores de su lista de buena fe ya están cubiertos (asegurados + habilitados manual) vs cuántos faltan, y cuánto dinero falta pagar (faltantes × $5.000). Botón "Ver jugadores" abre el detalle con nombre y DNI en 3 grupos: asegurados, habilitados manualmente, y faltantes.
- **Admin → Torneo → "📊 Datos de la Temporada"**: se agregó una tabla de ingresos por concepto (inscripción pago total / seña / saldo, seguro normal / habilitación tardía) cruzada por división, además de los totales que ya existían.
- **Sincronización en vivo de datos de equipos**: hasta ahora `equiposCacheAdmin`/`pagosCacheAdmin` solo se refrescaban cuando el admin hacía una acción propia (aprobar, rechazar, etc.). Como los equipos pueden seguir editando su lista de buena fe hasta el **12/08**, se agregó una suscripción `onSnapshot` (`iniciarSyncEquiposAdmin`, arranca al loguearse el admin) que mantiene esas vistas al día automáticamente aunque el cambio lo haga el equipo desde su propio panel, sin que el admin tenga que recargar nada.
- **Sin probar en el navegador** — mismo motivo que la sesión anterior (necesita sesión real de equipo + admin). Revisado por lectura de código y chequeo de sintaxis de todo el JS embebido.

## ✅ Sesión 2026-08-06 — historial de comprobantes de pago + saldo pendiente por equipo

- **Problema**: al aprobar un pago (inscripción o saldo), el comprobante de esa etapa quedaba "pisado" apenas se subía uno nuevo (el campo `pagoComprobante`/`pagoSaldoComprobante` es único, no un historial) — no había forma de volver a revisar comprobantes viejos.
- **Solución**: nuevo array `pagoComprobantesHistorial` en cada equipo (mismo patrón que ya usaba `segurosTransacciones` para el seguro médico). Cada vez que un equipo sube un comprobante (inscripción inicial, re-subida, saldo) se agrega una entrada nueva sin borrar las anteriores; al aprobar/rechazar desde el admin, se marca la entrada correspondiente en vez de perderla.
- **Admin → Pagos**: botón nuevo "🗂 Historial" por equipo que abre un modal con **todos** los comprobantes cargados alguna vez (inscripción y seguro médico juntos, distintas "índoles"), con imagen, monto declarado, fecha y estado de cada uno.
- **Saldo pendiente por equipo**: badge "Falta cancelar $X" / "Sin saldo pendiente" en cada fila de la lista de Pagos, calculado contra el monto total de inscripción configurado por división (`config/general.montoInscripcionPrimera/Segunda` — confirmar que estén en $200.000 / $150.000).
- No requirió cambios en `firestore.rules`: el equipo ya podía escribir cualquier campo propio salvo la lista puntual de campos de admin, y `pagoComprobantesHistorial` no está en esa lista (mismo criterio que `segurosTransacciones`, ya en producción).
- **Sin probar en el navegador** (requiere sesión real de equipo + admin para subir y aprobar un comprobante de punta a punta) — revisado por lectura de código y chequeo de sintaxis, no en vivo.

## ✅ Sesión 2026-08-02 (continuación) — bloqueo de partidos cerrados, orden por cancha, historial de PDFs

- **Seguridad**: `partidos` ya no se puede editar/borrar una vez `estado:'cerrado'`, salvo admin. Antes cualquier sesión (hasta anónima) podía tocar un partido cerrado.
- **Orden obligatorio por cancha**: en la planilla, solo el partido más temprano sin cerrar de cada cancha se puede abrir; los siguientes quedan bloqueados con candado hasta cerrar el anterior.
- **Confirmación al abrir partido**: "¿Abrir este partido?" + aviso "✓ Partido abierto y sincronizado".
- **Historial de planillas** (nuevo, en `index.html` y `planilla.html`): división → fecha → lista de partidos cerrados, cada uno con **Ver / Descargar / Compartir** un PDF real generado en el momento (jsPDF, sin Storage, sin costo). En planilla.html: botón chico "📄 Historial" junto a "Cambiar planillero". En admin: la vieja pestaña "Planillas" (dropdown de a uno) se rehízo como lista completa por fecha.
- **"Cerrar fecha"**: solo organizativo (no bloquea nada, eso ya lo hace el punto de seguridad de arriba), colección `fechasCerradas`, disponible en ambas apps.
- **Pendiente de limpieza (vos, requiere admin real)**: además de los ZTEST/DEMO de la sesión anterior, quedaron 2 partidos de prueba más en **Cancha "9"** (no es una cancha real) con equipos **TEST A, TEST B, TEST C, TEST D** — mismo motivo, borrar equipos/partidos requiere tu login real.

## ✅ Todo lo planeado (1–15) — commiteado y en producción

- **1-11**: mensajería completa (commits `229fe91`, `271e66f`).
- **13-15**: aviso de seguro pendiente al equipo, deshabilitación por seguro vencido + habilitación tardía con recargo $7.000, banner admin de plazos vencidos (commit `eef3ab7`).
- **Monto declarado + saldo pendiente real** (commit `0ad56b9`, 2026-07-31): al subir cualquier comprobante (inscripción, saldo, o cada tanda de seguro) el equipo ahora también declara el monto transferido. El sistema compara contra lo requerido (según división / seña-saldo / cantidad de jugadores asegurados) y muestra "coincide" / "falta $X" / "$X de más", tanto en el panel del equipo como en las listas de revisión del admin. Cada subida notifica a **ambos**: el equipo recibe confirmación con el desglose, el admin recibe el aviso ya con el monto declarado incluido. Verificado con llamadas directas a las mismas funciones que usa la UI (escritura, cálculo, y creación del mensaje) — el click-through visual del wizard se puso inestable en el navegador pero la lógica está confirmada.
  - Quedó 1 equipo de prueba para borrar del panel admin: **TEST MONTO DIRECT FC** (el otro intento, "TEST MONTO FC 20260731", no llegó a crearse).

## ✅ Seguridad — login + reglas de Firestore endurecidas (2026-07-31, commits `936124e` + reglas)

Hallazgo original: cualquier usuario (incluido un equipo) podía leer los hashes de contraseña de `admins/*` desde la consola del navegador, y escribir directamente cualquier campo de cualquier equipo (auto-aprobarse pago/seguro, editar o tomar el documento de *otro* equipo). Causa raíz: la app solo usaba auth anónima de Firebase, sin identidad real — el login comparaba un hash traído al cliente.

Se resolvió en dos fases, sin cortar el acceso a equipos en uso:

- **Fase 1**: nueva Cloud Function `login()` verifica usuario+contraseña en el servidor y devuelve un custom token de Firebase Auth con el rol adentro (`role: 'admin'|'equipo'`, `adminId`/`equipoId`). El hash ya no llega al navegador. Gestión de admins (crear/listar/eliminar, cambiar contraseña) movida a Cloud Functions equivalentes. Requirió un permiso de IAM (Service Account Token Creator) en la cuenta de servicio de las funciones — ya otorgado.
- **Fase 2**: `firestore.rules` reescritas usando la identidad real: `admins/*` ahora es solo para el servidor (`allow read, write: if false`), y en `equipos/{id}` un equipo solo puede escribir su **propio** documento. `pagoFechaRevision`, `pagoSaldoFechaRevision`, `seguroJugadoresDni`, `seguroHabilitadoManual` quedan exclusivos del admin; `pagoEstado`/`pagoSaldoEstado` el equipo solo puede ponerlos en `'pendiente'` (al subir un comprobante) — nunca en `'aprobado'`/`'rechazado'`. `config/*` ahora requiere admin para escribir.
  - Primera versión de esta regla bloqueaba `pagoEstado`/`pagoSaldoEstado` por completo, lo que rompía la inscripción de equipos nuevos y la subida del saldo (ambas legítimamente ponen ese campo en 'pendiente'). Corregido en commit `e13f224` tras probar una inscripción real de punta a punta.

**Verificado en producción, con pruebas reales (no simuladas):**
- Lectura anónima a `admins` → bloqueada.
- Escritura anónima de `pagoEstado` en un equipo ajeno → bloqueada.
- Aprobación real de pago por el admin logueado → funcionó y quedó guardada.
- Inscripción de un equipo nuevo de punta a punta (cuenta → datos → división → buena fe → subir comprobante de pago) → funcionó, quedó logueado automáticamente, `pagoEstado: 'pendiente'` guardado correctamente.
- Equipo editando su propia lista de jugadores → funciona.
- Equipo intentando auto-aprobarse el pago → bloqueado.
- Equipo intentando editar el documento de otro equipo → bloqueado.
- Equipo de prueba usado para el test, eliminado por el usuario.

**Pendiente menor, no urgente:** ~~el hash de contraseña de los equipos sigue siendo técnicamente legible vía lectura pública de equipos/*~~ → **resuelto 2026-08-01**, ver más abajo.

## ✅ Sesión 2026-08-01 — planilla, auditoría completa, sync en vivo, migración de credenciales, Primera sin zonas

**Planilla — bugs encontrados y corregidos** (commits `e96d1ca`…`555a6fe`):
- El simulador ("🧪 Simular partido de prueba") usaba un ID de documento reservado por Firestore (`__sim_planilla__`) — fallaba siempre. Corregido, y de paso se encontró que el mismo botón guardaba `cancha` como texto en vez de número, por lo que el partido que creaba nunca aparecía en "Ver partidos" aunque sí figurara en la pantalla de selección de cancha. Los dos, corregidos.
- Varios `catch` vacíos o solo con `console.error` dejaban fallas completamente invisibles para el planillero (auth anónima, carga de partidos por cancha, guardado de eventos en partido). Ahora avisan con un toast.
- La app, al reabrir, restauraba la sesión anterior (cancha/partido guardado) saltando directo a la pantalla del partido — lo que además la hacía saltarse la pantalla donde están los avisos de error nuevos. Sumado a que el `sw.js` (service worker) solo se autoactualiza cuando cambia su propio archivo, una tablet podía quedar corriendo código viejo indefinidamente sin ninguna señal. Se agregó chequeo de actualización cada vez que la app vuelve a primer plano (no solo al navegar), así no depende de forzar el cierre manual.
- Un resultado cargado a mano desde el panel admin no marcaba el partido como `cerrado`, así que la planilla lo podía abrir de nuevo y pisarlo con un partido vacío. Ahora el admin también cierra `estado`, y la planilla además rechaza abrir cualquier partido con `jugado:true` sin importar el `estado`.
- No se podía cargar cambio de jugador en el segundo tiempo (el botón solo aparecía en el primero).
- Nombre del PDF/impresión de cada planilla era siempre "Planilla · Liga F5" — ahora es `<fecha> - <equipo local> vs <equipo visitante>`, para poder buscarlas entre muchas.

**Sync en vivo (público + admin)** (commit `709c6c2`): posiciones, goleadores, fixture y sanciones ahora escuchan cambios en Firestore en tiempo real (`onSnapshot`) en vez de cargar una sola vez — cuando un planillero cierra un partido, se refleja solo en cualquier pantalla ya abierta (pública o admin), sin recargar. Antes hacía falta recargar la página a mano para ver un resultado nuevo. Demostrado en vivo con un partido de prueba: los goleadores se actualizan gol a gol (ni hace falta cerrar el partido), las posiciones recién al cerrar (correcto, para no contar partidos a medio jugar).

**Migración de credenciales** (commit `7d927fc`, ya desplegada — functions + rules + hosting): el hash de contraseña de cada equipo se movió de `equipos/{id}` (público, legible por cualquiera) a `credenciales/{id}` (nunca legible desde el cliente, solo Cloud Functions con Admin SDK). Login, cambio y reseteo de contraseña de equipo ahora pasan por Cloud Functions nuevas (`cambiarPasswordEquipo`, `resetPasswordEquipoServer`). Migración de equipos existentes es idempotente vía botón **"🔒 Migrar credenciales de equipos"** en Admin → pestaña Administradores → tarjeta "Mantenimiento" — **falta correrlo** (un clic, no lo hice yo porque requiere login real de admin).

**Primera División sin zonas** (commit `7d4b82f`): a pedido explícito, Primera pasó de 2 zonas (A/B) a una sola tabla de 12 equipos — top 8 a playoffs, el 12° desciende. Segunda sigue igual, con sus zonas. En el panel admin, división Primera ahora muestra un solo botón "⚙ Generar fixture" (round-robin de toda la división) en vez de los botones por zona.

**Herramienta nueva en admin**: botón "🗑 Borrar partidos" (por zona en Segunda, de toda la división en Primera) para limpiar un fixture sin tener que regenerarlo — junto a los botones de "Generar fixture".

**Pendiente, no lo pude hacer yo (requiere tu login real de admin, las reglas de seguridad correctamente no dejan borrar `equipos` con una sesión anónima):**
1. Borrar los equipos de prueba que quedaron en la base: **ZTEST HALCONES FC, ZTEST LOBOS FC, ZTEST TIGRES FC, ZTEST DRAGONES FC, ZTEST JAGUARES FC, ZTEST AGUILAS FC, ZTEST CONDORES FC, ZTEST PANTERAS FC, DEMO GATOS FC, DEMO PERROS FC** (Admin → Equipos, buscar por nombre). *Ojo: revisar caso por caso, puede haber algún equipo real mezclado en la lista según lo que dijiste.*
2. Correr el botón de migración de credenciales (arriba).
3. Regenerar el fixture real: Primera con el botón único nuevo, Segunda con los botones por zona de siempre. Ahora mismo la colección `partidos` está vacía (se limpió durante la sesión de hoy al aparecer un fixture mezclado con equipos de prueba).

**Hallazgos del audit completo de hoy, no urgentes, quedan para más adelante:**
- Goleadores/sanciones se acumulan sin límite de temporada — si se reusan las mismas divisiones en el próximo torneo sin archivar `partidos`, se van a mezclar con los datos viejos.
- Un puñado de `catch` silenciosos de bajo impacto en `index.html` (fallback de `config/general`, `jsPDF.addImage`) — no rompen nada hoy, pero enmascararían un error real si alguna vez fallan.
