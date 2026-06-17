// FILE: src/gizmos.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { TransformControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/TransformControls.js';
import { Store } from './store.js';

let transformControl = null;
let boneHelpersVisible = true;

/**
 * Initializes the Transform Gizmo for manipulating objects and bones.
 * 
 * @param {THREE.Scene} scene - The main scene.
 * @param {THREE.Camera} camera - The active scene camera.
 * @param {HTMLElement} domElement - The canvas container element.
 * @param {OrbitControls} orbitControls - The main camera controls (to disable during gizmo drag).
 * @returns {Object} An API object with gizmo control methods.
 */
export function initGizmos(scene, camera, domElement, orbitControls) {
    transformControl = new TransformControls(camera, domElement);
    transformControl.setSize(0.8); // Slightly larger for better mobile touch targets
    
    // Critical: Disable orbit controls while dragging the gizmo to prevent camera jitter
    transformControl.addEventListener('dragging-changed', function (event) {
        orbitControls.enabled = !event.value;
    });

    // Update store when an object is selected/deselected via gizmo
    transformControl.addEventListener('change', () => {
        if (transformControl.object) {
            Store.setState({ 
                selectedObject: transformControl.object,
                selectedObjectName: transformControl.object.name 
            });
        }
    });

    scene.add(transformControl);

    return {
        /**
         * Attaches the gizmo to a specific 3D object or bone.
         * @param {THREE.Object3D|null} object - The object to attach to, or null to detach.
         */
        attach: (object) => {
            if (object) {
                transformControl.attach(object);
                Store.setState({ selectedObject: object, selectedObjectName: object.name });
            } else {
                transformControl.detach();
                Store.setState({ selectedObject: null, selectedObjectName: null });
            }
        },

        /**
         * Changes the transformation mode of the gizmo.
         * @param {'translate' | 'rotate' | 'scale'} mode - The transformation mode.
         */
        setMode: (mode) => {
            if (['translate', 'rotate', 'scale'].includes(mode)) {
                transformControl.setMode(mode);
            }
        },

        /**
         * Toggles the visibility of all bone helper meshes in the scene.
         * @param {THREE.Scene} scene - The scene to search.
         * @param {boolean} [forceState] - Optional boolean to force a specific state.
         */
        toggleBoneHelpers: (scene, forceState = null) => {
            boneHelpersVisible = forceState !== null ? forceState : !boneHelpersVisible;
            
            scene.traverse((child) => {
                if (child.userData && child.userData.isBoneHelper) {
                    child.visible = boneHelpersVisible;
                }
            });
            
            Store.setState({ boneHelpersVisible });
            return boneHelpersVisible;
        },

        /**
         * Safely removes the gizmo from the scene and disposes of its resources.
         */
        dispose: () => {
            transformControl.detach();
            transformControl.dispose();
            scene.remove(transformControl);
        }
    };
}

/**
 * Raycaster utility for clicking on objects/bones in the scene to select them.
 * 
 * @param {MouseEvent|TouchEvent} event - The DOM pointer event.
 * @param {THREE.Camera} camera - The active camera.
 * @param {THREE.Scene} scene - The scene to raycast against.
 * @param {HTMLElement} domElement - The canvas element for coordinate mapping.
 * @param {Object} gizmoApi - The gizmo API returned by initGizmos.
 */
export function handleSceneClick(event, camera, scene, domElement, gizmoApi) {
    // Calculate pointer position in normalized device coordinates (-1 to +1)
    const rect = domElement.getBoundingClientRect();
    const clientX = event.clientX || (event.touches && event.touches[0].clientX);
    const clientY = event.clientY || (event.touches && event.touches[0].clientY);
    
    if (clientX === undefined || clientY === undefined) return;

    const x = ((clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((clientY - rect.top) / rect.height) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

    // Intersect against all objects, including bone helpers
    const intersects = raycaster.intersectObjects(scene.children, true);

    if (intersects.length > 0) {
        // Find the first intersected object that is not the gizmo itself or a helper we don't want to select
        const target = intersects.find(hit => 
            hit.object !== gizmoApi && 
            hit.object.type !== 'GridHelper' &&
            hit.object.type !== 'AxesHelper'
        )?.object;

        if (target) {
            gizmoApi.attach(target);
        }
    } else {
        // Clicked on empty space, deselect
        gizmoApi.attach(null);
    }
}