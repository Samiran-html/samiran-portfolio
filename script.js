import * as THREE from "https://unpkg.com/three@0.158.0/build/three.module.js";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  innerWidth / innerHeight,
  0.1,
  1000
);
camera.position.z = 6;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
});
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(devicePixelRatio);

// TORUS (main element)
const torus = new THREE.Mesh(
  new THREE.TorusGeometry(2, 0.5, 16, 100),
  new THREE.MeshStandardMaterial({
    color: 0x00ffcc,
    emissive: 0x00ffcc,
    emissiveIntensity: 0.5,
    wireframe: true,
  })
);
scene.add(torus);

// LIGHT
const light = new THREE.PointLight(0x00ffcc, 2);
light.position.set(5, 5, 5);
scene.add(light);

// PARTICLES
const particlesGeometry = new THREE.BufferGeometry();
const count = 1000;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 25;
}

particlesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

const particles = new THREE.Points(
  particlesGeometry,
  new THREE.PointsMaterial({
    size: 0.02,
    color: 0x00ffcc,
  })
);

scene.add(particles);

// Mouse movement
let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX - innerWidth / 2) * 0.002;
  mouseY = (e.clientY - innerHeight / 2) * 0.002;
});

// Scroll effect
let scrollY = 0;

window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  // Rotate torus
  torus.rotation.x += 0.01;
  torus.rotation.y += 0.01;

  // Particles slow motion
  particles.rotation.y += 0.0008;

  // Camera follow mouse
  camera.position.x += (mouseX - camera.position.x) * 0.05;
  camera.position.y += (-mouseY - camera.position.y) * 0.05;

  // Scroll pushes scene slightly (depth effect)
  torus.position.y = -scrollY * 0.002;

  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});