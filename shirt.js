import * as THREE from 'https://unpkg.com/three@0.158.0/build/three.module.js';
//import { FontLoader } from 'three/addons/loaders/FontLoader.js';
//import { TextGeometry } from 'https://unpkg.com/three@0.158.0/examples/jsm/geometries/TextGeometry.js';


const canvas = document.getElementById('canvas');


const scene = new THREE.Scene();
const light = new THREE.AmbientLight(0xffffff, 2); // brighter
scene.add(light);
// //const light = new THREE.DirectionalLight( rgbaColor, 0.5 );
// //const light = new THREE.PointLight( 0xff0000, 1, 100 );
// //light.position.set( 50, 50, 50 );
// const hm = new THREE.HemisphereLight( 0xffffbb, 0x080820, 1 );
// scene.add( hm );


scene.add( light );


//object



const textureLoader=new THREE.TextureLoader();
const texture= textureLoader.load("texture.webp") ;
const texture2=textureLoader.load("texture3.jpg");
texture.colorSpace=THREE.SRGBColorSpace;


const geometry = new THREE.PlaneGeometry(2, 2);
const material = new THREE.MeshStandardMaterial({ map: texture });
const cube = new THREE.Mesh(geometry, material);
cube.position.x=1.5;


const geometry1 = new THREE.PlaneGeometry(2, 2);
const material1 = new THREE.MeshStandardMaterial({ map: texture2 });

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
//  renderer.render(scene, camera);






function animate() {
  requestAnimationFrame(animate);

  cube.rotation.x +=0.01;
  cube.rotation.y += 0.01;
  cube2.rotation.x += 0.01;
  cube2.rotation.y += 0.01;

 
  renderer.render(scene, camera);
}

animate();
