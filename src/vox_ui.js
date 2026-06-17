// FILE: src/vox_ui.js
import { addVoxelCreatures } from './vox_creat_template.js';

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-spawn-voxels')?.addEventListener('click', () => {
        addVoxelCreatures(window.APP.scene);
    });
    
    document.getElementById('btn-clear-voxels')?.addEventListener('click', () => {
        const state = window.APP.Store.getState();
        if (state.voxelCreatures) {
            state.voxelCreatures.forEach(c => window.APP.scene.remove(c));
            window.APP.Store.setState({ voxelCreatures: [] });
        }
    });
});