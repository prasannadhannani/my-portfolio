import React, { useState, useEffect } from 'react';

// --- Custom Color Definition ---
const ACCENT_COLOR = "#56365C"; // The primary purple accent color
const TEXT_DARK_COLOR = "#1f2937"; // A dark gray for main body text
const BACKGROUND_LIGHT = "bg-white"; // Pure white for the global background
const CARD_BACKGROUND = "#AE98AA"; // Light gray for card elements

// --- Static Data Structures (Content remains consistent) ---
const profileName = "Dhanani Prasanna";
const contact = {
  email: "prasannadhanani@gmail.com",
  phone: "+91 6281429282",
  linkedin: "https://www.linkedin.com/in/dhanani-jnana-prasanna/",
  location: "Vijayawada, 520003"
};

const skillsData = [
  {
    category: 'Languages',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: ACCENT_COLOR }} className="w-5 h-5 mr-2" ><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
    ),
    items: ['Python', 'Java', 'C'],
    style: { borderColor: ACCENT_COLOR },
  },
  {
    category: 'Web Development',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2 text-lime-600"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 0 4 10 15.3 15.3 0 0 0-4 10 15.3 15.3 0 0 0-4-10 15.3 15.3 0 0 0 4-10z"></path></svg>
    ),
    items: ['HTML & CSS', 'JavaScript', 'Node.js','React.js'],
    style: { borderColor: '#84cc16' },
  },
  {
    category: 'Data / AI/ML',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2 text-red-600"><path d="M12 1a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2z"></path><path d="M15 8c0 2.21-1.79 4-4 4H9c-2.21 0-4-1.79-4-4"></path><path d="M12 7h.01"></path><path d="M9 7h.01"></path><path d="M12 17c0 2.21-1.79 4-4 4H7c-2.21 0-4-1.79-4-4"></path><path d="M21 17c0 2.21-1.79 4-4 4h-1a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1c2.21 0 4-1.79 4-4"></path><path d="M18 12c0 2.21-1.79 4-4 4h-1c-2.21 0-4-1.79-4-4"></path></svg>
    ),
    items: ['AI / ML Concepts', 'Data Science', 'SQL (Database Tool)'],
    style: { borderColor: '#dc2626' },
  },
  {
    category: 'Cloud / IoT',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2 text-amber-600"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.213"></path><path d="m16 19-2 2-4-4"></path></svg>
    ),
    items: ['AWS-Cloud Scenarios', 'Internet of Things (IoT)', 'Cybersecurity (Cisco)'],
    style: { borderColor: '#d97706' },
  },
];

const projectsData = [
  {
    title: 'Smart Security System for Detecting Criminal Activities & Road Accidents',
    subtitle: 'Final Year Project | Deep Learning & ML',
    description: 'A critical project utilizing "MobileNetV2 and LSTM Models" to analyze video footage to identify criminal activities and road accidents in real-time. This project was recognized for its innovation and potential, earning the "3rd Prize for Best Final Year Project" from the CSE Department.',
    tags: ['Deep Learning', 'Machine Learning', 'AI/ML'],
    badge: '3rd Prize Winner',
    tagBg: 'bg-indigo-100 text-indigo-700',
  },
  {
    title: 'Smart Range Limit Shopping Basket',
    subtitle: 'Internship Project @ NIT Warangal',
    description: 'A final project completed during the Industrial Internet of Things internship at NITW. This involved integrating IoT principles to manage, monitor, and enforce item capacity or range limits within a shopping environment through automation and mechatronics.',
    tags: ['IIoT', 'Automation', 'Mechatronics'],
    badge: null,
    tagBg: 'bg-teal-100 text-teal-700',
  },
];

const educationData = [
  {
    year: '2025',
    degree: 'B.Tech in CSE',
    institution: 'Lakireddy Bali Reddy College of Engineering',
    gpa: '7.79 GPA',
  },
  {
    year: '2019-2021',
    degree: 'Intermediate - MPC',
    institution: 'Sri Kakatiya Jr. College',
    gpa: '7.96 GPA',
  },
  {
    year: '2018-2019',
    degree: 'SSC',
    institution: 'Ravindra Bharathi High School',
    gpa: '8.70 GPA',
  },
];

const extraCurricularsData = [
  {
    activity: 'NSS Volunteer',
    description: 'Active volunteer at Chandragudem Village, Myalvaram.',
  },
  {
    activity: 'Sports (Volleyball)',
    description: 'Regularly participate in Volleyball.',
  },
  {
    activity: 'Yoga Practice',
    description: 'Practicing yoga to improve physical and mental well-being.',
  },
];
// --- End Data Structures ---

