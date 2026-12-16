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

## Cómo funciona

- **Three.js** dibuja el juego; **MediaPipe Pose Landmarker** (modelo *lite*) ubica hombros y caderas en cada cuadro.
- Todo ocurre **en el dispositivo del jugador**. El vídeo no sale de él. El servidor solo entrega los archivos
  una vez (≈ 4 MB comprimidos; quedan en la caché) y guarda la tabla de récords.
- La librería de MediaPipe y el modelo van **incluidos** en el repositorio (`vendor/`, `models/`): no se usa ningún CDN.
- Calibración inicial: el jugador se queda quieto 1,5 s y luego prueba izquierda, derecha, agacharse y saltar.
  Las medidas van en "anchos de hombros", así que da igual lo lejos que esté de la cámara.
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

- Dispositivo apoyado a la altura del pecho; jugador a unos **2 metros**, con hombros y caderas a la vista.
- Buena luz de frente (no a contraluz).
- Si los giros cuestan, sube la **sensibilidad** en la pantalla de calibración.
- En teléfonos modestos la batería se gasta más rápido: la detección es el trabajo pesado.

## Desarrollo

```bash
npm install        # three, @mediapipe/tasks-vision, esbuild
npm run build      # copia MediaPipe a vendor/ y compila src/ en dist/game.js
npm run dev        # recompila al guardar
npm test           # pruebas del detector de movimientos con posturas sintéticas
```

- `src/motion.js`: puntos del cuerpo → girar / agacharse / saltar (con calibración).
- `src/pose.js`: cámara y MediaPipe.
- `src/game.js`: pista, física, obstáculos, puntos. `src/models.js`: modelos low-poly.
- `src/main.js`: pantallas y bucle. `src/audio.js`: sonidos sintetizados (sin archivos).
- `server/server.js`: servidor sin dependencias (archivos con gzip, récords, HTTPS local). `server/cert.js`: certificados.

El modelo `models/pose_landmarker_lite.task` es de Google (MediaPipe, Apache 2.0).
