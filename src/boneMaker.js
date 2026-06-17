// FILE: src/boneMaker.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function createBone(name, length = 1, color = 0x00bcd4) {
    const geometry = new THREE.CylinderGeometry(0.05, 0.05, length, 8);
    geometry.translate(0, length / 2, 0); // Pivot at base
    const material = new THREE.MeshBasicMaterial({ color, wireframe: true });
    const bone = new THREE.Mesh(geometry, material);
    bone.name = name;
    bone.userData.isBoneHelper = true;
    return bone;
}