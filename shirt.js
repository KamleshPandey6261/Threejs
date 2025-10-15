import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';
//import { FontLoader } from 'https://unpkg.com/three@0.158.0/examples/jsm/loaders/FontLoader.js';
//import { TextGeometry } from 'https://unpkg.com/three@0.158.0/examples/jsm/geometries/TextGeometry.js';


const canvas = document.getElementById('canvas');


const scene = new THREE.Scene();



//object



const textureLoader=new THREE.TextureLoader();
const texture= textureLoader.load("texture.webp") ;
const texture2=textureLoader.load("texture3.jpg");
texture.colorSpace=THREE.SRGBColorSpace;


const geometry = new THREE.PlaneGeometry(2, 2);
const material = new THREE.MeshBasicMaterial({ map: texture});
const cube = new THREE.Mesh(geometry, material);
cube.position.x=1.5;


const geometry1 = new THREE.PlaneGeometry(2, 2);
const material1 = new THREE.MeshBasicMaterial({ map: texture2});
const cube2 = new THREE.Mesh(geometry1, material1);
scene.add(cube,cube2);
cube2.position.x=-1.5;



const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 3;

scene.add(camera)


const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);







function animate() {
  requestAnimationFrame(animate);

  cube.rotation.x +=0;
  cube.rotation.y += 0;
  cube2.rotation.x += 0;
  cube2.rotation.y += 0;

 
  renderer.render(scene, camera);
}

animate();
