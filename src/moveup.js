// Import dependencies
import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose'; 

// Define Gesture Description
export const Moveup = new GestureDescription('Moveup'); 

// Configure Thumb
Moveup.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0); // Thumb fully extended (no curl)
Moveup.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 1.0); // Thumb pointing upward
Moveup.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 0.25); // Thumb pointing diagonally up-left
Moveup.addDirection(Finger.Thumb, FingerDirection.DiagonalUpRight, 0.25); // Thumb pointing diagonally up-right

// Configure other fingers (Index, Middle, Ring, Pinky)
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    Moveup.addCurl(finger, FingerCurl.FullCurl, 1.0); // Fingers fully curled
    // Decide on a single horizontal direction for the fingers:
    Moveup.addDirection(finger, FingerDirection.HorizontalLeft, 1.0); // Fingers pointing left
    // Or you can choose HorizontalRight instead of both:
    // Moveup.addDirection(finger, FingerDirection.HorizontalRight, 1.0); 
}
