import { useRef } from "react";
import "./portfolio.scss";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const items = [
  {
    id: 1,
    title: "Ondo SUBEB Platform",
    img: "/subeb_project.png",
    desc: "A modern, professional dashboard and portal website for the Ondo State Universal Basic Education Board, featuring a grid layout and board member highlights.",
    demoLink: "https://ondo-subeb-website.vercel.app/"
  },
  {
    id: 2,
    title: "Air Bnb Clone",
    img: "/airbnb_project.png",
    desc: "A high-end, responsive real estate and vacation rental booking application with a sleek dark theme.",
    demoLink: "#"
  },
  {
    id: 3,
    title: "Native Commerce",
    img: "/commerce_project.png",
    desc: "A premium native e-commerce application UI mockup featuring elegant shopping cart interface.",
    demoLink: "#"
  },
  {
    id: 4,
    title: "Music Streaming",
    img: "/music_project.png",
    desc: "A vibrant, sleek music streaming application with a waveform audio player.",
    demoLink: "#"
  },
];

const Single = ({ item }) => {
  const ref = useRef();

  const { scrollYprogress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });
 

  return (
    <section ref={ref}>
      <div className="container">
        <div className="wrapper">
          <div className="imageContainer">
            <img src={item.img} alt="" />
          </div>

          <motion.div className="textContainer" >
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            {item.demoLink !== "#" ? (
              <a href={item.demoLink} target="_blank" rel="noreferrer">
                <button>See Demo</button>
              </a>
            ) : (
              <button>See Demo</button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
  };

const Portfolio = () => {
  const ref = useRef();

  const { scrollYprogress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });

  const scaleX = useSpring(scrollYprogress, {
    stiffness: 100,
    damping: 30,
  });
  return (
    <div className="portfolio" ref={ref}>
      <div className="progress">
        <h1>Features</h1>
        <motion.div style={{ scaleX }} className="progressBar"></motion.div>
      </div>
      {items.map((item) => (
        <Single item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Portfolio;
