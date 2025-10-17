import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-gray-900 text-white min-h-screen py-25 px-6 mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gradient">Get in Touch</h2>
        <p className="mt-3 text-lg text-gray-300">We’d love to hear from you! Fill out the form below.</p>

        
        <form 
          action="https://formspree.io/f/mkgjvyry" 
          method="POST"
          className="mt-8 bg-gray-800 p-6 rounded-lg shadow-md"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring focus:ring-red-500 focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full mt-4 p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring focus:ring-red-500 focus:outline-none"
            required
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            className="w-full mt-4 p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:ring focus:ring-red-500 focus:outline-none"
            required
          ></textarea>
          <button
            type="submit"
            className="mt-4 w-full py-3 bg-red-600 hover:bg-red-700 rounded-md text-lg font-semibold transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Information */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-around text-gray-400">
          <div className="flex items-center space-x-3">
            <Mail size={24} />
            <p>vikramyt443@gmail.com</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <Phone size={24} />
            <p>+91 7291816042</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <MapPin size={24} />
            <p>Nandgram, Ghaziabad, India</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
