// FILE: src/boneAdjuster.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function adjustBoneWeight(geometry, boneIndex, weight) {
    const position = geometry.attributes.position;
    const skinIndices = geometry.attributes.skinIndex;
    const skinWeights = geometry.attributes.skinWeight;

    for (let i = 0; i < position.count; i++) {
        // Simple distance-based weight assignment for demo
        const y = position.getY(i);
        const calculatedWeight = Math.max(0, 1 - Math.abs(y - (boneIndex * 0.5)));
        
        skinIndices.setX(i, boneIndex);
        skinWeights.setX(i, calculatedWeight * weight);
    }
    skinIndices.needsUpdate = true;
    skinWeights.needsUpdate = true;
}