import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Users, Award, Filter } from 'lucide-react';
import Hero from '../components/Hero';
import ScrollReveal from '../components/ScrollReveal';
import { images } from '../images';

const Academics = () => {
  const [activeTab, setActiveTab] = useState('undergraduate');
  const [filterStream, setFilterStream] = useState('all');

  const tabs = [
    { id: 'undergraduate', label: 'Undergraduate' },
    { id: 'graduate', label: 'Graduate' },
    { id: 'doctoral', label: 'Doctoral' },
    { id: 'certificate', label: 'Certificate' },
  ];

  const streams = [
    { id: 'all', label: 'All Streams' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'business', label: 'Business' },
    { id: 'science', label: 'Science' },
    { id: 'arts', label: 'Arts' },
    { id: 'medicine', label: 'Medicine' },
  ];

  const programs = {
    undergraduate: [
      {
        title: 'Bachelor of Medicine and Bachelor of Surgery (MBBS)',
        stream: 'medicine',
        duration: '5.5 years',
        students: '1200+',
        description: 'Intensive medical education program equipping students with knowledge of human anatomy, clinical practice, and modern healthcare.',
        highlights: ['Clinical Rotations', 'Expert Faculty', 'Hospital-Based Training']
      },
      {
        title: 'B.Tech Artificial Intelligence and Data Science',
        stream: 'engineering',
        duration: '4 years',
        students: '1000+',
        description: 'Advanced program integrating machine learning, data analytics, and intelligent system development.',
        highlights: ['AI/ML Tools', 'Capstone Projects', 'Research Labs']
      },
      {
        title: 'B.Tech Computer Science and Engineering',
        stream: 'engineering',
        duration: '4 years',
        students: '800+',
        description: 'Core computer science curriculum with in-depth programming, data structures, and system design training.',
        highlights: ['Software Development', 'Industry Integration', 'Coding Bootcamps']
      },
      {
        title: 'B.Tech CSE (Cyber Security)',
        stream: 'engineering',
        duration: '4 years',
        students: '400+',
        description: 'Specialization focused on secure systems, ethical hacking, and cyber laws.',
        highlights: ['Penetration Testing', 'Secure Code Practices', 'Lab Simulations']
      },
      {
        title: 'B.Sc. Nursing',
        stream: 'nursing',
        duration: '4 years',
        students: '500+',
        description: 'Foundational nursing program covering patient care, clinical skills, and public health.',
        highlights: ['Clinical Postings', 'Simulation Labs', 'Nursing Research']
      },
      {
        title: 'General Nursing and Midwifery (GNM)',
        stream: 'nursing',
        duration: '3 years',
        students: '400+',
        description: 'Practical-focused nursing diploma for roles in hospitals and healthcare centers.',
        highlights: ['Hands-On Training', 'Healthcare Ethics', 'Patient Communication']
      },
      {
        title: 'B.Sc. Medical Laboratory Technology',
        stream: 'allied health',
        duration: '4 years',
        students: '300+',
        description: 'Program focused on diagnostic testing, laboratory management, and pathology.',
        highlights: ['Clinical Lab Training', 'Pathology Techniques', 'Internship']
      },
      {
        title: 'B.Sc. Radiography & Imaging Technology',
        stream: 'allied health',
        duration: '4 years',
        students: '100+',
        description: 'Study of radiologic sciences and medical imaging for diagnostics.',
        highlights: ['MRI/CT Techniques', 'Hospital Internships', 'Imaging Equipment Handling']
      },
      {
        title: 'B.P.T – Bachelor of Physiotherapy',
        stream: 'physiotherapy',
        duration: '4.5 years',
        students: '300+',
        description: 'Health science program training students in rehabilitation and therapeutic techniques.',
        highlights: ['Practical Therapy Sessions', 'Sports Injury Labs', 'Hospital Training']
      },
      {
        title: 'B.O.T – Bachelor of Occupational Therapy',
        stream: 'occupational therapy',
        duration: '4.5 years',
        students: '100+',
        description: 'Focus on therapeutic practices for individuals with physical, sensory, or cognitive disabilities.',
        highlights: ['Community Programs', 'Assistive Technology', 'Mental Health Focus']
      },
      {
        title: 'B.Sc. (Hons.) Agriculture',
        stream: 'agriculture',
        duration: '4 years',
        students: '500+',
        description: 'In-depth learning of crop science, soil management, and modern agricultural techniques.',
        highlights: ['Field Experiments', 'Agronomy Training', 'Agri-Tech Tools']
      },
      {
        title: 'B.A. LL.B. (Hons.)',
        stream: 'law',
        duration: '5 years',
        students: '500+',
        description: 'Integrated course combining arts and legal education with courtroom exposure.',
        highlights: ['Moot Court', 'Legal Aid Clinics', 'Case Studies']
      },
      {
        title: 'BBA – Bachelor of Business Administration',
        stream: 'business',
        duration: '3 years',
        students: '400+',
        description: 'Business fundamentals with managerial and leadership development.',
        highlights: ['Entrepreneurship Focus', 'Business Labs', 'Soft Skill Training']
      },
      {
        title: 'B.Sc. Artificial Intelligence & Machine Learning',
        stream: 'science',
        duration: '3 years',
        students: '400+',
        description: 'A blend of computer science fundamentals with applied AI and ML solutions.',
        highlights: ['Python Projects', 'AI Algorithms', 'Cloud Integration']
      }
    ],
    graduate: [
      {
        title: 'M.D. Community Medicine',
        stream: 'medicine',
        duration: '3 years',
        students: '–',
        description: 'Postgraduate medical program focusing on preventive medicine, epidemiology, and public health policies.',
        highlights: ['Field Training', 'Community Health Projects', 'Public Health Research']
      },
      {
        title: 'M.S. Otorhinolaryngology',
        stream: 'medicine',
        duration: '3 years',
        students: '–',
        description: 'Advanced surgical training in ear, nose, and throat (ENT) disciplines with hands-on clinical exposure.',
        highlights: ['Surgical Practice', 'ENT Clinics', 'Research Opportunities']
      },
      {
        title: 'M.Tech Computer Science and Engineering',
        stream: 'engineering',
        duration: '2 years',
        students: '–',
        description: 'Specialized engineering program focusing on software systems, algorithms, and intelligent computing.',
        highlights: ['Advanced Algorithms', 'Research Thesis', 'Software Architecture']
      },
      {
        title: 'M.Tech CSE (Big Data Analytics)',
        stream: 'engineering',
        duration: '2 years',
        students: '–',
        description: 'Focused on handling massive datasets, data mining, and scalable computing technologies.',
        highlights: ['Data Mining', 'Cloud Computing', 'Real-Time Analytics']
      },
      {
        title: 'M.Tech Internet of Things (IoT)',
        stream: 'engineering',
        duration: '2 years',
        students: '–',
        description: 'Program covering smart systems, sensor networks, and connected device technologies.',
        highlights: ['IoT Frameworks', 'Smart Devices', 'Project-Based Learning']
      },
      {
        title: 'M.Sc. Anaesthesia Technology',
        stream: 'allied health',
        duration: '2 years',
        students: '–',
        description: 'Program preparing professionals in anesthesia techniques for surgical and critical care.',
        highlights: ['Operation Theatre Training', 'Emergency Response', 'Hands-On Clinicals']
      },
      {
        title: 'M.Sc. Clinical Embryology',
        stream: 'allied health',
        duration: '2 years',
        students: '–',
        description: 'Focus on assisted reproductive technologies, fertility science, and embryology lab training.',
        highlights: ['Lab Practicals', 'Fertility Clinics', 'Ethical Practices']
      },
      {
        title: 'M.Sc. Neuroscience',
        stream: 'allied health',
        duration: '2 years',
        students: '–',
        description: 'Explores brain function, neurobiology, and cognitive research methods in clinical settings.',
        highlights: ['Neuro Labs', 'Cognitive Science', 'Clinical Correlation']
      },
      {
        title: 'M.Sc. Radiography & Imaging Technology',
        stream: 'allied health',
        duration: '2 years',
        students: '–',
        description: 'Advanced techniques in diagnostic imaging, radiologic procedures, and medical technology.',
        highlights: ['CT/MRI Imaging', 'Digital Radiography', 'Clinical Training']
      },
      {
        title: 'M.P.T. Orthopaedics',
        stream: 'physiotherapy',
        duration: '2 years',
        students: '–',
        description: 'Specialized physiotherapy in musculoskeletal disorders, orthopaedic rehab, and mobility recovery.',
        highlights: ['Joint Therapy', 'Rehab Labs', 'Clinical Cases']
      },
      {
        title: 'M.P.T. Neurology',
        stream: 'physiotherapy',
        duration: '2 years',
        students: '–',
        description: 'Training in neurorehabilitation techniques for stroke, spinal cord injuries, and neurological conditions.',
        highlights: ['Neurological Exams', 'Case Studies', 'Rehabilitation Training']
      },
      {
        title: 'MBA – Master of Business Administration',
        stream: 'business',
        duration: '2 years',
        students: '–',
        description: 'Comprehensive business program focused on leadership, strategic management, and entrepreneurship.',
        highlights: ['Live Projects', 'Leadership Training', 'Industry Internships']
      },
      {
        title: 'MHA – Master of Hospital Administration',
        stream: 'management',
        duration: '2 years',
        students: '–',
        description: 'Management program tailored for hospital operations, healthcare systems, and quality control.',
        highlights: ['Hospital Visits', 'Case Analysis', 'Healthcare Laws']
      },
      {
        title: 'MCA – Master of Computer Applications',
        stream: 'science',
        duration: '2 years',
        students: '–',
        description: 'Professional IT program focused on system design, application development, and modern computing.',
        highlights: ['Software Projects', 'Cloud Computing', 'Database Systems']
      }
    ],
    doctoral: [
      {
        title: 'Ph.D. in Anatomy',
        stream: 'medicine',
        duration: '3-5 years',
        students: '–',
        description: 'Advanced research in human anatomy with focus on structural biology and clinical correlation.',
        highlights: ['Cadaver Research', 'Histology Studies', 'Interdisciplinary Projects']
      },
      {
        title: 'Ph.D. in Computer Science and Engineering',
        stream: 'engineering',
        duration: '3-5 years',
        students: '–',
        description: 'Research-intensive program focused on advanced computing systems, algorithms, and artificial intelligence.',
        highlights: ['AI/ML Research', 'Publications', 'Research Lab Access']
      },
      {
        title: 'Ph.D. in Electronics and Communication Engineering',
        stream: 'engineering',
        duration: '3-5 years',
        students: '–',
        description: 'Doctoral research in communication systems, signal processing, and VLSI design.',
        highlights: ['IoT Systems', 'Semiconductor Research', 'Collaborative Labs']
      },
      {
        title: 'Ph.D. in Biotechnology',
        stream: 'engineering',
        duration: '3-5 years',
        students: '–',
        description: 'Research program in genetic engineering, molecular biology, and biotech applications.',
        highlights: ['Wet Lab Training', 'Genetic Research', 'Patent-Focused Work']
      },
      {
        title: 'Ph.D. in Biomedical Engineering',
        stream: 'engineering',
        duration: '3-5 years',
        students: '–',
        description: 'Advanced study of engineering principles applied to healthcare technologies and diagnostics.',
        highlights: ['Device Innovation', 'Interdisciplinary Projects', 'Clinical Collaborations']
      },
      {
        title: 'Ph.D. in Nanoscience & Technology',
        stream: 'engineering',
        duration: '3-5 years',
        students: '–',
        description: 'Research focused on nanomaterials, nanoelectronics, and nanoscale engineering.',
        highlights: ['Nano Labs', 'Material Synthesis', 'Emerging Tech Focus']
      },
      {
        title: 'Ph.D. in Physics',
        stream: 'science',
        duration: '3-5 years',
        students: '–',
        description: 'Research-oriented program in classical and modern physics, instrumentation, and theoretical physics.',
        highlights: ['Advanced Labs', 'Quantum Mechanics', 'Collaborative Research']
      },
      {
        title: 'Ph.D. in Chemistry',
        stream: 'science',
        duration: '3-5 years',
        students: '–',
        description: 'Doctoral studies in organic, inorganic, and analytical chemistry with real-world applications.',
        highlights: ['Synthesis Work', 'Spectroscopy', 'Lab Research']
      },
      {
        title: 'Ph.D. in Commerce',
        stream: 'business',
        duration: '3-5 years',
        students: '–',
        description: 'Focused on finance, trade, and emerging trends in business management.',
        highlights: ['Market Research', 'Finance Analytics', 'Publication Support']
      },
      {
        title: 'Ph.D. in Management Studies',
        stream: 'management',
        duration: '3-5 years',
        students: '–',
        description: 'Research in human resource, marketing, and strategic management.',
        highlights: ['Case Studies', 'Industry Tie-ups', 'Corporate Seminars']
      },
      {
        title: 'Ph.D. in Agricultural Sciences',
        stream: 'agriculture',
        duration: '3-5 years',
        students: '–',
        description: 'Research across agronomy, plant breeding, floriculture, and sustainable farming technologies.',
        highlights: ['Field Experiments', 'Crop Genetics', 'Sustainable Agri-Tech']
      },
      {
        title: 'Ph.D. in Law',
        stream: 'law',
        duration: '3-5 years',
        students: '–',
        description: 'Doctoral research in constitutional law, corporate law, and legal systems.',
        highlights: ['Legal Reforms', 'Journals & Publications', 'Policy Research']
      },
      {
        title: 'Ph.D. in Physiotherapy',
        stream: 'physiotherapy',
        duration: '3-5 years',
        students: '–',
        description: 'Advanced research in therapeutic interventions, neuro and ortho rehabilitation.',
        highlights: ['Clinical Studies', 'Therapy Techniques', 'Evidence-Based Practice']
      }
    ],
    certificate: [
      {
        title: 'General Nursing and Midwifery (GNM)',
        stream: 'nursing',
        duration: '3 years',
        students: '–',
        description: 'Skill-based diploma program focusing on patient care, midwifery, and nursing ethics for hospital-based roles.',
        highlights: ['Clinical Rotations', 'Patient Handling', 'Hospital Internship']
      },
      {
        title: 'Diploma in Pharmacy (D.Pharm)',
        stream: 'pharmacy',
        duration: '2 years',
        students: '–',
        description: 'Entry-level professional program in pharmaceutical sciences, focusing on drug formulation and dispensing.',
        highlights: ['Dispensing Practice', 'Pharmacy Law Basics', 'Hospital Training']
      }
    ]
  };

  const filteredPrograms = programs[activeTab].filter(
    (program) => filterStream === 'all' || program.stream === filterStream
  );

  return (
    <div className="pt-16">
      <Hero
        title="Academic Programs"
        subtitle="Discover Your Path to Excellence"
        backgroundImage={images.academics}
      />

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Choose Your Academic Journey
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Explore our comprehensive range of programs designed for your success
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-wrap justify-center mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 mx-2 my-2 rounded-lg font-semibold transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex items-center justify-center mb-12">
              <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400 mr-3" />
              <select
                value={filterStream}
                onChange={(e) => setFilterStream(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                {streams.map((stream) => (
                  <option key={stream.id} value={stream.id}>
                    {stream.label}
                  </option>
                ))}
              </select>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-sm text-blue-600 dark:text-blue-400 font-medium capitalize">
                      {program.stream}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {program.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {program.description}
                  </p>

                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {program.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {program.students} students
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Program Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <span>Learn More</span>
                    <Award className="h-4 w-4" />
                  </button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
