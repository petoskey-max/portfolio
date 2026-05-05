import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./parallax.scss";

const Parallax = ({type}) => {
    const ref = useRef()

    const{ scrollYProgress } = useScroll({
        target:ref,
        offset:["start start", "end start"]
    });

    const yTest = useTransform(scrollYProgress, [0,1], ["0", "200%"]);
    const yBg = useTransform(scrollYProgress, [0,1], ["0", "0"]);
  return (
    <div
      className="parallax"
      ref={ref}
      style={{
        background:
          type === "services"
            ? "linear-gradient(180deg, ##17101022, #0c0c1d"
            : "linear-gradient(180deg, #17101022, #505064",
      }}
    >
      <motion.h1 style={{y: yTest}}>{type === "services" ? "What We Do" : "What We Did?"}</motion.h1>
      <motion.div style={{y: yBg}} className="build"></motion.div>
      
    </div>
  );
};

export default Parallax;
