// Import dependencies
import { Finger, FingerCurl, FingerDirection, GestureDescription } from 'fingerpose';

// Define Gesture Description for 'Start'
export const Start = new GestureDescription('Start');

// Define thumb gesture
Start.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 0.5);
Start.addCurl(Finger.Thumb, FingerCurl.NoCurl, 0.5);
Start.addDirection(Finger.Thumb, FingerDirection.VerticalUp, 1.0);
Start.addDirection(Finger.Thumb, FingerDirection.DiagonalUpLeft, 1.0);

// Define index finger gesture
Start.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
Start.addDirection(Finger.Index, FingerDirection.VerticalUp, 0.75);
Start.addDirection(Finger.Index, FingerDirection.DiagonalUpLeft, 1.0);

// Define middle finger gesture
Start.addCurl(Finger.Middle, FingerCurl.NoCurl, 1.0);
Start.addDirection(Finger.Middle, FingerDirection.VerticalUp, 1.0);
Start.addDirection(Finger.Middle, FingerDirection.DiagonalUpLeft, 0.75);

// Define ring finger gesture
Start.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
Start.addDirection(Finger.Ring, FingerDirection.VerticalUp, 0.2);
Start.addDirection(Finger.Ring, FingerDirection.DiagonalUpLeft, 1.0);
Start.addDirection(Finger.Ring, FingerDirection.HorizontalLeft, 0.2);

// Define pinky finger gesture
Start.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);
Start.addDirection(Finger.Pinky, FingerDirection.VerticalUp, 0.2);
Start.addDirection(Finger.Pinky, FingerDirection.DiagonalUpLeft, 1.0);
Start.addDirection(Finger.Pinky, FingerDirection.HorizontalLeft, 0.2);

// Removed invalid setWeight calls

export default Start;
