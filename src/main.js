import * as THREE from "three";
import { XRButton } from "three/addons/webxr/XRButton.js";
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { color } from "three/tsl";

let camera, scene, renderer, cube;
const loader = new EXRLoader();
const texture = await loader.loadAsync( 'hdr/bla.exr' );

const init = () => {
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#1a1a1a");

  camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.01,
    20
  );

  camera.position.set(0, 1.6, 3);

  renderer = new THREE.WebGLRenderer({antialias: true});
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;

  document.body.appendChild(renderer.domElement);
  document.body.appendChild(XRButton.createButton(renderer));

  const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
  scene.add(hemisphereLight);

  const cubeGeometry = new THREE.BoxGeometry(20, 0.1, 20);
  const cubeMaterial = new THREE.MeshStandardMaterial({color: "#44C5F8"})

  cube = new THREE.Mesh(cubeGeometry, cubeMaterial);

  cube.position.x = 2;
  scene.add(cube);

  
  				new THREE.TextureLoader().load( 'textures/equirectangular.png', function ( texture ) {

					texture.mapping = THREE.EquirectangularReflectionMapping;
					texture.colorSpace = THREE.SRGBColorSpace;

					pngCubeRenderTarget = pmremGenerator.fromEquirectangular( texture );
					pngBackground = texture;

				} );

  window.addEventListener("resize", onWindowResize);
}

const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.UpdateProjectionMatrix();
  renderer.setSize(window.innerWidth / window.innerHeight);
}

const animate = () => {
  renderer.setAnimationLoop(render);
}

const render = () => {
  // cube.rotation.x += 0.01;
  // cube.rotation.y += 0.005;
  renderer.render(scene, camera);
}



init();
animate();