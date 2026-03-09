import * as THREE from 'three';

export const renderEffectsLayer = (): void => {
  const mount = document.getElementById('effects-layer');
  if (!mount) return;

  const renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const particles = new THREE.Points(
    new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute(Array.from({ length: 300 }, () => (Math.random() - 0.5) * 12), 3)
    ),
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.03 })
  );

  scene.add(particles);

  const animate = (): void => {
    particles.rotation.y += 0.001;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };

  animate();
};
