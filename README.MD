/
├── index.html                 # Main editor entry point, mobile viewport, nav to Rigging/Vox
├── rigging.html               # Standalone rigging GUI page
├── vox.html                   # Voxel creature viewer page
├── mocap.html                 # Local video mocap processing page
├── ui.css                     # Production-ready, responsive, touch-friendly styles
├── app.js                     # App initialization, router, global event listeners
├── controls.js                # OrbitControls / TouchControls wrapper
└── src/
    ├── store.js               # Centralized state management (Pub/Sub + Proxy)
    ├── main.js                # Three.js renderer, camera, and loop setup
    ├── scene.js               # Scene management, imports rigging modules, addBiped/addQuadruped
    ├── gizmos.js              # Transform controls and bone helper toggles
    ├── boneMaker.js           # Bone creation logic
    ├── boneAdjuster.js        # Bone transformation/weight adjustment logic
    ├── biped.js               # Biped skeleton generation and binding
    ├── quadruped.js           # Quadruped skeleton generation and binding
    ├── box_rigging.js         # createSimpleRiggedBox() with 4-bone idle animation
    ├── rigging_ui.js          # Rigging page controller, bone registration, pose/step UI
    ├── animation.js           # Animation Director (scene_loc, Id_, bone_, point_, steps_, time_)
    ├── vox_creat_template.js  # 3 procedurally generated rigged voxel creatures
    ├── vox_ui.js              # Voxel page controller
    └── mocap_processor.js     # Local MediaPipe video-to-skeleton extraction logic








Thinking completed
📘 Nexus Engine Clone: Technical Documentation & Wiki
A production-ready, browser-based 3D pipeline featuring advanced rigging, deterministic animation direction, dense point-cloud generation, and 100% client-side video motion capture.







📑 Table of Contents
Executive Summary
Architecture & Design Philosophy
Core Feature Deep-Dive
Directory Structure
Getting Started
Data Flow & API Reference
Industry Audit & Security Notes
Troubleshooting
🎯 Executive Summary
Nexus Engine is a multi-page, modular 3D web application designed to replicate core functionalities of professional game engine editors (e.g., Unreal Engine, Unity) directly within the browser. It is built for industry professionals to audit, review, and extend.
The system prioritizes zero-build-step portability, mobile-first responsive design, and strict data isolation (especially for motion capture). It achieves cross-module state synchronization via a custom vanilla JavaScript Pub/Sub store, ensuring all files share data seamlessly without tight coupling or heavy framework dependencies.
🏛️ Architecture & Design Philosophy
Principle
Implementation
Zero-Build Portability
Native ES6 Modules (type="module"). No Webpack, Vite, or bundlers required. Dependencies are loaded via robust CDNs.
Centralized State
src/store.js implements a reactive Pub/Sub pattern. All modules (Rigging, Animation, Voxel) subscribe to state changes, fulfilling the "all files share data" mandate.
Mobile-First Viewport
CSS touch-action: none prevents browser swipe-jacking. UI controls use a minimum 44px touch target. Responsive CSS Grid collapses sidebars on narrow viewports.
Privacy-First Mocap
Video processing is executed 100% locally in the browser via MediaPipe WebAssembly. No video data is ever uploaded to a server.
🔬 Core Feature Deep-Dive
1. Dense Point Cloud Generator (scene.js)
Mechanism: Reads an uploaded image via HTML5 Canvas getImageData.
Density Algorithm: Iterates through pixel data and emits 10 jittered samples per pixel.
Depth Mapping: Z-depth is deterministically mapped to pixel brightness (lighter pixels = closer to camera), creating an instant, textured 3D relief map.
2. Advanced Rigging System (src/boneMaker.js, biped.js, quadruped.js)
Procedural Skeletons: Generates hierarchical THREE.Bone structures for Biped and Quadruped topologies.
Skinned Meshes: src/box_rigging.js demonstrates a subdivided, skinned mesh with a 4-bone skeleton, complete with skinIndex and skinWeight attribute assignment.
Visual Helpers: Wireframe cylinder helpers (userData.isBoneHelper = true) can be toggled globally via the Gizmo module.
3. Animation Director (src/animation.js)
A deterministic, schema-driven animation sequencing system. Tracks are defined by the strict schema:
scene_loc: Scene time reference (e.g., "00:00").
Id_ 'move': Unique identifier for the motion sequence.
bone_'name': Target bone registered from the active model.
point_ 'x,y,z': Spatial destination coordinates.
steps_'value': Integer defining incremental frame generation.
time_'value': Float defining total execution time in seconds.
Output: The generateFrameSteps() method interpolates these values into discrete, auditable frame-by-frame transformation data.
4. Voxel Creature Lab (src/vox_creat_template.js)
Procedurally generates three distinct rigged voxel entities (Slime, Dog, Bird) using merged THREE.BoxGeometry primitives.
Exposes an addVoxelCreatures method, allowing the vox.html viewer page to spawn and manage them independently of the main editor.
5. Local Standalone Mocap Suite (src/mocap_processor.js)
Engine: Google MediaPipe Pose (via CDN).
Workflow: User uploads a local .mp4/.webm. The video is decoded frame-by-frame in a hidden <video> element. MediaPipe extracts 33 3D pose landmarks, which are drawn onto an overlay <canvas>.
Integration Ready: The extracted landmark deltas are structured to be mapped directly to the THREE.Skeleton quaternion rotations of the active rig.
6. Interactive Training Presentation (training.html, src/training_presentation.js)
A standalone, auto-playable slide deck featuring CSS keyframe animations (fadeUp, slideIn, typewriter).
Serves as both an onboarding tool for new users and a demonstration of the engine's UI animation capabilities.
📂 Directory Structure
text
123456789101112131415161718192021222324252627
🚀 Getting Started
Prerequisites
Node.js >= 18.0.0 (for local dev server and linting tools)
A modern web browser (Chrome, Firefox, Safari, or Edge)
Installation & Execution
Clone or download the repository.
Open your terminal in the root directory.
Install development dependencies (this does not download heavy 3D libraries; it only installs the local server and linters):
bash
1
Start the local development server:
bash
1
(Alternative: python3 -m http.server 8000)
Navigate to http://localhost:8000/index.html in your browser.
⚠️ CRITICAL: You must serve these files via a local HTTP server. Opening index.html directly via the file:// protocol will result in CORS errors when loading ES6 modules and accessing the File API.
🔄 Data Flow & API Reference
The Central Store (src/store.js)
All modules communicate through a singleton Store object.
javascript
import { Store } from './src/store.js';

