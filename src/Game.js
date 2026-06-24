import "./App.css";
import React, { useRef, useEffect } from "react";
import Webcam from "react-webcam";
import { drawHand } from "./utilities";
import * as handpose from "@tensorflow-models/handpose";
import * as fp from "fingerpose";

import UnityViewer from "./UnityViewer";

import { Stop } from "./stop";
import { Start } from "./start";
import { Left } from "./left";
import { Right } from "./right";
import { Movedown } from "./movedown";
import { Moveup } from "./moveup";

function Game() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    let interval;

    const detect = async (handposeModel) => {
      if (
        webcamRef.current &&
        webcamRef.current.video &&
        webcamRef.current.video.readyState === 4
      ) {
        const video = webcamRef.current.video;

        const videoWidth = video.videoWidth;
        const videoHeight = video.videoHeight;

        video.width = videoWidth;
        video.height = videoHeight;

        canvasRef.current.width = videoWidth;
        canvasRef.current.height = videoHeight;

        const hand = await handposeModel.estimateHands(video);

        if (hand.length > 0) {
          const GE = new fp.GestureEstimator([
            Stop,
            Start,
            Left,
            Right,
            Moveup,
            Movedown,
          ]);

          const gesture = await GE.estimate(hand[0].landmarks, 7);

          if (gesture.gestures && gesture.gestures.length > 0) {
            const confidence = gesture.gestures.map(
              (pred) => pred.confidence
            );

            const maxConfidence = confidence.indexOf(
              Math.max(...confidence)
            );

            const gestureName =
              gesture.gestures[maxConfidence].name;

            const insertElement =
              document.getElementById("insert");

            if (insertElement) {
              insertElement.innerHTML = gestureName;
            }

            console.log("Gesture:", gestureName);

            if (window.unityInstance) {
              window.unityInstance.SendMessage(
                "GameManager",
                "ReceiveGesture",
                gestureName
              );
            }
          }
        }

        const ctx = canvasRef.current.getContext("2d");
        drawHand(hand, ctx);
      }
    };

    const loadModels = async () => {
      try {
        const handposeModel = await handpose.load();
        console.log("Handpose model loaded");

        interval = setInterval(() => {
          detect(handposeModel);
        }, 200);
      } catch (error) {
        console.error("Model loading error:", error);
      }
    };

    loadModels();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  return (
    <div className="App">
      <UnityViewer />

      <header className="App-header">
        <Webcam
          ref={webcamRef}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            textAlign: "center",
            zIndex: 9,
            width: 250,
            height: 188,
            transform: "scaleX(-1)",
          }}
        />

        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            textAlign: "center",
            zIndex: 9,
            width: 250,
            height: 188,
            transform: "scaleX(-1)",
          }}
        />

        <div id="insert" style={{ display: "none" }}></div>
      </header>
    </div>
  );
}

export default Game;