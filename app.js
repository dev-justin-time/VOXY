// FILE: app.js
import { initRenderer, initScene, animate } from './src/main.js';
import { Store } from './src/store.js';

// Initialize global state
Store.setState({
    currentPage: window.location.pathname.split('/').pop() || 'index.html',
    activeModel: null,
    bones: [],
    animationTracks: []
});

// Initialize 3D environment
const { renderer, scene, camera } = initRenderer();
initScene(scene, camera);

// Expose to window for module interoperability if needed
window.APP = { renderer, scene, camera, Store };

// Start loop
animate();