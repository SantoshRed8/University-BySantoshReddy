import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Award,
  Globe,
  BookOpen,
  Calendar,
  MapPin
} from 'lucide-react';

import Hero from '../components/Hero';
import ScrollReveal from '../components/ScrollReveal';
import StatsCounter from '../components/StatsCounter';
import TestimonialSlider from '../components/TestimonialSlider';
import { images } from '../images';

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { end: 25, suffix: '+', label: 'Years of History' },
    { end: 150, suffix: '+', label: 'Acres of Lush Green Campus' },
    { end: 250, suffix: '+', label: 'Recruiting Partners' },
    { end: 500, suffix: '+', label: 'Highly Qualified Faculty' },
    { end: 20000, suffix: '+', label: 'Alumni across the Globe' }
  ];

  const departments = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      name: 'Engineering',
      description: 'Cutting-edge technology and innovation programs',
      color: 'bg-blue-500'
    },
    {
      icon: <Users className="h-8 w-8" />,
      name: 'Business',
      description: 'Leadership and entrepreneurship excellence',
      color: 'bg-green-500'
    },
    {
      icon: <Award className="h-8 w-8" />,
      name: 'Medicine',
      description: 'Healthcare and medical research advancement',
      color: 'bg-red-500'
    },
    {
      icon: <Globe className="h-8 w-8" />,
      name: 'Arts & Sciences',
      description: 'Liberal arts and scientific discovery',
      color: 'bg-purple-500'
    }
  ];

  const events = [
    {
      title: 'Annual Tech Symposium',
      date: 'Augest 16, 2025',
      location: 'Main Auditorium',
      image: images.home3
    },
    {
      title: 'Career Fair 2025',
      date: 'September 22, 2025',
      location: 'Student Center',
      image: images.home1
    },
    {
      title: 'Research Showcase',
      date: 'October 22, 2025',
      location: 'Science Building',
      image: images.home2
    }
  ];

  return (
    <div className="pt-16">
      <Hero
        title={
          <>
            <span className="block sm:hidden">DSU: Inspiring Excellence</span>
            <span className="hidden sm:block">
              Welcome to Dhanalakshmi Srinivasan University
            </span>
          </>
        }
        subtitle={
          <>
            <span className="block sm:hidden">Your Future Starts Here.</span>
            <span className="hidden sm:block">
              Shaping Tomorrow's Leaders Through Excellence in Education
            </span>
          </>
        }
        backgroundImage={images.DSUHome}
        ctaButton={{
          text: "Apply Now",
          onClick: () => navigate("/admissions"),
        }}
        secondaryButton={{
          text: "Explore Programs",
          onClick: () => navigate("/academics"),
        }}
      />

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Impact in Numbers
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Join thousands of students in their journey to success
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <StatsCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Featured Departments
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Discover excellence across our diverse academic programs
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className={`${dept.color} p-4 rounded-lg w-fit mb-4`}>
                    <div className="text-white">{dept.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {dept.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {dept.description}
                  </p>
                  <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium flex items-center space-x-1">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Upcoming Events
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Join us for exciting events and opportunities
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {event.title}
                    </h3>
                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium flex items-center space-x-1">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                What Our Students Say
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Hear from our community of learners and achievers
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <TestimonialSlider />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
