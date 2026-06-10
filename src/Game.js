import "./App.css";
import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";
import { drawHand } from "./utilities";
import * as tf from "@tensorflow/tfjs";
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
  const [cnnModel, setCnnModel] = useState(null);

  useEffect(() => {
    const loadModels = async () => {
      const handposeModel = await handpose.load();
      console.log(" Handpose model loaded.");

      const loadedCNN = await tf.loadLayersModel("/tfjs_model/model.json");
      setCnnModel(loadedCNN);
      console.log(" CNN model loaded.");

      setInterval(() => detect(handposeModel), 200);
    };

    const detect = async (handposeModel) => {
      if (
        webcamRef.current &&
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

          if (gesture.gestures.length > 0) {
            const confidence = gesture.gestures.map((pred) => pred.confidence);
            const maxConfidence = confidence.indexOf(Math.max(...confidence));
            const gestureName = gesture.gestures[maxConfidence].name;

            document.getElementById("insert").innerHTML = gestureName;
            console.log("✋ Fingerpose:", gestureName);

            if (window.unityInstance) {
              window.unityInstance.SendMessage("GameManager", "ReceiveGesture", gestureName);
            }
          }
        }

        // === CNN IMAGE CLASSIFIER ===
        if (cnnModel) {
          const imageTensor = tf.browser
            .fromPixels(video)
            .resizeNearestNeighbor([128, 128])
            .toFloat()
            .div(255.0)
            .expandDims();

          const prediction = cnnModel.predict(imageTensor);
          const predictionArray = await prediction.data();
          const classIndex = predictionArray.indexOf(Math.max(...predictionArray));

          console.log("🧠 CNN predicted class index:", classIndex);

          // OPTIONAL: Replace this with a class map (e.g., 0 = 'Stop', 1 = 'Left'...)
          const cnnGesture = `Class-${classIndex}`;
          if (window.unityInstance) {
            window.unityInstance.SendMessage("GameManager", "ReceiveGesture", cnnGesture);
          }
        }

        const ctx = canvasRef.current.getContext("2d");
        drawHand(hand, ctx);
      }
    };

    loadModels();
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

