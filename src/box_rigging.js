// FILE: src/box_rigging.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { adjustBoneWeight } from './boneAdjuster.js';

let riggedBoxMesh = null;
let boxSkeleton = null;

export function createSimpleRiggedBox(scene) {
    const geometry = new THREE.BoxGeometry(1, 2, 1, 4, 8, 4);
    
    // Prepare skinning attributes
    const count = geometry.attributes.position.count;
    geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(new Uint16Array(count * 4), 4));
    geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(new Float32Array(count * 4), 4));

    const bones = [];
    const root = new THREE.Bone(); root.name = 'box_root'; bones.push(root);
    const mid = new THREE.Bone(); mid.name = 'box_mid'; mid.position.y = 1.0; root.add(mid); bones.push(mid);
    const top = new THREE.Bone(); top.name = 'box_top'; top.position.y = 1.0; mid.add(top); bones.push(top);
    const arm = new THREE.Bone(); arm.name = 'box_arm'; arm.position.set(0.6, 0.5, 0); mid.add(arm); bones.push(arm);

    boxSkeleton = new THREE.Skeleton(bones);

    // Assign weights
    adjustBoneWeight(geometry, 0, 1.0); // root
    adjustBoneWeight(geometry, 1, 1.0); // mid
    adjustBoneWeight(geometry, 2, 1.0); // top
    adjustBoneWeight(geometry, 3, 1.0); // arm

    const material = new THREE.MeshStandardMaterial({ 
        color: 0x00bcd4, 
        wireframe: false,
        skinning: true 
    });
    
    riggedBoxMesh = new THREE.SkinnedMesh(geometry, material);
    riggedBoxMesh.add(root);
    riggedBoxMesh.bind(boxSkeleton);
    scene.add(riggedBoxMesh);
    
    return riggedBoxMesh;
}

export function updateRiggedBox(delta) {
    if (!boxSkeleton) return;
    const time = performance.now() * 0.001;
    // Subtle procedural idle animation
    boxSkeleton.bones[1].rotation.z = Math.sin(time * 2) * 0.05; // mid sway
    boxSkeleton.bones[3].rotation.z = Math.sin(time * 3) * 0.1;  // arm swing
    boxSkeleton.bones[3].rotation.x = Math.cos(time * 2) * 0.1;
}