import React, { useEffect } from "react";

const Tour = () => {
  useEffect(() => {
    // Wait until both Panolens and THREE are loaded
    if (!window.PANOLENS || !window.THREE) {
      console.error("Panolens or THREE not loaded!");
      return;
    }

    const viewer = new window.PANOLENS.Viewer({
      container: document.getElementById("container"),
      autoHideInfospot: false,
      cameraFov: 75,
      controlBar: true,
      output: "console",
    });

    const panoramas = [];

    for (let i = 6; i <= 23; i++) {
      const pano = new window.PANOLENS.ImagePanorama(`/Src/${i}.jpg`);
      panoramas.push(pano);
      viewer.add(pano);
    }

    // Example landmarks
    const landmarkConfig = [
      [
        { x: 50, y: 197, z: 3547, text: "1 - Academic Block" },
        { x: -1500, y: 500, z: -3800, text: "2 - Main Auditorium" },
      ],
      [{ x: 1200, y: 800, z: -3500, text: "3 - Library" }],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
      [],
    ];

    panoramas.forEach((pano, idx) => {
      if (idx > 0) {
        const back = new window.PANOLENS.Infospot(
          300,
          window.PANOLENS.DataImage.Arrow
        );
        back.position.set(-5000, 0, 0);
        back.rotation.y = Math.PI;
        back.addHoverText(`Back to Scene ${idx + 5}`);
        back.addEventListener("click", () =>
          viewer.setPanorama(panoramas[idx - 1])
        );
        pano.add(back);
      }

      if (idx < panoramas.length - 1) {
        const next = new window.PANOLENS.Infospot(
          300,
          window.PANOLENS.DataImage.Arrow
        );
        next.position.set(4763, -708, 1346);
        next.addHoverText(`Go to Scene ${idx + 7}`);
        next.addEventListener("click", () =>
          viewer.setPanorama(panoramas[idx + 1])
        );
        pano.add(next);
      }

      landmarkConfig[idx].forEach(({ x, y, z, text }) => {
        const label = new window.PANOLENS.Infospot(
          350,
          window.PANOLENS.DataImage.Info
        );
        label.position.set(x, y, z);
        label.addHoverText(text);
        pano.add(label);
      });
    });

    viewer.setPanorama(panoramas[0]);

    const music = document.getElementById("bgMusic");

    document.addEventListener("click", function startMusic() {
      if (music && music.paused) {
        music.play();
        console.log("✅ Music started");
      }
      document.removeEventListener("click", startMusic);
    });
  }, []);

  const toggleMusic = () => {
    const music = document.getElementById("bgMusic");
    if (music.paused) {
      music.play();
    } else {
      music.pause();
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "#000",
      }}
    >
      <audio id="bgMusic" autoPlay loop>
        <source src="/Src/music.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <button
        onClick={toggleMusic}
        style={{
          position: "fixed",
          top: 67,
          right: 20,
          background: "linear-gradient(135deg, #1e90ff, #00bfff)",
          color: "white",
          fontSize: "1.1rem",
          fontWeight: "600",
          padding: "12px 18px",
          border: "none",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
          cursor: "pointer",
          zIndex: 9999,
          transition: "all 0.3s ease",
        }}
      >
        🎵 Toggle Music
      </button>

      <div
        id="container"
        style={{
          width: "100%",
          height: "calc(100vh - 64px)",
          marginTop: "64px",
        }}
      ></div>
    </div>
  );
};

export default Tour;
