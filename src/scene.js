// FILE: src/scene.js
import { createBipedRig } from './biped.js';
import { createQuadrupedRig } from './quadruped.js';
import { createSimpleRiggedBox } from './box_rigging.js';
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function addBiped(scene) {
    const rig = createBipedRig(scene);
    window.APP.Store.setState({ activeModel: rig, bones: ['root', 'spine', 'head'] });
    console.log('Biped added');
}

export function addQuadruped(scene) {
    const rig = createQuadrupedRig(scene);
    window.APP.Store.setState({ activeModel: rig, bones: ['root', 'spine', 'neck', 'head'] });
    console.log('Quadruped added');
}

export function addRiggedBox(scene) {
    createSimpleRiggedBox(scene);
    window.APP.Store.setState({ bones: ['box_root', 'box_mid', 'box_top', 'box_arm'] });
}

export function addPointCloudFromImage(file, scene) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            
            const positions = [];
            const colors = [];
            
            // 10 jittered samples per pixel
            for (let y = 0; y < canvas.height; y += 2) { // Skip every other for performance in demo
                for (let x = 0; x < canvas.width; x += 2) {
                    const i = (y * canvas.width + x) * 4;
                    const alpha = data[i + 3];
                    if (alpha > 128) {
                        const r = data[i] / 255;
                        const g = data[i + 1] / 255;
                        const b = data[i + 2] / 255;
                        const brightness = (r + g + b) / 3;
                        const zDepth = (1.0 - brightness) * 5.0; // Z based on brightness

                        for (let s = 0; s < 10; s++) {
                            const jitterX = (x / canvas.width - 0.5) * 10 + (Math.random() - 0.5) * 0.1;
                            const jitterY = -(y / canvas.height - 0.5) * 10 + (Math.random() - 0.5) * 0.1;
                            const jitterZ = zDepth + (Math.random() - 0.5) * 0.2;
                            
                            positions.push(jitterX, jitterY, jitterZ);
                            colors.push(r, g, b);
                        }
                    }
                }
            }
            
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
            
            const material = new THREE.PointsMaterial({ size: 0.05, vertexColors: true });
            const points = new THREE.Points(geometry, material);
            scene.add(points);
            console.log(`Generated ${positions.length / 3} points`);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}