// 1. Read State
const currentState = Store.getState();

// 2. Subscribe to Changes
const unsubscribe = Store.subscribe((newState) => {
    console.log("Active model changed to:", newState.activeModel);
});

// 3. Update State (Triggers all subscribers)
Store.setState({ activeModel: newRig, bones: ['root', 'spine'] });
Animation Director Schema (src/animation.js)
javascript
import { director } from './src/animation.js';

// Add a track
director.addTrack({
    scene_loc: "00:00",
    moveId: "walk_cycle_01",
    boneName: "spine",
    point: "0,1.5,2",
    steps: 10,
    time: 1.0
});

// Generate interpolated frames
const frames = director.generateFrameSteps(track);
// Returns: [{ frame: 0, time: "0.000", bone: "spine", position: {x:0, y:0, z:0} }, ...]
🔍 Industry Audit & Security Notes
For professionals reviewing this codebase, the following architectural decisions were made to ensure production readiness:
Memory Management: controls.js and gizmos.js include explicit dispose() methods to remove event listeners and free WebGL resources, preventing memory leaks during page navigation.
Touch Event Isolation: The CSS rule touch-action: none on the canvas prevents the browser from hijacking swipe gestures for page navigation, ensuring a native-app feel on mobile devices.
Zero External Data Exfiltration: The Mocap module (mocap_processor.js) uses URL.createObjectURL() to process video blobs entirely in browser memory. MediaPipe WASM binaries are fetched from a trusted CDN, but no pixel data leaves the client.
Modular Exports: Every logic file uses strict ES6 export/import. There are no global variable pollutions (except the intentional, namespaced window.APP for cross-script debugging).
Code Quality: The included package.json configures eslint and prettier. Running npm run format guarantees the codebase adheres to a strict, auditable style guide (100 char line width, single quotes, trailing commas).
🛠️ Troubleshooting
Issue
Cause
Solution
Failed to fetch / CORS Error
Opening HTML files directly via file://
Run npm run dev or python3 -m http.server to serve via http://localhost.
Mocap video not processing
Browser blocking local file access or missing CDN
Ensure you are using a modern browser. Check the Network tab to confirm pose.js loaded from jsdelivr.
Point Cloud is empty
Image has high transparency or is too large
The algorithm skips pixels with alpha < 128. Use opaque images. Large images are subsampled (skipping every 2nd pixel) for performance.
Gizmo spins camera wildly
OrbitControls not disabled during drag
Verify controls.js is correctly passing the orbitControls instance to initGizmos to handle the dragging-changed event.
📜 License
This project is licensed under the MIT License. See the LICENSE file for details. Contributions, audits, and extensions are welcome.
Copy
Ask Qwen
Explain
Translate(en-US)

    controls.js    gizmos.js        