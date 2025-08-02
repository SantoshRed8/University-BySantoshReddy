import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Building,
  Heart,
  Palette,
  FlaskRound as Flask,
  Globe,
  Calculator,
  Gavel,
  ArrowRight,
  Users,
  BookOpen,
  Award,
} from "lucide-react";
import Hero from "../components/Hero";
import ScrollReveal from "../components/ScrollReveal";
import { images } from "../images";

const Departments = () => {
  const [filterLevel, setFilterLevel] = useState("all");

  const departments = [
    {
      name: "School of Medicine",
      icon: <Heart className="h-12 w-12" />,
      description:
        "Dedicated to clinical excellence and medical innovation, offering MBBS and MD programs.",
      programs: ["Undergraduate", "Graduate", "Doctoral"],
      students: 600,
      faculty: 60,
      color: "bg-red-500",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      image:
        "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Engineering & Technology",
      icon: <Monitor className="h-12 w-12" />,
      description:
        "Shaping the future through cutting-edge education in computer science, electronics, and emerging technologies.",
      programs: ["Undergraduate", "Graduate", "Doctoral"],
      students: 1200,
      faculty: 70,
      color: "bg-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
      image:
        "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Nursing",
      icon: <Users className="h-12 w-12" />,
      description:
        "Equipping nursing professionals with critical care skills and compassionate clinical training.",
      programs: ["Undergraduate", "Certificate"],
      students: 400,
      faculty: 35,
      color: "bg-green-500",
      bgColor: "bg-green-50 dark:bg-green-900/20",
      image:
        "https://images.pexels.com/photos/1170979/pexels-photo-1170979.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Allied Health Sciences",
      icon: <Flask className="h-12 w-12" />,
      description:
        "Providing skilled healthcare education in areas like lab tech, imaging, neuroscience, and clinical nutrition.",
      programs: ["Undergraduate", "Graduate", "Doctoral"],
      students: 800,
      faculty: 40,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
      image:
        "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Physiotherapy",
      icon: <Heart className="h-12 w-12" />,
      description:
        "Specialized in neuro, ortho, cardio, pediatric, and sports physiotherapy education and research.",
      programs: ["Undergraduate", "Graduate", "Doctoral"],
      students: 300,
      faculty: 20,
      color: "bg-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
      image:
        "https://images.pexels.com/photos/3825587/pexels-photo-3825587.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Pharmacy",
      icon: <Flask className="h-12 w-12" />,
      description:
        "Training future pharmacists in drug formulation, pharmacology, and patient-centric care.",
      programs: ["Undergraduate", "Certificate"],
      students: 250,
      faculty: 15,
      color: "bg-pink-500",
      bgColor: "bg-pink-50 dark:bg-pink-900/20",
      image:
        "https://images.pexels.com/photos/4046997/pexels-photo-4046997.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Agricultural Sciences",
      icon: <Globe className="h-12 w-12" />,
      description:
        "Focusing on sustainable farming, agronomy, horticulture, and cutting-edge agri-research.",
      programs: ["Undergraduate", "Doctoral"],
      students: 300,
      faculty: 18,
      color: "bg-lime-600",
      bgColor: "bg-lime-100 dark:bg-lime-900/20",
      image:
        "https://images.pexels.com/photos/4199525/pexels-photo-4199525.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Law",
      icon: <Gavel className="h-12 w-12" />,
      description:
        "Comprehensive legal education with focus on constitutional law, corporate law, and justice systems.",
      programs: ["Undergraduate", "Doctoral"],
      students: 400,
      faculty: 25,
      color: "bg-gray-500",
      bgColor: "bg-gray-50 dark:bg-gray-900/20",
      image:
        "https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Arts & Science",
      icon: <BookOpen className="h-12 w-12" />,
      description:
        "Offers a wide range of programs from BBA, B.Com, BCA to MCA and emerging tech specializations.",
      programs: ["Undergraduate", "Graduate"],
      students: 600,
      faculty: 30,
      color: "bg-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
      image:
        "https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      name: "School of Architecture",
      icon: <Building className="h-12 w-12" />,
      description:
        "Focusing on creative and sustainable design education with professional architecture training.",
      programs: ["Undergraduate"],
      students: 150,
      faculty: 10,
      color: "bg-indigo-600",
      bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
      image:
        "https://images.pexels.com/photos/4394168/pexels-photo-4394168.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  const levels = [
    { id: "all", label: "All Programs" },
    { id: "Undergraduate", label: "Undergraduate" },
    { id: "Graduate", label: "Graduate" },
    { id: "Doctoral", label: "Doctoral" },
    { id: "Certificate", label: "Certificate" },
  ];

  const filteredDepartments = departments.filter(
    (dept) => filterLevel === "all" || dept.programs.includes(filterLevel)
  );

  return (
    <div className="pt-16">
      <Hero
        title="Academic Departments"
        subtitle="Explore Our Diverse Fields of Study"
        backgroundImage={images.departments}
      />

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Academic Departments
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Discover excellence across our diverse range of academic
                disciplines
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center mb-12">
            {levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setFilterLevel(level.id)}
                className={`px-6 py-3 mx-2 my-2 rounded-lg font-semibold transition-colors duration-200 ${
                  filterLevel === level.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDepartments.map((dept, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={dept.image}
                      alt={dept.name}
                      className="w-full h-48 object-cover"
                    />
                    <div
                      className={`absolute top-4 right-4 p-3 rounded-full ${dept.color}`}
                    >
                      <div className="text-white">{dept.icon}</div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {dept.name}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {dept.description}
                    </p>

                    <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {dept.students} students
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {dept.faculty} faculty
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Available Programs:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {dept.programs.map((program, i) => (
                          <span
                            key={i}
                            className={`px-2 py-1 text-xs rounded-full ${dept.bgColor} ${dept.color} bg-opacity-10`}
                          >
                            {program}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                      <span>Explore Department</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Academic Excellence
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Numbers that reflect our commitment to quality education
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  10
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Academic Departments
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
                <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                  4,900+
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Total Students
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="text-center bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg">
                <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  280+
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  Faculty Members
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Departments;
