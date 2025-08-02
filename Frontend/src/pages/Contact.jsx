import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import Hero from "../components/Hero";
import ScrollReveal from "../components/ScrollReveal";
import { images } from "../images";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        const data = await response.json();
        alert("Failed to send message: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Address",
      details: [
        "NH-45, Samayapuram (Near Samayapuram Toll Plaza),",
        "Tiruchirappalli - 621 112",
        " Tamil Nadu, India.",
      ],
      color: "bg-blue-500",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: [
        "Toll Free : 1800-5322-222",
        "+91 63841 76766",
        "+91 63841 76769",
      ],
      color: "bg-green-500",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: [
        "enquiry@dsuniversity.ac.in",
        "support@dsuniversity.ac.in",
        "admin@dsuniversity.ac.in",
      ],
      color: "bg-purple-500",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Office Hours",
      details: ["Monday - Sunday: 9:00 AM - 6:30 PM"],
      color: "bg-yellow-500",
    },
  ];

  const departments = [
    { name: "General Inquiry", email: "info@dsuniversity.edu" },
    { name: "Admissions", email: "admissions@dsuniversity.edu" },
    { name: "Academic Affairs", email: "academic@dsuniversity.edu" },
    { name: "Student Services", email: "student@dsuniversity.edu" },
    { name: "Financial Aid", email: "financial@dsuniversity.edu" },
    { name: "Career Services", email: "career@dsuniversity.edu" },
  ];

  return (
    <div className="pt-16">
      <Hero
        title="Contact Us"
        subtitle="Get in Touch with DSU"
        backgroundImage={images.contact}
      />

      {/* Contact Information */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                We're here to help you with any questions or concerns
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`${info.color} p-4 rounded-lg w-fit mb-4`}>
                    <div className="text-white">{info.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-600 dark:text-gray-400">
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Select a subject</option>
                      {departments.map((dept, index) => (
                        <option key={index} value={dept.name}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      placeholder="Your message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Map and Additional Info */}
            <ScrollReveal delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Visit Our Campus
                </h2>

                <div className="rounded-lg overflow-hidden shadow-lg mb-8">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3917.4383213970386!2d78.746491!3d10.930225!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf70ca2847e99%3A0xcf6f7bb049ba92a6!2sDHANALAKSHMI%20SRINIVASAN%20UNIVERSITY!5e0!3m2!1sen!2sin!4v1752495229570!5m2!1sen!2sin"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="bg-white dark:bg-gray-700 rounded-lg p-6 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Department Contacts
                  </h3>
                  <div className="space-y-3">
                    {departments.map((dept, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="text-gray-700 dark:text-gray-300">
                          {dept.name}
                        </span>
                        <a
                          href={`mailto:${dept.email}`}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 text-sm"
                        >
                          {dept.email}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-700 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Follow Us
                  </h3>
                  <div className="flex space-x-4">
                    <a
                      href="https://www.facebook.com/DhanalakshmiSrinivasanUniversity/"
                      className="bg-blue-600 p-3 rounded-full text-white hover:bg-blue-700 transition-colors duration-200"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a
                      href="https://x.com/DSUTRY_OFFICIAL"
                      className="bg-blue-400 p-3 rounded-full text-white hover:bg-blue-500 transition-colors duration-200"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                    <a
                      href="https://www.instagram.com/dsu_trichy/"
                      className="bg-pink-600 p-3 rounded-full text-white hover:bg-pink-700 transition-colors duration-200"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/dhanalakshmisrinivasanuniversity/"
                      className="bg-blue-700 p-3 rounded-full text-white hover:bg-blue-800 transition-colors duration-200"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a
                      href="https://www.youtube.com/@DSU-Trichy-Campus"
                      className="bg-red-700 p-3 rounded-full text-white hover:bg-red-800 transition-colors duration-200"
                    >
                      <Youtube className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-600 dark:bg-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Emergency Contact</h2>
              <p className="text-xl mb-6">
                For campus emergencies, please contact our 24/7 emergency line
              </p>
              <div className="flex items-center justify-center space-x-2">
                <Phone className="h-6 w-6" />
                <span className="text-2xl font-bold">+91 63841 76769</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;
