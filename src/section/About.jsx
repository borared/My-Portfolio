import React from "react";
import { motion } from "motion/react";
import Grid from "../components/grid";
import Gridd from "../components/Gridd";
import Loading from "../components/loading";


const About = () => {
return (
    <>
        {/* Desktop View */}
        <section id="about"
            className="z-10 -mt-20 md:mt-5 font-bold md:text-left px-4 hidden sm:block "
        >
            <h2 className=" text-white text-2xl">About me</h2>
            <hr className="text-neutral-400 mt-2 hidden sm:block" />
        {/* Image */}
              <section className="inset-0 -z-0">
                <div className="relative w-full h-full flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                    className="absolute inset-0 w-full h-screen -z-50 flex items-center justify-center mt-20"
                    style={{
                      background: "none",
                    }}
                  >
                    <img
                      src="/logo/redbora.png"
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

                  <motion.div
                    id="me"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                    className="absolute inset-0 w-full h-screen -z-40 flex items-center justify-center mt-20"
                    style={{
                      background: "none",
                    }}
                  >
                      <img
                        src="/logo/RBRR.png"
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

            <div>
                {/* <p className="text-white mt-6 text-lg">
                    I'm Bora, a passionate web developer and designer dedicated to crafting engaging and user-friendly digital experiences. 
                    With a strong foundation in both front-end and back-end technologies, I specialize in creating responsive websites and 
                    applications that not only look great but also function seamlessly across all devices. My expertise includes HTML, CSS,
                    JavaScript, React, and Node.js, among other modern web technologies. I thrive on turning complex problems into simple, 
                    beautiful solutions. Let's work together to bring your ideas to life!
                </p> */}
                <p className="text-white mt-6 text-6xl font-extrabold flex justify-center">
                  Who Am I?
                </p>
            </div>
             <div className="mt-180">
                <div className="mt-6 flex justify-center gap-10">
                 <Grid src={"/logo/Cadtt.webp"} alt=""/>
                  <Grid src={"/logo/UI.jpg"} alt=""/>
                  </div>
                <div className="mt-6 flex justify-center gap-10">
                  <Grid src={"/logo/tail.png"} alt=""/>
                  <Grid src={"/logo/computer.webp"} alt=""/></div>
             </div>

             <div className="flex justify-center mt-10">
                <Loading/>
             </div>

        </section>

        {/* Mobile View */}
        <section id="about"
            className="z-10 -mt-25 md:mt-20 md:text-left sm:hidden text-center px-7"
        >
            <h2 className="text-white font-bold
            text-2xl">About me</h2>
            <hr className="text-neutral-400 mt-2 sm:hidden" />
            <div>
                <section className="inset-0 -z-0 -mt-30">
                <div className="relative w-full h-full flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                    className="absolute inset-0 w-full h-screen -z-50 flex items-center justify-center"
                    style={{
                      background: "none",
                    }}
                  >
                    <img
                      src="/logo/redbora.png"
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

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                    className="absolute inset-0 w-full h-screen -z-40 flex items-center justify-center"
                    style={{
                      background: "none",
                    }}
                    
                  >
                    <img
                      src="/logo/RBRR.png"
                      alt="Background"
                      style={{
                        height: "100vh",
                        width: "auto",
                        objectFit: "contain",
                        objectPosition: "center",
                        display: "block",
                        margin: "0 auto",
                      }}
                      whileHover={{ scale: 1.05 }}
                    />
                  </motion.div>
                </div>
              </section>
            </div>

             <div className="mt-150">
                <div className="mt-6 flex justify-center"><Gridd/></div>
                <div className="mt-6 flex justify-center"><Gridd/></div>
                <div className="mt-6 flex justify-center"><Gridd/></div>
                <div className="mt-6 flex justify-center"><Gridd/></div>
               
             </div>
           
        </section>
    </>
);
}
export default About;