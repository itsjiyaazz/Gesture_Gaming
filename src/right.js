// Import dependencies
import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose'; 

// Define Gesture Description
export const Right = new GestureDescription('Right'); 

// Configure Thumb
Right.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);  // Thumb fully extended (no curl)
Right.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 1.0);  // Thumb pointing vertically up
Right.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.75);  // Thumb pointing diagonally up-left
Right.addDirection(Finger.Thumb, FingerDirection.DiagonalUpRight, 0.75);  // Thumb pointing diagonally up-right

// Configure other fingers (Index, Middle, Ring, Pinky)
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    Right.addCurl(finger, FingerCurl.NoCurl, 1.0);  // Fingers fully extended (no curl)
    Right.addDirection(finger, FingerDirection.HorizontalRight, 1.0);  // Fingers pointing horizontally to the right

    // Optional: Uncomment to add diagonal directions if necessary
    // Right.addDirection(finger, FingerDirection.DiagonalUpRight, 0.75);  // Finger pointing diagonally up-right
    // Right.addDirection(finger, FingerDirection.DiagonalUpLeft, 0.50);   // Finger pointing diagonally up-left
}
