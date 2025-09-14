import { div } from "motion/react-client";
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import Button from "../components/Shinning";
import View from "../components/ViewMore";
import Radio from "../components/Star";

const Work = () => {
  return (
    <section>
        <div className="px-4 hidden sm:block items-start md:items-start" id="work">
            <div className="z-10 -mt-20 md:mt-5 font-bold md:text-left text-white text-2xl ">
                <h2>My Work & Accomplisment</h2>
            </div>
            <div className="text-neutral-400 mt-1"><hr/></div>

            <div className="flex justify-center font-semibold text-3xl text-orange-500 mt-10"><Button text={2025}/></div>
            
            <div className="z-10 md:mt-5 md:text-left text-neutral-300 text-2xl">
                <h2>Poster Designing</h2>
            </div>

            {/* <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                    className="absolute inset-0 w-full h-screen -z-40 flex items-center justify-center mt-20"
                    style={{
                      background: "none",
                    }}
                  > */}
                    <div className="flex mt-10 mb-10 flex-wrap " id="Work">
                        <img
                          src="/logo/Cambodia.jpg"
                          alt="Background"
                          style={{
                            width: "250px",
                            marginTop: "50px",
                             border: "1px solid rgba(255, 255, 255, 0.5)",
                            margin: "0 auto",
                            borderRadius: "10px",
                          }}
                        />
                        <img
                          src="/logo/Iphone.jpg"
                          alt="Background"
                          style={{
                            width: "600px",
                            marginTop: "50px",
                            border: "1px solid rgba(255, 255, 255, 0.5)",
                            margin: "0 auto",
                            borderRadius: "10px",
                          }}
                        />
                        <img
                          src="/logo/Qoute (1).jpg"
                          alt="Background"
                          style={{
                            width: "250px",
                            marginTop: "50px",
                            border: "1px solid rgba(255, 255, 255, 0.5)",
                            margin: "0 auto",
                            borderRadius: "10px",
                          }}
                        />
                    </div>
                        <div className="text-white flex justify-center">
                            <p>Here are bunch of posters designing that I have put out.
                            </p>
                        </div>

                        <div className="text-white flex justify-center">
                            <p>
                               I created it base on my creativity and imagination with B-Level photoshop skill.
                            </p>
                        </div>
                    
            <div className="z-10 md:mt-15 md:text-left text-neutral-300 text-2xl">
                <h2>UX/UI Design</h2>
            </div>

           

            <div className="transition-all mt-6" id="naek">
                <img
                          src="/logo/NaekHome.png"
                          alt="Background"
                          style={{
                            width: "900px",
                            marginTop: "50px",
                            border: "1px solid rgba(255, 255, 255, 0.5)",
                            margin: "0 auto",
                            borderRadius: "15px",
                          }}
                        />
            </div>

            <div className="flex justify-center mt-20"><View/></div>
            
            <div className="text-white flex justify-center mt-5">
                            <p>This is a Accomplisment of movie website UX/UI that I created.
                            </p>
                        </div>

                        <div className="text-white flex justify-center">
                            <p>
                               It is one of the most favorite project that I've faced.
                            </p>
                        </div>

                        <div className="mt-7 items-end">
                            <Radio/>
                        </div>
                  
        </div>
    </section>
    
  )
}
export default Work;