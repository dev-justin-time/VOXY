// FILE: src/quadruped.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createBone } from './boneMaker.js';

export function createQuadrupedRig(scene) {
    const root = new THREE.Bone(); root.name = 'root';
    const spine = new THREE.Bone(); spine.name = 'spine'; spine.position.set(0, 0.5, 0.5); root.add(spine);
    const neck = new THREE.Bone(); neck.name = 'neck'; neck.position.set(0, 0.5, 0.5); spine.add(neck);
    const head = new THREE.Bone(); head.name = 'head'; head.position.set(0, 0.3, 0.3); neck.add(head);

    const skeleton = new THREE.Skeleton([root, spine, neck, head]);
    
    const rootHelper = createBone('quad_root', 0.5, 0xff9800);
    scene.add(rootHelper);

    return { skeleton, rootHelper };
}