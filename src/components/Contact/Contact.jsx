import React, { useState,useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";


gsap.registerPlugin(ScrollTrigger);
const isMobile = window.innerWidth < 768;
const Contact = () => {
 const card = useRef();
 const formRef = useRef(null);

 useGSAP(() => {
   gsap.from(".contact-section",{
    scrollTrigger: {
        trigger: card.current,
        start: isMobile ? "top 70%" : "top 60%",
      },
      x: -50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
   })
 })
  const [formdata, setformdata] = useState({
    name : "",
    email:"",
    message:""
  });

  const handleChange = (e) => {
    const { name , value } = e.target;
    setformdata({
        ...formdata,
        [name]:value
      })
  }
  const handleonSubmit = async (e) => {
      e.preventDefault();
      try {
       await emailjs.sendForm(
         import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
         import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
         formRef.current,
         import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
        )
         console.log(formdata);
        setformdata({
        name:"",
        email: "",
        message: ""
      })
      } catch(err) {
        console.log("Email js error",err);
      }
      
  }
  return (
    <section className="px-6 md:px-20 py-20 w-full max-w-7xl mx-auto contact-section" ref={card}>
      <h2 className="skills-title text-3xl md:text-4xl font-bold text-center mb-8">
        Contact <span className="text-blue-500">Us</span>
      </h2>
      <div className="grid grid-cols-1 items-center">
        <div className="bg-transparent border-2 border-white">
          <form
            action=""
            className="bg-transparent backdrop-blur-sm p-6 md:p-8 shadow-lg"
            onSubmit={handleonSubmit}
            ref={formRef}
          >
            <div className="flex flex-col mb-6">
              <label
                htmlFor="name"
                className="text-white/80 mb-2 text-sm font-medium"
              >
                Name
              </label>
              <input
                type="text"
                name="name"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition text-white placeholder-white/40"
                placeholder="Your name"
                value={formdata.name}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col mb-6">
              <label
                htmlFor="email"
                className="text-white/80 mb-2 text-sm font-medium"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition text-white placeholder-white/40"
                placeholder="your.email@example.com"
                value={formdata.email}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col mb-8">
              <label
                htmlFor="message"
                className="text-white/80 mb-2 text-sm font-medium"
              >
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/20 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 outline-none transition text-white placeholder-white/40"
                placeholder="Your message here..."
                value={formdata.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
