import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Award, Users, BookOpen } from "lucide-react";
import Hero from "../components/Hero";
import ScrollReveal from "../components/ScrollReveal";
import { images } from "../images";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Excellence",
      description:
        "We strive for the highest standards in education, research, and service to our community.",
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Innovation",
      description:
        "We embrace new ideas and technologies to advance knowledge and solve global challenges.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Integrity",
      description:
        "We uphold the highest ethical standards in all our endeavors and interactions.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Diversity",
      description:
        "We celebrate diversity and foster an inclusive environment for all members of our community.",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Knowledge",
      description:
        "We are committed to the pursuit, creation, and dissemination of knowledge for the betterment of society.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Leadership",
      description:
        "We develop leaders who will make positive contributions to their communities and the world.",
    },
  ];

  const timeline = [
    {
      year: "2021",
      title: "Foundation",
      description:
        "DSU was established with a vision to provide world-class education.",
    },
    {
      year: "2022",
      title: "First Graduate Programs",
      description:
        "Launch of graduate programs in Engineering and Business Administration.",
    },
    {
      year: "2023",
      title: "International Recognition",
      description:
        "Achieved international accreditation and began global partnerships.",
    },
    {
      year: "2023",
      title: "Modern Campus",
      description:
        "Completion of state-of-the-art facilities and research centers.",
    },
    {
      year: "2024",
      title: "Digital Innovation",
      description:
        "Pioneered online learning and digital education technologies.",
    },
    {
      year: "2025",
      title: "Future Forward",
      description:
        "Continuing to lead in education innovation and global impact.",
    },
  ];

  const leadership = [
    {
      name: "Shri. A. Srinivasan",
      role: "Founder-Chancellor",
      image: images.Chairman,
      bio: "Leading the university with over 20 years of experience in higher education.",
    },
    {
      name: "Mrs.Ananthalakshmi Kathiravan",
      role: "Pro Chancellor",
      image: images.ProChancellor,
      bio: "Overseeing academic excellence and curriculum development across all departments.",
    },
    {
      name: "Dr. J.M.Mathana",
      role: "Dean, Academic",
      image: images.Mathana,
      bio: "Driving innovation and research initiatives that impact global communities.",
    },
    {
      name: "Dr. Dhanasekaran Devaraj",
      role: "Registrar",
      image: images.Devaraj,
      bio: "Ensuring exceptional student experience and campus life programs.",
    },
  ];

  return (
    <div className="pt-16">
      <Hero
        title="About DSU"
        subtitle="Committed to Excellence, Innovation, and Global Impact"
        backgroundImage={images.About}
      />

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  To provide transformative education that empowers students to
                  become leaders, innovators, and global citizens. We are
                  committed to fostering intellectual curiosity, critical
                  thinking, and ethical leadership while advancing knowledge
                  through groundbreaking research and community engagement.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Vision
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  To be recognized as a premier global university that shapes
                  the future through excellence in education, research, and
                  innovation. We envision a world where our graduates lead
                  positive change in their communities and contribute to solving
                  humanity's greatest challenges.
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                The principles that guide everything we do
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="text-blue-600 dark:text-blue-400 mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our History
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                A journey of growth, innovation, and impact
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-600 dark:bg-blue-400"></div>

            {timeline.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className={`relative mb-12 ${
                    index % 2 === 0 ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block w-full md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-8" : "md:pl-8 md:ml-auto"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
                    >
                      <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full border-4 border-white dark:border-gray-800"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Leadership Team
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Meet the visionary leaders driving our mission forward
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {leader.name}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    {leader.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {leader.bio}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
