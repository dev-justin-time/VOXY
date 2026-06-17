// FILE: src/main.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';
import { Store } from './store.js';
import { updateRiggedBox } from './box_rigging.js';
// UPDATE TO: src/main.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { initControls } from '../controls.js'; // Adjust path if needed
import { initGizmos, handleSceneClick } from './gizmos.js';
import { Store } from './store.js';
import { updateRiggedBox } from './box_rigging.js';

let renderer, scene, camera, controls, gizmos;

export function initRenderer() {
    const container = document.getElementById('canvas-container');
    if (!container) return {};

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    
    const grid = new THREE.GridHelper(20, 20, 0x333333, 0x222222);
    scene.add(grid);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(5, 10, 7);
    scene.add(dir);

    camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // 1. Initialize Controls
    controls = initControls(camera, renderer.domElement);

    // 2. Initialize Gizmos
    gizmos = initGizmos(scene, camera, renderer.domElement, controls);

    // 3. Add Click Listener for Selection
    renderer.domElement.addEventListener('pointerdown', (event) => {
        // Only select if not interacting with UI overlays
        if (event.target === renderer.domElement) {
            handleSceneClick(event, camera, scene, renderer.domElement, gizmos);
        }
    });

    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Expose to global APP namespace for other modules to access
    window.APP = { renderer, scene, camera, controls, gizmos, Store };

    return { renderer, scene, camera };
}

export function animate() {
    requestAnimationFrame(animate);
    
    // Update controls damping
    if (controls) controls.update();
    
    // Update procedural animations
    updateRiggedBox(0.016); 
    
    if (renderer && scene && camera) {
        renderer.render(scene, camera);
    }
}
let renderer, scene, camera, controls;

export function initRenderer() {
    const container = document.getElementById('canvas-container');
    if (!container) return {};

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    
    // Grid
    const grid = new THREE.GridHelper(20, 20, 0x333333, 0x222222);
    scene.add(grid);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(5, 10, 7);
    scene.add(dir);

    camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 10);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    return { renderer, scene, camera };
}

export function initScene(scene, camera) {
    // Scene setup logic handled by specific page modules
}

export function animate() {
    requestAnimationFrame(animate);
    if (window.APP?.controls) window.APP.controls.update();
    
    // Update procedural animations
    updateRiggedBox(0.016); // ~60fps delta
    
    if (window.APP?.renderer) {
        window.APP.renderer.render(window.APP.scene, window.APP.camera);
    }
}