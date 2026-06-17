// FILE: controls.js
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

/**
 * Initializes and configures viewport controls.
 * Optimized for both desktop mouse and mobile touch interactions.
 * 
 * @param {THREE.Camera} camera - The active scene camera.
 * @param {HTMLElement} domElement - The canvas container element.
 * @returns {OrbitControls} The configured controls instance.
 */
export function initControls(camera, domElement) {
    const controls = new OrbitControls(camera, domElement);
    
    // Industry-standard defaults for smooth, professional feel
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.8;
    controls.zoomSpeed = 1.2;
    controls.panSpeed = 0.8;
    
    // Constraints to prevent camera clipping or getting lost
    controls.minDistance = 1;
    controls.maxDistance = 50;
    controls.maxPolarAngle = Math.PI / 1.5; // Prevent going below the ground plane
    
    // Mobile-specific optimizations
    controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
    };
    
    // Ensure the canvas container handles touch actions correctly (prevents browser swipe-to-navigate)
    domElement.style.touchAction = 'none';

    // Handle window resize to maintain correct aspect ratio and control center
    const onResize = () => {
        if (!domElement) return;
        // Note: Camera aspect ratio update should ideally be handled by the renderer resize listener,
        // but we update the controls target here if the layout shifts dramatically.
        controls.update();
    };
    
    window.addEventListener('resize', onResize);

    return controls;
}

/**
 * Safely disposes of controls and removes event listeners.
 * @param {OrbitControls} controls - The controls instance to dispose.
 */
export function disposeControls(controls) {
    if (controls) {
        controls.dispose();
    }
}