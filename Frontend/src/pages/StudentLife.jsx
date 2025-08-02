import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Trophy, 
  Home, 
  Utensils, 
  Music, 
  Heart, 
  Camera,
  MapPin,
  Calendar,
  Star
} from 'lucide-react';
import Hero from '../components/Hero';
import ScrollReveal from '../components/ScrollReveal';
import { images } from '../images';

const StudentLife = () => {
  const lifeAspects = [
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Student Organizations',
      description: 'Join over 200 clubs and organizations to pursue your interests and meet like-minded peers.',
      image: images.so,
      color: 'bg-blue-500'
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: 'Athletics & Recreation',
      description: 'Compete in Division I sports or enjoy our state-of-the-art fitness facilities and intramural programs.',
      image: images.atheletics,
      color: 'bg-green-500'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Campus Housing',
      description: 'Live in modern residence halls with diverse housing options to suit your lifestyle and budget.',
      image: images.hoursing,
      color: 'bg-purple-500'
    },
    {
      icon: <Utensils className="h-8 w-8" />,
      title: 'Dining Services',
      description: 'Enjoy diverse dining options with healthy, delicious meals that cater to all dietary preferences.',
      image: images.dining,
      color: 'bg-yellow-500'
    },
    {
      icon: <Music className="h-8 w-8" />,
      title: 'Arts & Culture',
      description: 'Experience vibrant arts scene with concerts, theater productions, and cultural events year-round.',
      image: images.arts,
      color: 'bg-pink-500'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Health & Wellness',
      description: 'Access comprehensive health services, counseling, and wellness programs for your well-being.',
      image: images.hw,
      color: 'bg-red-500'
    }
  ];

  const events = [
    {
      title: 'Spring Festival',
      date: 'August 20-22, 2025',
      location: 'Campus Quad',
      description: 'Annual celebration with live music, food vendors, and student performances.',
      image: images.sf
    },
    {
      title: 'Homecoming Week',
      date: 'October 14-21, 2025',
      location: 'Various Locations',
      description: 'Week-long celebration with alumni events, parades, and the big game.',
      image: images.hcw
    },
    {
      title: 'Cultural Diversity Fair',
      date: 'April 15, 2026',
      location: 'DSU Ground',
      description: 'Celebrate our diverse community with food, music, and cultural exhibitions.',
      image: images.vd
    }
  ];

  const gallery = [
    {
      image: images.mc,
      caption: 'Georgeous Actress Meenakshi Chowdary at Ananthara 2k25'
    },
    {
      image: images.sports,
      caption: 'Students Playing in the PlayGround'
    },
    {
      image: images.library,
      caption: 'Students studying in our library'
    },
    {
      image: images.id,
      caption: 'Independence Day Celebrations in DSU'
    },
    {
      image: images.yuvan,
      caption: 'Sensational musician Yuvan Shanker Raja at Ananthara 2k25'
    },
    {
      image: images.onam,
      caption: 'Onam Celebrations in DSU'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. O. S. Asiq Rahman',
      role: 'Assistant Professor',
      image: images.rahman,
      quote: 'The campus life here is incredible. I\'ve made lifelong friends and had amazing experiences that go far beyond academics.'
    },
    {
      name: 'Dr. R. Sathiyapriya',
      role: 'Assistant Professor',
      image: images.sathiya,
      quote: 'Being part of the debate team and student government has helped me develop leadership skills I never knew I had.'
    },
    {
      name: 'Dr. R. Shobia',
      role: 'Assistant Professor',
      image: images.sobia,
      quote: 'The diversity of activities and the supportive community make every day exciting. There\'s always something new to explore.'
    }
  ];

  return (
    <div className="pt-16">
      <Hero
        title="Student Life"
        subtitle="Experience Campus Life Beyond the Classroom"
        backgroundImage={images.studentslife}
      />

      {/* Life Aspects */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Campus Life Experience
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Discover the many ways to get involved and thrive at RED University
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lifeAspects.map((aspect, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={aspect.image}
                      alt={aspect.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className={`absolute top-4 right-4 p-3 rounded-full ${aspect.color}`}>
                      <div className="text-white">
                        {aspect.icon}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                      {aspect.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {aspect.description}
                    </p>
                  </div>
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
                Don't miss these exciting campus events and activities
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
                    <div className="flex items-center text-gray-600 dark:text-gray-400 mb-3">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Campus Life Gallery
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                A glimpse into daily life at RED University
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative group rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.caption}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center p-4">
                      <Camera className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">{item.caption}</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Student Voices
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Hear what our students have to say about campus life
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 italic">
                    "{testimonial.quote}"
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-600 dark:bg-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Student Life by the Numbers
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0.1}>
              <div className="text-center text-white">
                <div className="text-4xl font-bold mb-2">200+</div>
                <div className="text-blue-100">Student Organizations</div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="text-center text-white">
                <div className="text-4xl font-bold mb-2">24</div>
                <div className="text-blue-100">Varsity Sports Teams</div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="text-center text-white">
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-blue-100">Students Live on Campus</div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="text-center text-white">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-blue-100">Annual Events</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;
