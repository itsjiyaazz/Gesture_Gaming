// Import dependencies
import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose'; 

// Define Gesture Description
export const Left = new GestureDescription('Left'); 

// Configure Thumb
Left.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1);  // Thumb is fully extended (no curl)
Left.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 1);  // Thumb is pointing up
Left.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.75);  // Thumb is slightly to the upper-left
Left.addDirection(Finger.Thumb, FingerDirection.DiagonalUpRight, 0.75);  // Thumb is slightly to the upper-right (adjust as needed)

// Configure other fingers (Index, Middle, Ring, Pinky)
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    Left.addCurl(finger, FingerCurl.NoCurl, 1.0);  // These fingers are fully extended
    Left.addDirection(finger, FingerDirection.HorizontalRight, 1);  // Fingers are pointing horizontally to the right
    // Optionally, add diagonal directions if needed for fingers:
    // Left.addDirection(finger, FingerDirection.DiagonalUpRight, 0.75);
    // Left.addDirection(finger, FingerDirection.DiagonalUpLeft, 0.50);
}
