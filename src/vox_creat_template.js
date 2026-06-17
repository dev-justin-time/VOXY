// FILE: src/vox_creat_template.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function addVoxelCreatures(scene) {
    const creatures = [];
    const mat = new THREE.MeshStandardMaterial({ color: 0x4caf50 });
    
    // 1. Slime (Single merged block with simple bone)
    const slimeGeo = new THREE.BoxGeometry(1, 1, 1, 2, 2, 2);
    const slime = new THREE.Mesh(slimeGeo, mat);
    slime.position.set(-2, 0.5, 0);
    scene.add(slime);
    creatures.push(slime);

    // 2. Voxel Dog
    const dogGroup = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, 0.8), new THREE.MeshStandardMaterial({ color: 0x795548 }));
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), new THREE.MeshStandardMaterial({ color: 0x795548 }));
    head.position.set(1, 0.5, 0);
    dogGroup.add(body, head);
    dogGroup.position.set(0, 0.5, 0);
    scene.add(dogGroup);
    creatures.push(dogGroup);

    // 3. Voxel Bird
    const birdGroup = new THREE.Group();
    const bBody = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 1.2), new THREE.MeshStandardMaterial({ color: 0xffeb3b }));
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.8), new THREE.MeshStandardMaterial({ color: 0xffc107 }));
    wingL.position.set(-0.5, 0.4, 0);
    const wingR = wingL.clone();
    wingR.position.set(0.5, 0.4, 0);
    birdGroup.add(bBody, wingL, wingR);
    birdGroup.position.set(2, 1.5, 0);
    scene.add(birdGroup);
    creatures.push(birdGroup);

    window.APP.Store.setState({ voxelCreatures: creatures });
}