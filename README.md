# Esquí — inclina el cuerpo ⛷️

Juego de esquí para el navegador que se controla **con el cuerpo, delante de la cámara**:

| Movimiento | Acción en el juego |
|---|---|
| Inclinarte a un lado (o dar un paso) | Girar |
| Agacharte | Posición de velocidad (vas más rápido) |
| Saltar | Saltar troncos y rocas |

Baja una pista infinita esquivando árboles y muñecos de nieve, salta troncos y rocas, pasa entre
las banderas de las puertas (cada puerta seguida sube la racha), usa las rampas y recoge monedas.
Tienes 3 vidas. También se puede jugar con **teclado** (← → ↓ Espacio) o **pantalla táctil**.

### Potenciadores

| | Duración | Efecto |
|---|---|---|
| 🧲 Imán | 10 s | Atrae las monedas cercanas |
| 🚀 Cohete | 6 s | Vuelas por encima de todo y recoges monedas en el aire |
| 🛡️ Escudo | 20 s | Aguanta un choque sin perder vida |
| ×2 Puntos dobles | 15 s | Todos los puntos valen el doble |
| ⏫ Supersalto | 12 s | Saltas mucho más alto |

### Dos jugadores con la misma cámara

El detector sigue a **dos personas a la vez**. Quien se ve a la izquierda de la pantalla controla
al jugador 1 (turquesa) y quien está a la derecha, al jugador 2 (morado). Cada uno tiene su mitad de
pantalla y bajan por la misma pista: las monedas que coge uno ya no están para el otro. Para empezar,
saltan los dos. Gana quien tenga más puntos cuando los dos se quedan sin vidas.
También se puede jugar a dos con teclado: **W A S D** y **flechas**.

### Carrera a la meta (1 o 2 jugadores)

Con 1 o 2 jugadores se puede escoger **Carrera a la meta** en una de cuatro pistas:
Verde (800 m), Azul (1500 m), Roja (2500 m) y Negra (4000 m). Aquí no hay vidas: caerse solo hace
perder tiempo. Gana quien cruce primero el arco de meta. En carrera no hay cohetes ni ventajas:
solo **escudos** y **turbos**, siempre de dos en dos (uno a cada lado) para que sea parejo. Cada pista se genera siempre igual, así que
los tiempos se pueden comparar. Los récords se guardan en el navegador y, si hay servidor, en una
tabla de mejores tiempos por pista (`data/race.json`), visible en **Récords**.

### Fantasma

Tu mejor bajada en cada pista se guarda y en la siguiente carrera aparece como un **esquiador
transparente** (y un punto blanco en la barra de progreso). Si le ganas, tu bajada pasa a ser el nuevo fantasma.

### Clima al azar, de día y de noche

Cada partida sortea un clima (y el menú va cambiando solo cada pocos segundos):
☀️ día soleado · 🌄 amanecer rosa · 🌅 atardecer dorado · ☁️ nublado · 🌨️ nevada · 🌫️ niebla espesa
(se ve muy poco) · 🌪️ ventisca (el viento empuja hacia un lado) · 🌙 noche estrellada · 🌌 aurora boreal.
De noche el esquiador lleva **linterna en el casco**. La nieve que cae es infinita y la mueve la
tarjeta gráfica (miles de copos sin gastar procesador); en la portada hay además copos grandes en
primer plano que se mueven con el ratón.

### Práctica guiada

**Práctica** es una pista corta con carteles que enseñan cada movimiento: izquierda, derecha,
agacharse, saltar, esquivar, turbo, puertas y meta. Se recomienda la primera vez.

### Vestuario

Las monedas de todas las partidas van a un monedero. En **Vestuario** se compran trajes
(10 en total, hasta el *Campeón de oro*) y se elige uno para cada jugador.

### Ajustes

