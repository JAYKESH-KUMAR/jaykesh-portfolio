import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      form.current.reset();

      toast.success("Message sent successfully! I’ll get back to you soon.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (error) {
      console.error("Error sending message:", error);

      toast.error("Unable to send your message. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]"
    >
      {/* Toast Notifications */}
      <ToastContainer />

      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          CONTACT
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold max-w-2xl">
          Have an opportunity, project idea, or just want to connect?
          Feel free to send me a message.
        </p>
      </div>

      {/* Contact Form */}
      <div className="mt-8 w-full max-w-md bg-[#0d081f] p-6 sm:p-8 rounded-xl shadow-lg border border-gray-700">
        <h3 className="text-xl sm:text-2xl font-semibold text-white text-center">
          Let&apos;s Connect <span className="ml-1">🚀</span>
        </h3>

        <p className="text-gray-400 text-sm text-center mt-2">
          I&apos;m open to internships, software development opportunities,
          collaborations, and meaningful tech conversations.
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-6 flex flex-col space-y-4"
        >
          {/* Name */}
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            autoComplete="name"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 transition"
          />

          {/* Email */}
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            autoComplete="email"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 transition"
          />

          {/* Subject */}
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 transition"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            required
            className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500 transition resize-none"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={isSending}
            className={`w-full py-3 text-white font-semibold rounded-md transition duration-300 ${isSending
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 hover:scale-[1.02]"
              }`}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/* Direct Email */}
        <p className="text-gray-400 text-sm text-center mt-6">
          Or email me directly at{" "}
          <a
            href="mailto:jaykeshkumar549@gmail.com"
            className="text-purple-400 hover:text-purple-300 transition"
          >
            jaykeshkumar549@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;