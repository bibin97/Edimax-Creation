import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const sectionVariants = {
  hidden: { opacity: 0, y: 50, rotateX: 15 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8 } },
};

const headingVariants = {
  hidden: { rotateY: -90, opacity: 0 },
  visible: {
    rotateY: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 120, damping: 10 },
  },
};

const Animation = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  React.useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "3rem", background: "#111", color: "#eee", minHeight: "100vh" }}>
      <motion.h1
        variants={headingVariants}
        initial="hidden"
        animate="visible"
        style={{
          fontSize: "3.5rem",
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          perspective: 800,
          marginBottom: "3rem",
          textShadow: "0 0 8px #00fff7, 0 0 25px #00f9ff"
        }}
      >
        Award Winning Animations
      </motion.h1>

      <motion.section
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={controls}
        style={{
          background: "#222",
          padding: "2rem",
          marginBottom: "2rem",
          borderRadius: "10px",
          boxShadow: "0 0 15px #00f9ff66",
          fontSize: "1.25rem",
          lineHeight: "1.6",
        }}
      >
        <h2>Immersive 3D Text Animation</h2>
        <p>
          Experience dynamic 3D text animations using React Three Fiber and advanced animation timelines. Every heading comes alive with rotation and depth effects.
        </p>
      </motion.section>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate={controls}
        transition={{ delay: 0.3 }}
        style={{
          background: "#222",
          padding: "2rem",
          marginBottom: "2rem",
          borderRadius: "10px",
          boxShadow: "0 0 15px #00f9ff66",
          fontSize: "1.25rem",
          lineHeight: "1.6",
        }}
      >
        <h2>Advanced Hover Effects</h2>
        <p>
          Hover over any interactive element and witness award-winning hover animations featuring perspective transforms, color shifts, and subtle 3D scaling.
        </p>
      </motion.section>

      <motion.section
        variants={sectionVariants}
        initial="hidden"
        animate={controls}
        transition={{ delay: 0.5 }}
        style={{
          background: "#222",
          padding: "2rem",
          borderRadius: "10px",
          boxShadow: "0 0 15px #00f9ff66",
          fontSize: "1.25rem",
          lineHeight: "1.6",
        }}
      >
        <h2>Interactive Section Transitions</h2>
        <p>
          Sections elegantly fade and slide in from below with a 3D tilt effect as the user scrolls, providing a seamless storytelling experience.
        </p>
      </motion.section>
    </div>
  );
};

export default Animation;
