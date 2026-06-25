import React from "react";
import Tilt from "react-parallax-tilt";

// A simple wrapper for tilt effect
export default function TiltWrapper({ children }) {
  return (
    <Tilt
      tiltMaxAngleX={12}
      tiltMaxAngleY={12}
      perspective={800}
      glareEnable={false}
      scale={1.04}
      transitionSpeed={250}
      gyroscope={true}
      className="inline-block"
      style={{ willChange: "transform" }}
    >
      {children}
    </Tilt>
  );
}
