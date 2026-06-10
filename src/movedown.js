// Import dependencies
import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose'; 

// Define Gesture Description
export const Movedown = new GestureDescription('Movedown'); 

// Configure Thumb
Movedown.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0); // Thumb fully extended (no curl)
Movedown.addDirection(Finger.Thumb, FingerDirection.VerticalDown, 1.0); // Thumb pointing downward
Movedown.addDirection(Finger.Thumb, FingerDirection.DiagonalDownLeft, 0.5); // Thumb pointing diagonally down-left
Movedown.addDirection(Finger.Thumb, FingerDirection.DiagonalDownRight, 0.5); // Thumb pointing diagonally down-right

// Configure other fingers (Index, Middle, Ring, Pinky)
for (let finger of [Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky]) {
    Movedown.addCurl(finger, FingerCurl.FullCurl, 1.0); // Fingers fully curled
    // Decide on a single horizontal direction for the fingers:
    Movedown.addDirection(finger, FingerDirection.HorizontalLeft, 1.0); // Fingers pointing to the left
    Movedown.addDirection(finger, FingerDirection.HorizontalRight, 1.0); // Fingers pointing to the right
    // If you want to specify just one direction (e.g., to the right), you can remove the opposite direction:
    // Movedown.addDirection(finger, FingerDirection.HorizontalRight, 1.0); 
}
