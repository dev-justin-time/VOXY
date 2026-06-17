// FILE: src/animation.js
export class AnimationDirector {
    constructor() {
        this.tracks = [];
    }

    // Schema: scene_loc, Id_ 'move', bone_'name', point_ 'x,y,z', steps_'value', time_'value'
    addTrack({ scene_loc, moveId, boneName, point, steps, time }) {
        const track = {
            scene_loc: scene_loc || "00:00",
            moveId: moveId,
            boneName: boneName,
            point: point, // "x,y,z"
            steps: parseInt(steps, 10),
            time: parseFloat(time)
        };
        this.tracks.push(track);
        return track;
    }

    generateFrameSteps(track) {
        const frames = [];
        const [px, py, pz] = track.point.split(',').map(Number);
        const timePerStep = track.time / track.steps;
        
        for (let i = 0; i <= track.steps; i++) {
            const progress = i / track.steps;
            const currentX = px * progress;
            const currentY = py * progress;
            const currentZ = pz * progress;
            const currentTime = (i * timePerStep).toFixed(3);
            
            frames.push({
                frame: i,
                time: currentTime,
                bone: track.boneName,
                position: { x: currentX, y: currentY, z: currentZ }
            });
        }
        return frames;
    }

    getAllTracks() {
        return this.tracks;
    }
}

export const director = new AnimationDirector();