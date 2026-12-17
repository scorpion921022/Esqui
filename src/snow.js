// Nieve "real" e infinita, calculada por la tarjeta gráfica: miles de copos redondos y suaves de
// distintos tamaños que caen, se mecen y se repiten sin fin alrededor de la cámara. El procesador
// no mueve ni un copo: solo pasa el tiempo, el viento y lo que avanza el esquiador.
import * as THREE from 'three';

export const SNOW_MAX = 12000;
const BOX = new THREE.Vector3(80, 26, 110);   // caja que se repite: ancho, alto, largo

export function makeSnow() {
  const g = new THREE.BufferGeometry();
  const seed = new Float32Array(SNOW_MAX * 4);
  for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SNOW_MAX * 3), 3));
  g.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  g.setDrawRange(0, 1500);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uFall: { value: 1.4 }, uWind: { value: 0 }, uFlow: { value: 0 },
      uSize: { value: 1 }, uScale: { value: 400 }, uColor: { value: new THREE.Color(0xffffff) },
      uOpacity: { value: 0.9 }, uFar: { value: 90 }, uBox: { value: BOX },
    },
    vertexShader: `
      attribute vec4 seed;
      uniform float uTime, uFall, uWind, uFlow, uSize, uScale, uFar, uOpacity; uniform vec3 uBox;
      varying float vA;
      void main() {
        float k = 0.55 + seed.w * 0.9;                 // los copos grandes caen más rápido
        vec3 p = seed.xyz * uBox;
        p.y = mod(p.y - uTime * uFall * k, uBox.y);
        p.x = mod(p.x + uWind * (0.6 + 0.8 * seed.w) + sin(uTime * (0.7 + seed.w) + seed.x * 40.0) * 0.7, uBox.x);
        p.z = mod(p.z + uFlow, uBox.z);
        p -= vec3(uBox.x * 0.5, 1.0, uBox.z - 18.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = uSize * (0.06 + 0.14 * seed.w * seed.w) * uScale / max(d, 0.5);
        vA = uOpacity * smoothstep(0.4, 2.5, d) * (1.0 - smoothstep(uFar * 0.6, uFar, d));
      }`,
    fragmentShader: `
      uniform vec3 uColor; varying float vA;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.12, r) * vA;
        if (a < 0.01) discard;
        // borde un poco más oscuro: así los copos se ven también sobre la nieve blanca
        vec3 c = mix(uColor * vec3(0.72, 0.78, 0.88), uColor, smoothstep(0.42, 0.18, r));
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  pts.renderOrder = 3;
  return pts;
}