// --- Icons (Using Lucide-like SVGs) ---
const HomeIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>);
const UserIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>);
const ZapIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>);
const BriefcaseIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>);
const BookOpenIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>);
const MailIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.83 1.83 0 0 1-2.06 0L2 7"/></svg>);
const PhoneIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-4.71-4.71 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
const LinkedinIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.528-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>);
const MenuIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>);
const XIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>);


const SectionTitle = ({ children, icon: Icon }) => (
  <div className="flex items-center mb-8">
    <Icon style={{ color: ACCENT_COLOR }} className="w-8 h-8 mr-3" />
    <h2 className="text-3xl font-bold relative" style={{ color: TEXT_DARK_COLOR }}>
      {children}
      <span className="absolute left-0 -bottom-1 w-full h-[3px] opacity-70 rounded-full" style={{ backgroundColor: ACCENT_COLOR }}></span>
    </h2>
  </div>
);

const NavLink = ({ to, icon: Icon, label }) => (
  <a
    href={`#${to}`}
    // Updated: Added transform, hover:translate-x-1, and smoother group-hover effects
    className="flex items-center text-gray-700 hover:bg-gray-200 p-3 rounded-lg transition-all duration-300 group hover:translate-x-1"
    style={{ transition: 'all 0.3s' }}
  >
    <Icon className="w-5 h-5 mr-3 transition-all duration-300 group-hover:scale-105" style={{ color: ACCENT_COLOR }} />
    <span className="font-medium transition-all duration-300" style={{ color: TEXT_DARK_COLOR }}>{label}</span>
  </a>
);