Idioma (español / English) · volumen de música y efectos · gráficos ligeros o altos · detector
**rápido** o **preciso** (modelo *full*, más exacto y más pesado) · **modo sentado** (se gira con el
torso y se salta levantando los dos brazos; útil para jugar en silla) · dificultad (fácil, normal,
difícil; cambia la supervivencia) · sensibilidad.

### Turbos, giros y roces

- **Turbos**: placas de flechas azules en la nieve. Al pisarlas el esquiador sale lanzado unos
  segundos (la cámara se abre y aparecen líneas de velocidad).
- **Giro 360°**: al salir de una rampa el esquiador gira en el aire; si aterriza, +75 puntos.
- **¡Por poco!**: pasar rozando un árbol o una roca da +15 puntos.
- Con dos jugadores se avisa de cada **adelantamiento**.

### Música

Generada en el navegador (sin archivos). Empieza con acordes suaves y va sumando bombo, bajo,
batería, arpegio y melodía, y acelerando, a medida que se baja (150 m, 500 m, 1000 m). El cohete
la pone a tope. Música y efectos tienen su propio volumen en **Ajustes**.

### Gráficos y rendimiento

- El detector de cuerpos (MediaPipe) corre en un **hilo aparte** (Web Worker): el juego no se frena
  mientras analiza la cámara. Si el navegador no lo permite, vuelve a correr en el hilo principal.
- Por defecto, **Gráficos: ligeros**: un píxel de pantalla por píxel (sin multiplicar en pantallas
  retina) y sin sombras reales. **Gráficos: altos** sube la resolución y activa las sombras (con 1 jugador).
- Si el equipo no llega a ~50 cuadros por segundo, baja sola la resolución; si aun así va lento,
  quita las sombras y deja menos copos.

### App instalable y sin conexión

Con HTTPS (Render o la red local) el juego se puede **instalar** como app (botón 📲 en el menú o
"Añadir a pantalla de inicio"). Después de la primera visita abre **sin red**: todo queda guardado en
el dispositivo (los récords del servidor se envían cuando hay conexión). El botón ⛶ pone **pantalla
completa** y, mientras se juega, la pantalla no se apaga.

Cada esquiador, las monedas, las montañas y las nubes se dibujan con muy pocas piezas.

## Cómo funciona

- **Three.js** dibuja el juego; **MediaPipe Pose Landmarker** (modelo *lite*) ubica hombros y caderas en cada cuadro.
- Todo ocurre **en el dispositivo del jugador**. El vídeo no sale de él. El servidor solo entrega los archivos
  una vez (≈ 4 MB comprimidos; quedan en la caché) y guarda la tabla de récords.
- La librería de MediaPipe y el modelo van **incluidos** en el repositorio (`vendor/`, `models/`): no se usa ningún CDN.
- Calibración inicial: el jugador se queda quieto 1,5 s y luego prueba izquierda, derecha, agacharse y saltar.
  Las medidas van en "anchos de hombros", así que da igual lo lejos que esté de la cámara.
- El detector está afinado: filtro **One-Euro** (quita el temblor sin añadir retraso), el giro se
  **anticipa** entre una detección y la siguiente, la inclinación se ajusta al **alcance de cada persona**
  (lo que se inclinó en la calibración), el centro se **recoloca despacio** si el jugador se mueve de sitio,
  agacharse se mide con caderas y **rodillas**, y un salto exige que suban **hombros y caderas** a la vez
  (estirarse ya no cuenta), con un umbral que se adapta al temblor de cada cámara.
- Con dos personas, cada una conserva su jugador aunque se acerquen o se crucen.
- Avisos en pantalla si hay **poca luz** o las **caderas** quedan fuera del encuadre.
- La detección se ajusta sola a 12–24 veces por segundo según el dispositivo; el juego sigue a 60 fps.
- Si el jugador sale del encuadre, el juego se pausa solo y sigue cuando vuelve.

## Probar en Render

