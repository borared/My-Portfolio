import React from "react";
import { FlipWords } from "../components/FlipWords";
import { motion } from "framer-motion";
import Card from "../components/style";
import SunsetStlye from "../components/SunsetStyle";

const Hero = () => {
  return (
    <section id="home"
      className="flex items-start justify-center md:items-start
            md:justify-start min-h-screen overflow-hidden"
    >
      {/* Desktop View */}
      <div className="z-10 mt-20 md:mt-40 md:text-left rounded-3xl bg-clip-text px-4 hidden sm:block">
        <motion.h1
          className="text-4xl font-semibold text-white"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          Hi It's Bora
        </motion.h1>
        <motion.p
          className="text-5xl font-semibold text-white mt-3"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.75 }}
        >
          I'm a <span> </span>
          <FlipWords
            words={["Web Developer", "UX/UI Designer", "Frontend Developer"]}
            className="text-5xl font-black text-red-400"
          />
        </motion.p>
        <motion.p
          className="text-3xl font-semibold text-white mt-3"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          Dedicated to design with passion
        </motion.p>

        <div className="flex mt-20 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3 }}>
            <Card/>
          
            </motion.div>
            <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}>
            <Card/>
            </motion.div>
          
        </div>
        
      </div>

      {/* Mobile View */}
      <div className="z-10 mt-20 md:mt-40 md:text-left rounded-3xl bg-clip-text px-4 sm:hidden text-center">
        <h1 className="text-3xl font-semibold text-white">Hi It's Bora</h1>
        <p className="text-4xl font-semibold text-white mt-3">
          I'm a <span> </span>
          <FlipWords
            words={["Web Developer", "UX/UI Designer", "Frontend Developer"]}
            className="text-3xl font-black text-red-400"
          />
        </p>
        <p className="text-2xl font-semibold text-white mt-3">
          Dedicated to design with passion
        </p>
      </div>
      {/* <Canvas>
        <Man />
      </Canvas> */}

      {/* Image */}
      <section className="absolute inset-0 -z-0">
        <div className="relative w-full h-full overflow-y-hidden-hidden flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute inset-0 w-full h-screen -z-50 flex items-center justify-center"
            style={{
              background: "none",
            }}
          >
            <img
              src="/logo/LEGEND1.png"
              alt="Background"
              style={{
                height: "100vh",
                width: "auto",
                objectFit: "contain",
                objectPosition: "center",
                display: "block",
                margin: "0 auto",
              }}
            />
          </motion.div>
        </div>

        
      </section>

      <div className="absolute flex items-start mt-70 inset-0 px-15 sm:hidden">
        
            <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}>
            <SunsetStlye/>
            </motion.div>
          
        </div>
      
    </section>
  );
};

export default Hero;
