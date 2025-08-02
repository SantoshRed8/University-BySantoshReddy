import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Calendar,
  CheckCircle,
  Download,
  Users,
  IndianRupeeIcon,
  Globe,
  Clock,
  ArrowRight,
  Mail,
} from "lucide-react";
import Hero from "../components/Hero";
import ScrollReveal from "../components/ScrollReveal";
import { images } from "../images";
import { useNavigate } from 'react-router-dom'; // Make sure this is at the top of your component



const Admissions = () => {

  
  const navigate = useNavigate();
  
  const admissionSteps = [
    {
      step: 1,
      title: "Register Yourself",
      description: "Create your account to start the admission process.",
      icon: <Users className="h-8 w-8 text-white" />,
    },
    {
      step: 2,
      title: "Verify Email",
      description: "Check your inbox and verify your email address.",
      icon: <Mail className="h-8 w-8 text-white" />,
    },
    {
      step: 3,
      title: "Fill Application Form Online",
      description:
        "Enter academic details, upload documents, and complete the application.",
      icon: <FileText className="h-8 w-8 text-white" />,
    },
    {
      step: 4,
      title: "Pay Application Fee",
      description: "Make a secure online payment to complete your application.",
      icon: <IndianRupeeIcon className="h-8 w-8 text-white" />,
    },
    {
      step: 5,
      title: "Submit Application",
      description:
        "Submit your completed form to proceed with admission review.",
      icon: <CheckCircle className="h-8 w-8 text-white" />,
    },
  ];

  const admissionCategories = [
    {
      title: "Undergraduate Admissions",
      description:
        "Join our diverse undergraduate community and begin your academic journey.",
      requirements: [
        "High School Diploma",
        "SAT/ACT Scores",
        "Letters of Recommendation",
        "Personal Statement",
      ],
      deadline: "September 1, 2025",
      fee: "₹5000",
      color: "bg-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Graduate Admissions",
      description:
        "Advance your career with our comprehensive graduate programs.",
      requirements: [
        "Bachelor's Degree",
        "GRE/GMAT Scores",
        "Transcripts",
        "Research Statement",
      ],
      deadline: "September 15, 2025",
      fee: "₹10000",
      color: "bg-green-500",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "International Students",
      description:
        "Welcome to our global community of learners from around the world.",
      requirements: [
        "TOEFL/IELTS Scores",
        "Financial Documentation",
        "Visa Requirements",
        "Academic Transcripts",
      ],
      deadline: "October 1, 2025",
      fee: "₹10000",
      color: "bg-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      title: "Scholarships & Financial Aid",
      description:
        "Explore various funding opportunities to support your education.",
      requirements: [
        "FAFSA Application",
        "Merit-Based Applications",
        "Need-Based Documentation",
        "Scholarship Essays",
      ],
      deadline: "October 10, 2025",
      fee: "Free",
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    },
  ];

  const importantDates = [
    { date: "September 1, 2025", event: "Early Decision Deadline" },
    { date: "September 15, 2025", event: "Graduate Application Deadline" },
    { date: "October 1, 2025", event: "International Student Deadline" },
    { date: "October 15, 2025", event: "Regular Decision Deadline" },
    { date: "October 10, 2025", event: "Financial Aid Deadline" },
    { date: "October 22, 2025", event: "Enrollment Confirmation" },
  ];

  return (
    <div className="pt-16">
      <Hero
        title="Admissions"
        subtitle="Begin Your Journey to Excellence"
        backgroundImage={images.admissions}
      />

      {/* Admission Process */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Admission Process
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Your path to joining DSU in four simple steps
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-blue-600 dark:bg-blue-400 hidden md:block"></div>

            {admissionSteps.map((step, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className={`relative mb-12 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <div
                    className={`inline-block w-full md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-8" : "md:pl-8 md:ml-auto"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg p-6"
                    >
                      <div className="flex items-start gap-4 mb-2">
                        {/* Icon Left */}
                        <div className="bg-blue-600 dark:bg-blue-400 p-3 rounded-full shrink-0">
                          <div className="text-white">{step.icon}</div>
                        </div>

                        {/* Content Right of Icon */}
                        <div className="flex flex-col text-right justify-center">
                          <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold">
                            Step {step.step}
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white leading-snug">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400 mt-1">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 dark:bg-blue-400 rounded-full border-4 border-white dark:border-gray-900 flex items-center justify-center hidden md:flex">
                    <span className="text-white font-bold text-sm">
                      {step.step}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Admission Categories
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Find the right path for your academic journey
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {admissionCategories.map((category, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className={`${category.color} p-3 rounded-full mr-4`}>
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {category.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      Requirements:
                    </h4>
                    <ul className="space-y-1">
                      {category.requirements.map((req, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 dark:text-gray-400 flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <Calendar className="h-4 w-4 mr-1" />
                      Deadline: {category.deadline}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                      <IndianRupeeIcon className="h-4 w-4 mr-1" />
                      Fee: {category.fee}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>Apply Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                  Important Dates
                </h2>
                <div className="space-y-6">
                  {importantDates.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="flex-shrink-0">
                        <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {item.date}
                        </div>
                        <div className="text-gray-600 dark:text-gray-400">
                          {item.event}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                  Resources & Support
                </h2>
                <div className="space-y-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Application Guide
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Comprehensive guide to help you through the application
                      process.
                    </p>
                    <button className="flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700">
                      <Download className="h-4 w-4" />
                      <span>
                        <a
                          href={images.guide}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download PDF
                        </a>
                      </span>
                    </button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Financial Aid Information
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Learn about scholarships, grants, and financial assistance
                      options.
                    </p>
                    <button className="flex items-center space-x-2 text-green-600 dark:text-green-400 hover:text-green-700">
                      <ArrowRight className="h-4 w-4" />
                      <span>
                        <a
                          href={images.guide}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Explore Options
                        </a>
                      </span>
                    </button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      Virtual Campus Tour
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Experience our campus from anywhere in the world.
                    </p>
                    <button
                      onClick={() => navigate("/tour")}
                      className="flex items-center space-x-2 text-purple-600 dark:text-purple-400 hover:text-purple-700"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Start Tour</span>
                    </button>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