// --- Side Navigation Component ---
const Sidebar = ({ isOpen, setIsOpen }) => {
  const sections = [
    { id: 'hero', label: 'Home', icon: HomeIcon },
    { id: 'about', label: 'About Me', icon: UserIcon },
    { id: 'skills', label: 'Skills', icon: ZapIcon },
    { id: 'projects', label: 'Projects', icon: BriefcaseIcon },
    { id: 'education', label: 'Academics', icon: BookOpenIcon },
    { id: 'contact', label: 'Contact', icon: MailIcon },
  ];

  const handleNavigation = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Overlay for mobile view */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-gray-900/70 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Main Sidebar - Light background, Dark text */}
      <nav
        className={`fixed top-0 left-0 h-full w-64 ${BACKGROUND_LIGHT} border-r border-gray-200 p-6 z-40 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-extrabold tracking-wider" style={{ color: TEXT_DARK_COLOR }}>
            <span style={{ color: ACCENT_COLOR }}>&lt;</span>{profileName.split(' ')[1]}<span style={{ color: ACCENT_COLOR }}>/&gt;</span>
          </h1>
          <button
            className="text-gray-600 hover:text-gray-900 md:hidden p-1 rounded-full hover:bg-gray-200 transition-colors duration-300"
            style={{ color: ACCENT_COLOR }}
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="space-y-2">
          {sections.map(section => (
            <a key={section.id} onClick={() => handleNavigation(section.id)} className="cursor-pointer">
              <NavLink to={section.id} icon={section.icon} label={section.label} />
            </a>
          ))}
        </div>

        {/* Contact Info in Sidebar */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-sm text-gray-500 space-y-2 relative z-10">
  {/* 📞 Clickable Phone Link */}
  <a 
    href="tel:+916281429282"
    className="flex items-center text-gray-700 hover:text-gray-900 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
  >
    <PhoneIcon className="w-4 h-4 mr-2" style={{ color: ACCENT_COLOR }} />
    <span>+91 6281429282</span>
  </a>

  {/* 📧 Clickable Email Link */}
  <a 
    href="mailto:prasannadhanani@gmail.com"
    className="flex items-center text-gray-700 hover:text-gray-900 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
  >
    <MailIcon className="w-4 h-4 mr-2" style={{ color: ACCENT_COLOR }} />
    <span>prasannadhanani@gmail.com</span>
  </a>

  {/* 🔗 Clickable LinkedIn Link */}
  <a 
    href="https://www.linkedin.com/in/dhanani-jnana-prasanna/"
    target="_blank" 
    rel="noopener noreferrer"
    className="flex items-center text-gray-700 hover:text-gray-900 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
  >
    <LinkedinIcon className="w-4 h-4 mr-2" style={{ color: ACCENT_COLOR }} />
    <span>LinkedIn Profile</span>
  </a>
</div>


      </nav>
    </>
  );
};

// --- Main App Component ---
const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Set light mode and Inter font globally
    document.body.className = `${BACKGROUND_LIGHT} ${TEXT_DARK_COLOR} font-inter scroll-smooth`;

    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isSidebarOpen]);

  // Function to create smooth scroll effect and navigation highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const id = entry.target.getAttribute('id');
          const navLink = document.querySelector(`nav a[href="#${id}"]`);

          if (navLink) {
            const spanElement = navLink.querySelector('span'); // Target the text part
            if (entry.isIntersecting) {
              spanElement.style.color = ACCENT_COLOR;
            } else {
              spanElement.style.color = TEXT_DARK_COLOR; // Revert to dark text
            }
          }
        });
      },
      { threshold: 0.5, rootMargin: '-20% 0% -70% 0%' }
    );

    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);


  return (
    <div className="min-h-screen flex">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 p-4 md:p-10 transition-all duration-300">

        {/* Mobile Header/Menu Button */}
        <header className="sticky top-0 bg-white/90 backdrop-blur-sm z-30 py-4 mb-4 md:hidden border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold" style={{ color: TEXT_DARK_COLOR }}>{profileName}</h2>
            <button
              className="p-2 rounded-lg transition-colors duration-300 hover:bg-gray-200"
              style={{ color: ACCENT_COLOR }}
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </header>

        <main>
          {/* 1. Hero Section - Centered and Impactful */}
          <section
  id="hero"
  className="relative min-h-[80vh] flex flex-col items-start justify-center text-left py-16 px-12 md:px-24 overflow-hidden"
>
  {/* Profile Image - Top Right (Static, slightly lower) */}
  <div
    className="absolute top-32 right-12 w-48 h-48 md:w-56 md:h-56 border-4 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
    style={{
      borderColor: "#92487A",
      boxShadow: "0 0 25px rgba(146, 72, 122, 0.5)",
    }}
  >
    <img
      src="my_photo.jpg"
      alt="Dhanani Jnana Prasanna"
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 ease-in-out"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://placehold.co/256x256/FFFFFF/92487A?text=JP";
      }}
    />
  </div>

  {/* Main Text (slightly shifted left) */}
  <div className="max-w-2xl">
    <p className="text-lg font-semibold mb-2 uppercase tracking-widest text-[#92487A]">
      Hello, I'm
    </p>
    <h1 className="text-5xl sm:text-6xl font-extrabold mb-4 leading-tight text-[#1a1a1a]">
      Dhanani Jnana Prasanna
    </h1>
    <p className="text-2xl text-gray-600 font-light mb-10">
      A Computer Science Graduate
    </p>

    {/* Buttons */}
    <div className="flex flex-wrap gap-4">
      <a
        href="#projects"
        className="text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-[1.05]"
        style={{
          backgroundColor: "#92487A",
          boxShadow: "0 4px 10px rgba(146, 72, 122, 0.5)",
        }}
      >
        View Projects
      </a>
      <a
        href="#contact"
        className="border font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-[1.05]"
        style={{ borderColor: "#92487A", color: "#92487A" }}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#92487A")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
      >
        Get In Touch
      </a>
    </div>
  </div>
</section>



          {/* 2. About Me Section - Simple Card */}
          <section id="about" className="py-16">
            <SectionTitle icon={UserIcon}>About Me</SectionTitle>
            {/* Added subtle hover shadow and lift */}
            <div className={`${CARD_BACKGROUND} p-8 rounded-xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px]`}>
              <p className="text-gray-700 leading-relaxed text-lg">
                Hello! I'm recent Computer Science Graduate with a strong foundation and practical experience in both low-level programming and full-stack development. I am proficient in C, Python, HTML, CSS, and JavaScript, complemented by knowledge of Data Structures, AI/ML concepts, and sSQL. My academic projects and internships demonstrate proven problem-solving and implementation skills. I am seeking a Software Engineer role where I can immediately contribute my skills to build innovative technology solutions.
              </p>
            </div>
          </section>

          {/* 3. Skills Section - Grid with Colored Borders */}
          <section id="skills" className="py-16">
            <SectionTitle icon={ZapIcon}>Technical Expertise</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillsData.map((skill, index) => (
                // Skills Card Hover: Increased shadow, scale lift
                <div 
                  key={index} 
                  className={`${CARD_BACKGROUND} p-6 rounded-xl shadow-lg transition-all duration-300 border-t-4 border-l-4 hover:shadow-2xl hover:scale-[1.01] hover:translate-y-[-4px]`} 
                  style={{ ...skill.style, boxShadow: `0 0 15px rgba(146, 72, 122, 0.2)` }}
                >
                  <h3 className="font-bold text-xl mb-3 flex items-center" style={{ color: ACCENT_COLOR }}>
                    {skill.icon}
                    {skill.category}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-500">
                    {/* Skill Tag Hover: Slight background change */}
                    {skill.items.map((item) => (
                      <span key={item} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full font-medium transition duration-200 hover:bg-gray-300 hover:text-black">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Projects Section - Featured Cards with Hover Effect */}
          <section id="projects" className="py-16">
            <SectionTitle icon={BriefcaseIcon}>Projects & Achievements</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectsData.map((project, index) => (
                // Project Card Hover: Translate lift, border color change to full ACCENT_COLOR
                <div 
                  key={index} 
                  className={`${CARD_BACKGROUND} p-6 rounded-xl shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:translate-y-[-4px]`} 
                  style={{ border: `1px solid ${ACCENT_COLOR}1A`, boxShadow: `0 0 20px rgba(146, 72, 122, 0.2)` }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold" style={{ color: ACCENT_COLOR }}>
                      {project.title}
                    </h3>
                    {project.badge && (
                      <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md ml-3 whitespace-nowrap">
                        {project.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mb-3">{project.subtitle}</p>
                  <p className="text-gray-700 mb-5">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`inline-block text-xs px-3 py-1 rounded-lg font-semibold ${project.tagBg} transition duration-200 hover:opacity-80`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Education & Extra-Curriculars Section - Timeline Layout */}
          <section id="education" className="py-16">
            <SectionTitle icon={BookOpenIcon}>Academic Timeline</SectionTitle>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Education Timeline */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-200 pb-3" style={{ color: TEXT_DARK_COLOR }}>Education</h3>
                <ol className="relative ml-4" style={{ borderLeft: `2px solid ${ACCENT_COLOR}80` }}>
                  {educationData.map((edu, index) => (
                    <li key={index} className="mb-10 ml-6 p-2 rounded-lg transition-all duration-200 hover:bg-gray-100/50 cursor-pointer">
                      <span className="absolute flex items-center justify-center w-6 h-6 bg-white rounded-full -left-3 ring-8 ring-white border" style={{ borderColor: ACCENT_COLOR }}>
                        <svg className="w-3 h-3" style={{ color: ACCENT_COLOR }} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      </span>
                      <h4 className="flex items-center mb-1 text-xl font-semibold" style={{ color: TEXT_DARK_COLOR }}>{edu.degree}</h4>
                      <time className="block mb-2 text-sm font-normal leading-none" style={{ color: ACCENT_COLOR }}>{edu.institution} ({edu.year})</time>
                      <p className="text-base font-normal text-gray-600">Performance: {edu.gpa}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Extra-Curriculars List */}
              <div className={`${CARD_BACKGROUND} p-6 rounded-xl shadow-lg border border-gray-200`}>
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-200 pb-3" style={{ color: TEXT_DARK_COLOR }}>Extra-Curriculars</h3>
                <ul className="space-y-4">
                  {extraCurricularsData.map((extra, index) => (
                    // Added hover effect to individual list items
                    <li key={index} className="flex items-start p-2 rounded-lg transition-all duration-200 hover:bg-gray-100/50 cursor-default">
                      <span style={{ color: ACCENT_COLOR }} className="text-xl mr-3">•</span>
                      <div>
                        <p className="font-semibold" style={{ color: TEXT_DARK_COLOR }}>{extra.activity}</p>
                        <p className="text-sm text-gray-600">{extra.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Contact Section - Centered and Clear */}
          <section id="contact" className="py-16">
            <SectionTitle icon={MailIcon}>Get In Touch</SectionTitle>
            <div className="max-w-xl mx-auto p-8 bg-gray-50 rounded-xl shadow-lg border border-gray-200 text-center transition-all duration-300 hover:shadow-2xl">
              <p className="text-lg text-gray-700 mb-6">
                I am actively looking for new opportunities. Feel free to reach out via email or phone!
              </p>
              <div className="space-y-4">
                {/* Updated: Added modern hover style for contact links */}
                <a href={`mailto:${contact.email}`} className="flex items-center justify-center text-lg font-medium transition-all duration-300 hover:scale-[1.02] group" style={{ color: TEXT_DARK_COLOR }}>
                  <MailIcon className="w-5 h-5 mr-3 transition-colors duration-300 group-hover:scale-110" style={{ color: ACCENT_COLOR }} /> 
                  <span className="group-hover:text-gray-900">{contact.email}</span>
                </a>
                <a href={`tel:${contact.phone.replace(/ /g, '')}`} className="flex items-center justify-center text-lg font-medium transition-all duration-300 hover:scale-[1.02] group" style={{ color: TEXT_DARK_COLOR }}>
                  <PhoneIcon className="w-5 h-5 mr-3 transition-colors duration-300 group-hover:scale-110" style={{ color: ACCENT_COLOR }} /> 
                  <span className="group-hover:text-gray-900">{contact.phone}</span>
                </a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center text-lg font-medium transition-all duration-300 hover:scale-[1.02] group" style={{ color: TEXT_DARK_COLOR }}>
                  <LinkedinIcon className="w-5 h-5 mr-3 transition-colors duration-300 group-hover:scale-110" style={{ color: ACCENT_COLOR }} /> 
                  <span className="group-hover:text-gray-900">LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} {profileName}. Designed with React js and Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
};

export default App;