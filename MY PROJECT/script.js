hands.onResults((results) => {
    // Check if a hand is actually in the frame
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        statusText.innerText = "Status: Tracking Active";
        const landmarks = results.multiHandLandmarks[0];

        // FIX 1: Tracking Sensitivity
        // Map landmark 8 (index tip) to the screen
        // We multiply by 15 and 10 to match the 3D camera view
        const targetX = (landmarks[8].x - 0.5) * 15;
        const targetY = -(landmarks[8].y - 0.5) * 10;
        
        // Apply position to the particle group
        points.position.x = targetX;
        points.position.y = targetY;

        // FIX 2: More reliable Gesture Detection
        // We compare the tip of the finger to the middle joint
        const isIndexUp = landmarks[8].y < landmarks[6].y;
        const isMiddleUp = landmarks[12].y < landmarks[10].y;
        const isRingUp = landmarks[16].y < landmarks[14].y;

        // Shape Logic
        if (isIndexUp && isMiddleUp && isRingUp) {
            setSphere(); // 3 Fingers = Sphere
        } else if (isIndexUp && isMiddleUp) {
            setSaturn(); // 2 Fingers = Saturn
        } else if (isIndexUp) {
            setHeart();  // 1 Finger = Heart
        }

        // FIX 3: Color Feedback
        // If color isn't changing, let's force a high-contrast shift
        const hue = (landmarks[8].x + landmarks[8].y) % 1; 
        material.color.setHSL(hue, 0.8, 0.6);
        
    } else {
        statusText.innerText = "Status: Looking for hand...";
    }
});