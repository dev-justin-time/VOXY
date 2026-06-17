// FILE: src/biped.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createBone } from './boneMaker.js';

export function createBipedRig(scene) {
    const root = new THREE.Bone();
    root.name = 'root';
    
    const spine = new THREE.Bone();
    spine.name = 'spine';
    spine.position.y = 1.0;
    root.add(spine);

    const head = new THREE.Bone();
    head.name = 'head';
    head.position.y = 1.0;
    spine.add(head);

    const skeleton = new THREE.Skeleton([root, spine, head]);
    
    // Helper visualization
    const rootBone = createBone('root_helper', 1.0);
    const spineBone = createBone('spine_helper', 1.0);
    spineBone.position.y = 1.0;
    rootBone.add(spineBone);
    scene.add(rootBone);

    return { skeleton, rootBone };
}