El repositorio incluye `render.yaml`. Render da **HTTPS** automáticamente, que es lo que exige el
navegador para usar la cámara.

1. En [Render](https://render.com): **New → Blueprint** y elige este repositorio
   (o **New → Web Service** con *Build command* `npm ci && npm run build` y *Start command* `npm start`).
2. Abre la URL `https://….onrender.com` en el teléfono o la PC, pulsa **Jugar con la cámara** y acepta el permiso.

> En el plan gratuito el servicio se duerme tras un rato sin uso (la primera carga tarda unos segundos)
> y la tabla de récords se borra cuando Render reinicia el servicio. Los récords personales quedan en cada navegador.

## Red local sin internet

Necesitas Node 18 o superior en el equipo que hace de servidor. No hace falta `npm install`:
el juego compilado, la librería y el modelo ya están en el repositorio.

```bash
npm start
```

La consola muestra las direcciones:

- `http://localhost:8080` — en el mismo equipo (la cámara funciona en *localhost*).
- `https://IP-DEL-SERVIDOR:8443` — para los demás dispositivos de la red.

Fuera de *localhost* los navegadores solo permiten la cámara con HTTPS. El servidor crea al arrancar su
propia autoridad de certificados (en `certs/`, sin openssl) y un certificado con las IP del equipo.
Para que los dispositivos confíen en él sin avisos, instala **una sola vez** en cada uno el archivo
`http://IP-DEL-SERVIDOR:8080/esqui-ca.crt`:

- **Android**: Ajustes → Seguridad → Cifrado y credenciales → Instalar un certificado → Certificado de CA.
- **iPhone/iPad**: abre el enlace en Safari, instala el perfil en Ajustes y luego actívalo en
  Ajustes → General → Información → Ajustes de confianza de certificados.
- **Windows**: doble clic → Instalar certificado → Equipo local → «Entidades de certificación raíz de confianza».
- **macOS**: doble clic → Acceso a Llaveros → abre el certificado → Confiar → Confiar siempre.

Sin instalarlo también funciona: el navegador muestra un aviso y basta con aceptar «Continuar de todos modos».

Variables opcionales: `PORT` (8080), `HTTPS_PORT` (8443), `NO_HTTPS=1`.

## Consejos para jugar con cámara

- Dispositivo apoyado a la altura del pecho; jugador a unos **2 metros** (dos jugadores: unos **3 metros**, separados), con hombros y caderas a la vista.
- Buena luz de frente (no a contraluz).
- Si los giros cuestan, sube la **sensibilidad** en la pantalla de calibración.
- En teléfonos modestos la batería se gasta más rápido: la detección es el trabajo pesado.

## Desarrollo

```bash
npm install        # three, @mediapipe/tasks-vision, esbuild
npm run build      # copia MediaPipe a vendor/, compila src/ en dist/ y genera sw.js
npm run dev        # recompila al guardar
npm test           # pruebas del detector de movimientos y del reparto de jugadores
```

- `src/motion.js`: puntos del cuerpo → girar / agacharse / saltar (con calibración) y reparto de personas entre jugadores.
- `src/pose.js`: cámara y MediaPipe.
- `src/game.js`: pista, física, obstáculos, puntos. `src/models.js`: modelos low-poly.
- `src/weather.js`: los climas. `src/snow.js`: nieve en la tarjeta gráfica. `src/frontsnow.js`: copos de la portada.
- `src/i18n.js`: textos en español e inglés. `src/records.js`: récords, fantasmas, monedero y trajes.
- `src/main.js`: pantallas y bucle. `src/audio.js`: efectos y `src/music.js`: música, sintetizados (sin archivos).
- `server/server.js`: servidor sin dependencias (archivos con gzip, récords, HTTPS local). `server/cert.js`: certificados.

Los modelos `models/pose_landmarker_lite.task` y `pose_landmarker_full.task` son de Google (MediaPipe, Apache 2.0).
