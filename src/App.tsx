import  { useState, useEffect } from 'react';
import { 
  Github, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Code,
  Cpu,
  Wifi,
  Zap,
  Thermometer,
 
  Calendar,
  Award,
 
  BookOpen,
  Briefcase,
  ChevronDown,
  Menu,
  X,
  Linkedin,
  Building,
  Globe,
  Database,
  Server,
  Layers
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Fingerprint Door Lock System",
      description: "Advanced biometric security system using fingerprint authentication for secure access control. Features real-time verification, user management, and access logging.",
      technologies: ["Arduino", "Fingerprint Sensor", "RFID", "LCD Display", "Servo Motor"],
      features: [
        "Biometric fingerprint authentication",
        "RFID backup access system",
        "Real-time access logging",
        "User enrollment and management",
        "Emergency override mechanism",
        "Low power consumption design"
      ],
      image: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Security Systems",
      status: "Completed",
      duration: "3 months"
    },
    {
      id: 2,
      title: "Single Phase Motor Control via Telegram Bot",
      description: "IoT-based motor control system using ESP32 and Telegram bot for remote monitoring and control. Enables wireless motor operation with real-time status updates.",
      technologies: ["ESP32", "Telegram Bot API", "WiFi", "Relay Module", "Current Sensor"],
      features: [
        "Remote motor control via Telegram",
        "Real-time status monitoring",
        "Current consumption tracking",
        "Scheduled operation support",
        "Emergency stop functionality",
        "Multi-user access control"
      ],
      image: "https://images.pexels.com/photos/159298/gears-cogs-machine-machinery-159298.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "IoT Automation",
      status: "Completed",
      duration: "2 months"
    },
    {
      id: 3,
      title: "Smart Farming System with ESP32 & GSM",
      description: "Comprehensive agricultural monitoring and control system using ESP32, GSM modem, and multiple sensors for precision farming and automated irrigation.",
      technologies: ["ESP32", "GSM Module", "DHT22", "NPK Sensor", "Soil Moisture", "Relay Control"],
      features: [
        "Multi-parameter sensor monitoring",
        "NPK soil analysis and reporting",
        "Automated irrigation control",
        "GSM-based remote notifications",
        "Weather-based decision making",
        "Data logging and analytics",
        "Mobile app integration",
        "Solar power compatibility"
      ],
      image: "https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Agricultural IoT",
      status: "In Progress",
      duration: "4 months"
    }
  ];

  const internships = [
    {
      id: 1,
      company: "Sunshine Powertronics Pvt Limited",
      location: "Manjari (BK), Pune",
      position: "IoT Development Intern",
      duration: "6 months",
      period: "Jan 2024 - Jun 2024",
      description: "Worked on ESP32-based IoT projects focusing on power electronics and automation systems. Developed firmware for industrial monitoring applications.",
      technologies: ["ESP32", "C/C++", "IoT Protocols", "Sensor Integration", "Power Electronics"],
      achievements: [
        "Developed ESP32-based monitoring system for power inverters",
        "Implemented wireless communication protocols for industrial applications",
        "Optimized power consumption in battery-operated IoT devices",
        "Created real-time data logging and visualization systems"
      ],
      type: "Technical"
    },
   {
  id: 2,
  company: "BlackBuck Solutions Pvt Ltd",
  location: "Pune",
  position: "Real-Time Drone Operating System Intern",
  duration: "4 months",
  period: "Jul 2023 - Oct 2023",
  description: "Worked on the development of a real-time operating system for autonomous drones, focusing on flight control, sensor integration, and system optimization.",
  technologies: ["C/C++", "RTOS (FreeRTOS)", "ROS", "Python", "Embedded Systems", "Drone SDKs"],
  achievements: [
    "Developed and optimized real-time flight control algorithms",
    "Integrated multiple sensors (IMU, GPS, LIDAR) for autonomous navigation",
    "Worked on communication protocols for drone-to-ground station interaction",
    "Contributed to modular design for scalability and reliability of the OS"
  ],
  type: "Embedded Systems"
}

  ];
  const skills = [
    // Hardware & Embedded Skills
    { name: "Embedded Systems", level: 90, icon: Cpu },
    { name: "IoT Development", level: 85, icon: Wifi },
    { name: "Circuit Design", level: 80, icon: Zap },
    { name: "Programming (C/C++)", level: 88, icon: Code, category: "Hardware" },
    { name: "PCB Design", level: 75, icon: Cpu },
    { name: "Sensor Integration", level: 92, icon: Thermometer, category: "Hardware" },
    
    // Web Development Skills
    { name: "HTML/CSS", level: 85, icon: Globe, category: "Web" },
    { name: "JavaScript", level: 80, icon: Code, category: "Web" },
    { name: "Bootstrap", level: 75, icon: Layers, category: "Web" },
    { name: "Node.js", level: 78, icon: Server, category: "Web" },
    { name: "Spring Boot", level: 72, icon: Database, category: "Web" },
    { name: "DSA & Problem Solving", level: 85, icon: Code, category: "Programming" }
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">JA</span>
              </div>
              <div>
                <h1 className={`font-bold text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                  Jadhav Abhishek
                </h1>
                <p className={`text-sm ${isScrolled ? 'text-gray-600' : 'text-gray-200'}`}>
                  ENTC Engineer
                </p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize font-medium transition-colors duration-200 ${
                    activeSection === section
                      ? (isScrolled ? 'text-blue-600' : 'text-yellow-400')
                      : (isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white hover:text-yellow-400')
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4">
              <div className="flex flex-col space-y-3">
                {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize font-medium text-left py-2 transition-colors duration-200 ${
                      activeSection === section
                        ? (isScrolled ? 'text-blue-600' : 'text-yellow-400')
                        : (isScrolled ? 'text-gray-700' : 'text-white')
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Jadhav Abhishek
              
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-4">
              ENTC Engineer & Full Stack Developer
            </p>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Passionate about IoT, Embedded Systems, and Web Development. 
              Specializing in ESP32-based projects, full-stack applications, and innovative electronic systems.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200 flex items-center space-x-2"
              >
                <Briefcase className="w-5 h-5" />
                <span>View Projects</span>
              </button>
              <a
                href="https://github.com/jadhavabhishek"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors duration-200 flex items-center space-x-2"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/jadhavabhishek"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="w-80 h-80 mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse opacity-20"></div>
              
              {/* --- MODIFIED PART --- */}
              <div className="absolute inset-4 rounded-full overflow-hidden shadow-lg">
                <img 
                  src="photo.jpg"
                  alt="Jadhav Abhishek Vasant" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* --- END OF MODIFICATION --- */}

            </div>
            
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white" />
      </div>
    </section>
      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ENTC Engineering student with expertise in both hardware and software development, passionate about creating innovative technology solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Professional Profile</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Education</h4>
                    <p className="text-gray-600">Bachelor of Engineering in Electronics & Telecommunication</p>
                    <p className="text-sm text-gray-500">Specialization in Embedded Systems, IoT, and Web Development</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Cpu className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Expertise</h4>
                    <p className="text-gray-600">ESP32 Development, IoT Systems, Full Stack Web Development</p>
                    <p className="text-sm text-gray-500">Hardware-Software integration with modern web technologies</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Globe className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Web Development</h4>
                    <p className="text-gray-600">Full Stack Development with Modern Frameworks</p>
                    <p className="text-sm text-gray-500">React.js, Node.js, Spring Boot, and Database Management</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Achievements</h4>
                    <p className="text-gray-600">Successful internships and multiple project implementations</p>
                    <p className="text-sm text-gray-500">Strong problem-solving skills with DSA expertise</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">abhishekjadhav1306@email.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">+91 8767473411 </span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-5 h-5 text-red-600" />
                  <span className="text-gray-700">Pune,Maharashtra, India</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Github className="w-5 h-5 text-gray-800" />
                  <a 
                    href="https://github.com/jadhavabhishek" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                  >
                    github.com/jadhavabhishek
                  </a>
                </div>
                <div className="flex items-center space-x-4">
                  <Linkedin className="w-5 h-5 text-blue-700" />
                  <a 
                    href="https://linkedin.com/in/jadhavabhishek" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
                  >
                    linkedin.com/in/jadhavabhishek
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Experience</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hands-on experience in both hardware and software development through industry internships
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
              
              <div className="space-y-12">
                {internships.map((internship) => (
                  <div key={internship.id} className="relative flex items-start space-x-8">
                    {/* Timeline dot */}
                    <div className="flex-shrink-0 w-16 h-16 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center shadow-lg">
                      <Building className="w-6 h-6 text-blue-600" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">{internship.position}</h3>
                          <h4 className="text-xl text-blue-600 font-semibold mb-1">{internship.company}</h4>
                          <p className="text-gray-600 flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {internship.location}
                          </p>
                        </div>
                        <div className="mt-4 md:mt-0 text-right">
                          <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                            internship.type === 'Technical' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {internship.type}
                          </span>
                          <p className="text-gray-500 mt-2 flex items-center justify-end">
                            <Calendar className="w-4 h-4 mr-2" />
                            {internship.period}
                          </p>
                          <p className="text-sm text-gray-400">{internship.duration}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-6 leading-relaxed">{internship.description}</p>
                      
                      <div className="mb-6">
                        <h5 className="font-semibold text-gray-800 mb-3">Key Achievements:</h5>
                        <ul className="space-y-2">
                          {internship.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-semibold text-gray-800 mb-3">Technologies Used:</h5>
                        <div className="flex flex-wrap gap-2">
                          {internship.technologies.map((tech, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative IoT and embedded systems projects showcasing practical engineering solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-black bg-opacity-50 text-white rounded-full text-xs font-medium">
                      {project.duration}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                    <ExternalLink className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors duration-200" />
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Key Features:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{project.category}</span>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Technical Skills</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive expertise spanning hardware development, embedded systems, and modern web technologies
            </p>
          </div>
          
          {/* Skills Categories */}
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Hardware & Embedded</h3>
                <p className="text-gray-600">ESP32, Arduino, IoT Systems, Circuit Design</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Web Development</h3>
                <p className="text-gray-600">Full Stack Development, Modern Frameworks</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Programming</h3>
                <p className="text-gray-600">DSA, Problem Solving, Multiple Languages</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              const getCategoryColor = (category: string) => {
                switch (category) {
                  case 'Hardware': return 'bg-blue-50 border-blue-200';
                  case 'Web': return 'bg-green-50 border-green-200';
                  case 'Programming': return 'bg-purple-50 border-purple-200';
                  default: return 'bg-gray-50 border-gray-200';
                }
              };
              
              const getIconColor = (category: string) => {
                switch (category) {
                  case 'Hardware': return 'bg-blue-100 text-blue-600';
                  case 'Web': return 'bg-green-100 text-green-600';
                  case 'Programming': return 'bg-purple-100 text-purple-600';
                  default: return 'bg-gray-100 text-gray-600';
                }
              };
              
              const getBarColor = (category: string) => {
                switch (category) {
                  case 'Hardware': return 'from-blue-500 to-blue-600';
                  case 'Web': return 'from-green-500 to-green-600';
                  case 'Programming': return 'from-purple-500 to-purple-600';
                  default: return 'from-gray-500 to-gray-600';
                }
              };
              
              return (
                <div key={index} className={`rounded-xl p-6 border-2 transition-all duration-300 hover:shadow-lg ${getCategoryColor(skill.category)}`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getIconColor(skill.category)}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{skill.name}</h3>
                      <p className="text-sm text-gray-600">{skill.level}% Proficiency</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`bg-gradient-to-r ${getBarColor(skill.category)} h-3 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <Code className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-2xl text-gray-800">20+</h3>
              <p className="text-gray-600">Projects Completed</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
              <Building className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-bold text-2xl text-gray-800">2</h3>
              <p className="text-gray-600">Internships</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
              <Wifi className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="font-bold text-2xl text-gray-800">10+</h3>
              <p className="text-gray-600">IoT Solutions</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6">
              <Globe className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="font-bold text-2xl text-gray-800">5+</h3>
              <p className="text-gray-600">Web Applications</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 to-purple-900">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        Ready to collaborate on innovative IoT, embedded systems, and web development projects
      </p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
      <div className="text-white">
        <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
        <p className="text-gray-300 mb-8 leading-relaxed">
          I'm always interested in discussing new opportunities, innovative projects, and collaborations 
          in IoT, embedded systems, and web development. Whether you have a hardware project, need a 
          web application, or want to integrate both, feel free to reach out!
        </p>
        
        <div className="space-y-6">
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
            <div className="w-12 h-12 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
  <h4 className="font-semibold">Email</h4>
  <a 
    href="mailto:abhishek.jadhav1306@email.com" 
    className="text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
  >
    abhishekjadhav1306@email.com
  </a>
</div>

          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
            <div className="w-12 h-12 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
              <Github className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-semibold">GitHub</h4>
              <a 
                href="https://github.com/Abhishekjadhav007" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
              >
                https://github.com/Abhishekjadhav007
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
            <div className="w-12 h-12 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
              <Linkedin className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-semibold">LinkedIn</h4>
              <a 
                href="https://www.linkedin.com/in/abhishek-jadhav-93b911286/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
              >
                lhttps://www.linkedin.com/in/abhishek-jadhav-93b911286/
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
            <div className="w-12 h-12 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-semibold">Location</h4>
              <p className="text-gray-300">Maharashtra, India</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300">
        <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
        <form className="space-y-6">
          <div className="relative">
            <label className="block text-white/80 font-medium mb-2">Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
              placeholder="Your Name"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 mt-6 pointer-events-none">
              <span className="text-white/30">✎</span>
            </div>
          </div>
          
          <div className="relative">
            <label className="block text-white/80 font-medium mb-2">Email</label>
            <input 
              type="email" 
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
              placeholder="your.email@example.com"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 mt-6 pointer-events-none">
              <span className="text-white/30">@</span>
            </div>
          </div>
          
          <div className="relative">
            <label className="block text-white/80 font-medium mb-2">Message</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none transition-all duration-200"
              placeholder="Tell me about your project idea..."
            ></textarea>
            <div className="absolute bottom-3 right-3 flex items-center pointer-events-none">
              <span className="text-white/30 text-sm">⌄</span>
            </div>
          </div>
          
          <button 
            type="submit"
            className="w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold rounded-lg hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-yellow-400/30"
          >
            <span className="relative">
              <span className="absolute -inset-1 bg-white/30 rounded-lg blur opacity-0 group-hover:opacity-50 transition duration-300"></span>
              <span className="relative">Send Message</span>
            </span>
            <span className="text-lg">→</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AR</span>
              </div>
              <div>
                <h3 className="font-bold text-xl">Jadhav Abhishek Vasant </h3>
                <p className="text-gray-400 text-sm">ENTC Engineering Student</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Building the future with innovative biomedical electronics and healthcare technology solutions
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <a 
                href="https://github.com/Abhishekjadhav007" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors duration-200"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/abhishek-jadhav-93b911286/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors duration-200"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="mailto:abhishekjadhav1306@gmail.com"
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors duration-200"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-500 text-sm">
                © 2024 Jadhav Abhishe Vasant. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;