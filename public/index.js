var buildUrl = "Build";
var loaderUrl = buildUrl + "/UnityModel.loader.js";

var config = {
    dataUrl: buildUrl + "/UnityModel.data",
    frameworkUrl: buildUrl + "/UnityModel.framework.js",
    codeUrl: buildUrl + "/UnityModel.wasm",
    streamingAssetsUrl: "StreamingAssets",
    companyName: "DefaultCompany",
    productName: "Low Po",
    productVersion: "0.1",
};

var container = document.querySelector("#unity-container");
var canvas = document.querySelector("#unity-canvas");
var loadingBar = document.querySelector("#unity-loading-bar");
var progressBarFull = document.querySelector("#unity-progress-bar-full");
var fullscreenButton = document.querySelector("#unity-fullscreen-button");
var mobileWarning = document.querySelector("#unity-mobile-warning");

if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    if (container) container.className = "unity-mobile";
    config.devicePixelRatio = 1;
    if (mobileWarning) {
        mobileWarning.style.display = "block";
        setTimeout(() => {
            mobileWarning.style.display = "none";
        }, 5000);
    }
} else {
    if (canvas) {
        canvas.style.width = "780px";
        canvas.style.height = "600px";
    }
}

if (loadingBar) loadingBar.style.display = "block";

var script = document.createElement("script");
var mygi = null;

script.src = loaderUrl;
script.onload = () => {
    if (!canvas) return alert("Canvas not found!");

    createUnityInstance(canvas, config, (progress) => {
        if (progressBarFull)
            progressBarFull.style.width = 100 * progress + "%";
    }).then((unityInstance) => {
        mygi = unityInstance;
        if (loadingBar) loadingBar.style.display = "none";
    }).catch((message) => {
        alert(message);
    });
};
document.body.appendChild(script);

// Send command from #insert element to Unity
setInterval(() => {
    const insertElem = document.getElementById("insert");
    if (!insertElem || !mygi) return;

    const command = insertElem.innerHTML.trim();

    const commandMap = {
        "Right": "MoveRight",
        "Left": "MoveLeft",
        "Start": "MoveForward",
        "Stop": "Stop",
        "Moveup": "Jump",
        "Movedown": "Crouch"
    };

    const unityCommand = commandMap[command];
    if (unityCommand) {
        mygi.SendMessage("Character", unityCommand);
        insertElem.innerHTML = "";
    }
}, 100);
