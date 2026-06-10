import React from "react";

const UnityViewer = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
      <iframe
        title="Unity Game"
        src="/Build/index.html"
        width="960"
        height="600"
        frameBorder="0"
        style={{ background: "black", border: "none" }}
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default UnityViewer;
