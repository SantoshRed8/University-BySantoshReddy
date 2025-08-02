import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = ({
  title,
  subtitle,
  backgroundImage,
  ctaButton,
  secondaryButton,
}) => {
  return (
    <section
      className="
        relative
        h-auto
        aspect-video
        md:aspect-auto
        md:h-screen
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 text-gray-200"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-2 justify-center"
        >
          {ctaButton && (
            <button
              onClick={ctaButton.onClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm md:text-base rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <span>{ctaButton.text}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {secondaryButton && (
            <button
              onClick={secondaryButton.onClick}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-2 text-sm md:text-base rounded-lg font-semibold transition-colors duration-200"
            >
              {secondaryButton.text}
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
