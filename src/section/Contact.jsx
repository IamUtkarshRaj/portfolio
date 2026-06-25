import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import  EarthCanvas  from "../components/Earth";
import StarsCanvas from "../components/Stars";
import { slideIn } from "../utils/motion";

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { target } = e;
        const { name, value } = target;

        setForm({
            ...form,
            [name]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        emailjs
            .send(
                import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
                {
                    from_name: form.name,
                    to_name: "Utkarsh Raj",
                    from_email: form.email,
                    to_email: "work.utkarshraj@gmail.com",
                    message: form.message,
                },
                import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
            )
            .then(
                () => {
                    setLoading(false);
                    alert("Thank you. I will get back to you as soon as possible.");

                    setForm({
                        name: "",
                        email: "",
                        message: "",
                    });
                },
                (error) => {
                    setLoading(false);
                    console.error(error);

                    alert("Ahh, something went wrong. Please try again.");
                }
            );
    };

    return (
        <div id="contact" className="relative w-full min-h-screen flex items-center justify-center py-12">
            <StarsCanvas />
            <div className="relative z-10 xl:mt-2 flex xl:flex-row flex-col-reverse gap-6 w-full max-w-6xl">
                <motion.div
                    variants={slideIn("left", "tween", 0.3, 1)}
                    initial="hidden"
                    animate="show"
                    className='flex-[0.75] bg-[#18181b] p-8 rounded-2xl shadow-2xl backdrop-blur-md'
                >
                    <p className='text-white'>Get in touch</p>
                    <h3 className={styles.sectionHeadText}>Contact📩</h3>
                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        className="mt-4 flex flex-col gap-5"
                    >
                        {/* ...existing form fields and button... */}
                        <label className="flex flex-col">
                            <span className="text-lg font-semibold text-gray-200 mb-2 font-raleway tracking-wide">Your Name</span>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                className="bg-[#18181b] py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 transition-all font-medium"
                            />
                        </label>
                        <label className="flex flex-col">
                            <span className="text-lg font-semibold text-gray-200 mb-2 font-raleway tracking-wide">Your Email</span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                className="bg-[#18181b] py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 transition-all font-medium"
                            />
                        </label>
                        <label className="flex flex-col">
                            <span className="text-lg font-semibold text-gray-200 mb-2 font-raleway tracking-wide">Your Message</span>
                            <textarea
                                rows={4}
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="What would you like to discuss?"
                                className="bg-[#18181b] py-4 px-6 placeholder:text-gray-500 text-white rounded-lg outline-none border border-gray-700 focus:border-blue-500 transition-all font-medium"
                            />
                        </label>
                        <button
                            type="submit"
                            className="flex items-center gap-2 bg-white text-black transition-all duration-300 py-3 px-8 rounded-xl outline-none w-fit font-bold shadow-lg hover:font-extrabold active:scale-95 group"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : (
                                <>
                                    Send
                                    <svg className="w-5 h-5 ml-1 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>
                <motion.div
                    variants={slideIn("right", "tween", 0.3, 1)}
                    initial="hidden"
                    animate="show"
                    className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
                >
                    <EarthCanvas />
                </motion.div>
            </div>
        </div>
    );
}

export default Contact;