import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { images } from "../images";

const testimonials = [
  {
    id: 1,
    name: "Shri. A. Srinivasan",
    role: "Founder-Chancellor",
    content:
      "Education is an instrument to create a knowledge society. India moves ahead in the path of giving education to all sections of population across the nation. Provision of an opportunity to pursue higher education to all eligible candidates would pave way for holistic development. In the current scenario of higher education, inculcation of scientific knowledge along with technology, creativity, soft skills and ethics will be possible only through standard temples of higher education. Special thrust needs to be research and case-based training along with choice of entrepreneurship and innovation.",
    rating: 5,
    image: images.Chairman,
  },
  {
    id: 2,
    name: "Mrs.Ananthalakshmi Kathiravan",
    role: "Pro Chancellor",
    content:
      "Creation of a world with honest, truthful, compassionate, responsible, intelligent citizens by giving a thrust to holistic higher education is the vision of our University. Dhanalakshmi Srinivasan University ((DSU) aims to uphold gender equality in providing higher education to all its student fraternity, with no socio economic or cultural discriminations.",
    rating: 5,
    image: images.ProChancellor,
  },
  {
    id: 3,
    name: "Dr. J.M.Mathana",
    role: "Dean, Academic",
    content:
      "Dr. J. M. Mathana, the Dean of Academics, Senior member of IEEE brings with her a remarkable career spanning 30 years, marked by academic distinction, research excellence and administrative prowess. She possesses a strong educational background with a Ph.D. in Information and Communication, M.E. in VLSI Design, and B.E. in Electronics and Communication Engineering from Anna University. Her early education in a convent school laid the foundation for her academic rigor and ethical leadership.",
    rating: 5,
    image: images.Mathana,
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8"
        >
          <div className="flex items-center mb-6">
            <img
              src={testimonials[currentIndex].image}
              alt={testimonials[currentIndex].name}
              className="w-16 h-16 rounded-full object-cover mr-4"
            />
            <div>
              <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                {testimonials[currentIndex].role}
              </p>
            </div>
          </div>

          <div className="flex mb-4">
            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
            ))}
          </div>

          <p className="text-gray-700 dark:text-gray-300 text-lg italic">
            "{testimonials[currentIndex].content}"
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={prevTestimonial}
          className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="flex space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                index === currentIndex
                  ? "bg-blue-600"
                  : "bg-gray-300 dark:bg-gray-600"
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextTestimonial}
          className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default TestimonialSlider;
