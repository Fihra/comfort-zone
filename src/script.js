import "./style.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";


const trees = [];

/**
 * Base
 */
// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);
camera.position.x = 1;
camera.position.y = 1;
camera.position.z = 1;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const directionalLight = new THREE.DirectionalLight( 0xffffff, 1.5 );
directionalLight.position.set(10, 10, 0);
scene.add( directionalLight );

const secondLight = new THREE.DirectionalLight(0x004b63, 1.5);
secondLight.position.set(0, 6, 35);
scene.add(secondLight);

// const helper = new THREE.DirectionalLightHelper( secondLight, 5 );
// scene.add( helper );

const planeGeo = new THREE.PlaneGeometry(15, 15, 15, 15);
const planeMaterial = new THREE.MeshStandardMaterial({
  color: 0x0B6623,
  side: THREE.DoubleSide,
  // wireframe: true
})

const plane = new THREE.Mesh(planeGeo, planeMaterial);
console.log("width: ", planeGeo.parameters.width, " Height: ", planeGeo.parameters.height);
plane.rotation.x = -Math.PI / 2;
scene.add(plane);

/*
 * Tree
 */

for(let i = 0; i < 100; i++){
  const tree = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 4, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x964B00})
  );
  
  /*
  * Tree Leaves
  */
  const leaf = new THREE.Mesh(
    new THREE.ConeGeometry(1, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x87F567})
  )
  const randomInterval = Math.round(Math.random(1, 10) * 10);
  // console.log(randomInterval);
  leaf.name = "leaves";
  leaf.mySpeed = randomInterval;
  leaf.position.set(0, 3, 0);
  tree.add(leaf);

  trees.push(tree);

}

console.log("plane: ", plane);

for(let t of trees){
    const randomX = Math.random(0, plane.x + 115) * 10 -  5;
    const randomY = Math.random(0, plane.z + 115) * 10 -  5;

    t.position.set(randomX, t.position.y, randomY);

    scene.add(t);
}

// scene.add(tree);

/**
 * Cube
 */
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xff0000})
);
scene.add(cube);

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

/**
 * Animate
 */
const clock = new THREE.Clock();
let lastElapsedTime = 0;




const planeCenter = new THREE.Vector3(0, 0, 0);
secondLight.target.position.copy(planeCenter);
scene.add(secondLight.target);

renderer.setAnimationLoop(() => {
  const elapsedTime = clock.getElapsedTime();
  const radius = 10;
  const deltaTime = elapsedTime - lastElapsedTime;
  const speed = elapsedTime / 2;
  lastElapsedTime = elapsedTime;

  // Animate cube
  cube.rotation.y = Math.sin(elapsedTime / 10);
  cube.rotation.z = elapsedTime / 2;

  for(let t of trees){
    
    const leaf = t.getObjectByName("leaves");
    // console.log("leaf: ", leaf);
    leaf.rotation.y = (elapsedTime / leaf.mySpeed);
    // leaf.rotation.z = Math.sin(elapsedTime / 2);
  }

  secondLight.position.x = Math.cos(speed) * radius;
  secondLight.position.z = Math.sin(speed) * radius;
  secondLight.position.y = 6;

  secondLight.target.position.copy(planeCenter);


  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);
});
