// FILE: src/rigging_ui.js
import { addBiped, addQuadruped, addRiggedBox } from './scene.js';
import { director } from './animation.js';
import { Store } from './store.js';

document.addEventListener('DOMContentLoaded', () => {
    const scene = window.APP.scene;
    
    document.getElementById('btn-scan-bones')?.addEventListener('click', () => {
        const state = Store.getState();
        const list = document.getElementById('bone-list');
        list.innerHTML = '';
        state.bones.forEach(bone => {
            const li = document.createElement('li');
            li.innerHTML = `<span>${bone}</span> <input type="checkbox" checked>`;
            list.appendChild(li);
        });
    });

    document.getElementById('btn-add-anim-track')?.addEventListener('click', () => {
        const moveId = document.getElementById('anim-move-id').value;
        const boneName = document.getElementById('anim-bone-name').value;
        const point = document.getElementById('anim-point').value;
        const steps = document.getElementById('anim-steps').value;
        const time = document.getElementById('anim-time').value;

        if (moveId && boneName && point) {
            director.addTrack({ scene_loc: "00:00", moveId, boneName, point, steps, time });
            document.getElementById('anim-output').textContent = JSON.stringify(director.getAllTracks(), null, 2);
        }
    });

    document.getElementById('btn-generate-frames')?.addEventListener('click', () => {
        const tracks = director.getAllTracks();
        let output = "GENERATED FRAME STEPS:\n";
        tracks.forEach(track => {
            const frames = director.generateFrameSteps(track);
            output += `\n--- Move: ${track.moveId} (${track.steps} steps over ${track.time}s) ---\n`;
            frames.forEach(f => {
                output += `Frame ${f.frame} | Time: ${f.time}s | Bone: ${f.bone} | Pos: [${f.position.x.toFixed(2)}, ${f.position.y.toFixed(2)}, ${f.position.z.toFixed(2)}]\n`;
            });
        });
        document.getElementById('anim-output').textContent = output;
    });
});

// Wire main page buttons if on index
if (document.getElementById('btn-add-biped')) {
    document.getElementById('btn-add-biped').addEventListener('click', () => addBiped(window.APP.scene));
    document.getElementById('btn-add-quad').addEventListener('click', () => addQuadruped(window.APP.scene));
    document.getElementById('btn-add-box').addEventListener('click', () => addRiggedBox(window.APP.scene));
    
    document.getElementById('btn-generate-pc').addEventListener('click', () => {
        const file = document.getElementById('pc-image-input').files[0];
        if (file) {
            import('./scene.js').then(mod => mod.addPointCloudFromImage(file, window.APP.scene));
        }
    });
}