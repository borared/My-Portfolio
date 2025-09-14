import React, { useState } from "react";
import styled from "styled-components";
import Sent from "../components/ButtonSent";
import Buttonn from "../components/Shinning copy";
import Loader from "../components/Box";
import Button from "../components/Social";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      console.log("From submitted:", formData);
      await emailjs.send(
        "service_wik08fh",
        "template_lw3k4qx",
        {
          from_name: formData.name,
          to_name: "Red Bora",
          from_email: formData.email,
          to_email: "boraofficial76@gmail.com",
          message: formData.message,
        },
        "hVDbZjK4qlfMea4TT"
      );
      setIsLoading(false);
      alert("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      alert("failed!");
    }
    //service_wik08fh
    //template_lw3k4qx
  };
  return (
    <section id="contact">
      <div className="items-start px-4 hidden sm:block">
        <div className="z-10 -mt-20 md:mt-5 font-bold md:text-left text-white text-2xl ">
          <h2>Contact</h2>
        </div>

        <div className="mt-2 text-neutral-400">
          <hr />
        </div>

        <div className="flex justify-center font-semibold text-3xl text-orange-500 mt-10">
          <Buttonn text={"YOU"} />
        </div>

        <div className="wrap">
          <div className="wrapper">
            <div className="text-white object-center flex justify-center">
              <form onSubmit={handleSubmit}>
                <div className="chat">
                  <h2 className="let">Let's get in touch</h2>
                  <div className="InputName">
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <div className="text-neutral-400">
                      {" "}
                      <hr />
                    </div>
                  </div>

                  <div></div>
                  <div className="Input">
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="text-neutral-400">
                    {" "}
                    <hr />
                  </div>
                  <div>
                    <h2 className="message">Message me</h2>
                    <div className="int">
                      <textarea
                        className="sms"
                        name="message"
                        placeholder="Write message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        style={{
                          width: 340,
                          height: 300,
                        }}
                      />
                      <div className="btn">
                        <button>
                          {!isLoading ? "" : ""}
                          <Sent />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="Social">
                  <div className="flex justify-center">
                    <Button />
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="loader">
            <Loader />
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
