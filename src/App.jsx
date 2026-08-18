import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Heart, 
  Baby, 
  Sparkles, 
  Briefcase, 
  Video, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Check, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  MessageSquare,
  Award,
  Users,
  Compass
} from 'lucide-react';
import logoImg from './assets/logo.png';
import previewImg from './assets/preview.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Portfolio category filter state
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  
  // Custom Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Service Detail Expand State
  const [selectedService, setSelectedService] = useState(null);

  // Booking Form State
  const [bookingFormData, setBookingFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    eventType: 'Wedding Photography',
    eventDate: '',
    location: '',
    package: 'PREMIUM',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Stats Counters
  const [counters, setCounters] = useState({
    shoots: 0,
    clients: 0,
    experience: 0,
    moments: 0
  });

  useEffect(() => {
    // Elegant stats counting animation simulation
    const interval = setInterval(() => {
      setCounters(prev => {
        const shootsTarget = 1500;
        const clientsTarget = 1000;
        const experienceTarget = 8;
        const momentsTarget = 3000;

        return {
          shoots: prev.shoots < shootsTarget ? Math.min(prev.shoots + 50, shootsTarget) : shootsTarget,
          clients: prev.clients < clientsTarget ? Math.min(prev.clients + 35, clientsTarget) : clientsTarget,
          experience: prev.experience < experienceTarget ? Math.min(prev.experience + 1, experienceTarget) : experienceTarget,
          moments: prev.moments < momentsTarget ? Math.min(prev.moments + 100, momentsTarget) : momentsTarget
        };
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Handle Tab Navigation & Scroll to top
  const handleNavClick = (tabName) => {
    setActiveTab(tabName);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Portfolio items data
  const portfolioItems = [
    {
      id: 1,
      category: 'Wedding',
      title: 'Royal Indian Wedding',
      img: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=600&auto=format&fit=crop',
      size: 'large'
    },
    {
      id: 2,
      category: 'Baby',
      title: 'Sweet Newborn Smile',
      img: 'https://images.unsplash.com/photo-1519689680058-324335c77ebe?q=80&w=600&auto=format&fit=crop',
      size: 'small'
    },
    {
      id: 3,
      category: 'Pre Wedding',
      title: 'Sunset Beach Romance',
      img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop',
      size: 'medium'
    },
    {
      id: 4,
      category: 'Portrait',
      title: 'Classic Indian Bride',
      img: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=600&auto=format&fit=crop',
      size: 'medium'
    },
    {
      id: 5,
      category: 'Candid',
      title: 'Laughter during Rituals',
      img: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=600&auto=format&fit=crop',
      size: 'large'
    },
    {
      id: 6,
      category: 'Events',
      title: 'Sangeet Night Celebration',
      img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop',
      size: 'small'
    },
    {
      id: 7,
      category: 'Corporate',
      title: 'Executive Corporate Event',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop',
      size: 'medium'
    },
    {
      id: 8,
      category: 'Pre Wedding',
      title: 'Heritage Palace Love',
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop',
      size: 'large'
    }
  ];

  const filteredPortfolio = portfolioFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === portfolioFilter);

  // Open Lightbox
  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredPortfolio.length);
  };

  const prevLightboxImage = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredPortfolio.length) % filteredPortfolio.length);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, filteredPortfolio]);

  // Form submit handler
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingFormData.name || !bookingFormData.mobile || !bookingFormData.email || !bookingFormData.eventDate) {
      setFormError('Please fill in all mandatory fields.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  // Services details content
  const serviceDetails = [
    {
      id: 'wedding',
      title: 'Wedding Photography',
      icon: <Camera size={24} />,
      desc: 'Capture every emotion, ritual, family moment, and grand celebration. We ensure your special day is framed with absolute elegance.',
      img: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop',
      features: ['2 Senior Photographers', 'High-end Candid Coverage', 'Traditional Portraits', 'Full Cinematic Video & Teaser', 'Exclusive Wedding Album', 'Drone Coverage']
    },
    {
      id: 'pre-wedding',
      title: 'Pre Wedding Shoots',
      icon: <Heart size={24} />,
      desc: 'Creative cinematic couple shoots at beautiful locations. Bring your love story to life through artistic themes and breathtaking landscapes.',
      img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
      features: ['Custom Location Assistance', 'Props and Styling Setup', 'Cinematic Couple Video Reel', '40 Edited High-Res Photos', '1 Premium Canvas Print']
    },
    {
      id: 'baby',
      title: 'Baby Photography',
      icon: <Baby size={24} />,
      desc: 'Cute, safe, creative baby portraits and milestone photography. We provide comfortable baby-friendly environments and charming themes.',
      img: 'https://images.unsplash.com/photo-1519689680058-324335c77ebe?q=80&w=800&auto=format&fit=crop',
      features: ['Sanitized Indoor Setup', 'Safe Baby Props & Costumes', 'Family Group Portrait', 'Digital Gallery with 25 Edits', 'Milestone Memory Album']
    },
    {
      id: 'candid',
      title: 'Candid Photography',
      icon: <Sparkles size={24} />,
      desc: 'Natural emotional moments without forced poses. We blend in and capture raw laughter, surprise, tears of joy, and genuine reactions.',
      img: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=800&auto=format&fit=crop',
      features: ['Discreet Cinematic Shoots', 'Focus on Raw Expressions', 'Rapid Candid Capture', 'Premium Portrait Touch-ups']
    },
    {
      id: 'corporate',
      title: 'Corporate Photography',
      icon: <Briefcase size={24} />,
      desc: 'Professional corporate portraits, events, products, and business photography to enhance your brand identity and media assets.',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
      features: ['Professional Headshots', 'Office Workspace Shoots', 'Seminar & Event Coverage', 'High-res Corporate Videos']
    },
    {
      id: 'videography',
      title: 'Videography Services',
      icon: <Video size={24} />,
      desc: 'Wedding films, cinematic videos, events, reels, and promotional videos. Shot on cutting-edge cinematic camera systems with professional audio.',
      img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop',
      features: ['4K Ultra HD Output', 'Teaser Reel (1 Min)', 'Main Documentary Film (30 Min)', 'Professional Color Grading', 'Drone Footages included']
    }
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: '10 Best Wedding Photography Ideas for 2026',
      category: 'Wedding',
      date: 'Aug 10, 2026',
      desc: 'Explore the latest creative trends, color matching tips, and stunning traditional rituals to capture on your big day.',
      img: 'https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'How to Prepare for a Pre-Wedding Shoot',
      category: 'Guide',
      date: 'Jul 28, 2026',
      desc: 'From coordination of outfits to picking locations and getting comfortable in front of the lens. Read our essential checklist.',
      img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Best Poses for Couple Photography',
      category: 'Posing',
      date: 'Jul 15, 2026',
      desc: 'Simple, interactive, and comfortable poses that look natural, emotional, and glamorous instead of overly staged.',
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Pooja & Rohan Sharma',
      role: 'Wedding Clients',
      text: 'Rangoli Photo Studio captured our wedding beautifully. Every photograph feels natural and emotional. The colors, lighting, and cinematic feel are exactly what we dreamed of. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=120&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'Aditya Sen',
      role: 'Corporate Headshots',
      text: 'Extremely professional team, high-grade equipment, and amazing lighting setup. The corporate portraits completely exceeded my expectations. Prompt delivery too!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Neha & Vicky K.',
      role: 'Pre-Wedding Shoot',
      text: 'The pre-wedding shoot was incredibly fun! The photographers made us feel so comfortable, and the final cinematic teaser video is stunning. All our friends and family are in love with it.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=120&auto=format&fit=crop'
    }
  ];

  return (
    <div className="app-wrapper">
      
      {/* 2. Header / Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo-section" onClick={() => handleNavClick('Home')}>
            <img src={logoImg} alt="Rangoli Photo Studio Logo" className="brand-logo" />
          </div>

          <ul className="nav-links">
            {['Home', 'About Us', 'Services', 'Portfolio', 'Packages', 'Blog', 'Contact'].map((tab) => (
              <li key={tab}>
                <a 
                  href={`#${tab.toLowerCase().replace(' ', '-')}`} 
                  className={activeTab === tab ? 'active-link' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(tab);
                  }}
                >
                  {tab}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="btn-outline" onClick={() => handleNavClick('Contact')}>
              Book Now
            </button>
            <button className="mobile-toggle" onClick={() => setMobileMenuOpen(true)} aria-label="Open Navigation Menu">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'drawer-open' : ''}`}>
        <div className="drawer-header">
          <img src={logoImg} alt="Rangoli Logo" className="brand-logo" />
          <button className="drawer-close" onClick={() => setMobileMenuOpen(false)} aria-label="Close Navigation Menu">
            <X size={28} />
          </button>
        </div>
        <ul className="drawer-links">
          {['Home', 'About Us', 'Services', 'Portfolio', 'Packages', 'Blog', 'Contact'].map((tab) => (
            <li key={tab}>
              <a 
                href={`#${tab.toLowerCase().replace(' ', '-')}`} 
                className={activeTab === tab ? 'active-link' : ''}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(tab);
                }}
              >
                {tab}
              </a>
            </li>
          ))}
        </ul>
        <div className="drawer-footer">
          <button className="btn-gradient w-full" onClick={() => handleNavClick('Contact')}>
            Book Now
          </button>
        </div>
      </div>

      {/* RENDER PAGES BASED ON ACTIVE TAB */}

      {/* HOME PAGE */}
      {activeTab === 'Home' && (
        <>
          {/* 3. Hero Section */}
          <header className="hero-section">
            <div className="container hero-container">
              <div className="hero-content">
                <span className="section-label">CAPTURING MOMENTS</span>
                <h1 className="hero-heading">
                  We Capture <br />
                  <span className="text-cyan">Your</span> Best <span className="text-pink">Moments</span>
                </h1>
                <p className="hero-desc">
                  Rangoli Photo Studio is all about capturing real emotions, beautiful moments, and memories that last forever.
                </p>
                <div className="hero-actions">
                  <button className="btn-gradient" onClick={() => handleNavClick('Contact')}>
                    Book a Session
                  </button>
                  <button className="btn-outline" onClick={() => handleNavClick('Portfolio')}>
                    View Portfolio
                  </button>
                </div>
                <div className="hero-socials">
                  <span className="social-label">Follow Us On</span>
                  <div className="social-icons">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    </a>
                    <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Phone size={20} /></a>
                  </div>
                </div>
              </div>
              <div className="hero-graphic">
                <div className="glow-effect cyan-glow"></div>
                <div className="glow-effect pink-glow"></div>
                <img 
                  src={previewImg} 
                  alt="Professional Cinematic Camera Artwork" 
                  className="hero-camera-img" 
                />
              </div>
            </div>
          </header>

          {/* 4. Services Section */}
          <section className="services-section">
            <div className="container">
              <div className="services-header">
                <div>
                  <span className="section-label">WHAT WE DO</span>
                  <h2 className="section-title">Our Services</h2>
                </div>
                <button className="btn-outline" onClick={() => handleNavClick('Services')}>
                  View All Services &rarr;
                </button>
              </div>

              <div className="services-grid">
                {serviceDetails.map((service) => (
                  <div 
                    key={service.id} 
                    className="service-card"
                    onClick={() => {
                      setSelectedService(service);
                      setActiveTab('Services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <div className="card-border-glow"></div>
                    <div className="service-icon-container">
                      {service.icon}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.desc.substring(0, 100)}...</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Featured Portfolio Section */}
          <section className="featured-portfolio-section">
            <div className="container featured-container">
              <div className="featured-info">
                <span className="section-label">OUR WORK</span>
                <h2 className="section-title">Featured Portfolio</h2>
                <p className="featured-desc">
                  Every picture has a story. Here are some moments we captured with love. Select any filter on our portfolio view to see full sets.
                </p>
                <button className="btn-gradient" onClick={() => handleNavClick('Portfolio')}>
                  View Full Portfolio &rarr;
                </button>
              </div>

              <div className="featured-gallery-grid">
                {portfolioItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className={`gallery-item item-${item.size}`}
                    onClick={() => {
                      setPortfolioFilter('All');
                      openLightbox(index);
                    }}
                  >
                    <img src={item.img} alt={item.title} />
                    <div className="gallery-overlay">
                      <span className="gallery-cat">{item.category}</span>
                      <h4 className="gallery-title">{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Statistics Section */}
          <section className="stats-section">
            <div className="container stats-grid">
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Camera size={32} /></div>
                <h3>{counters.shoots}+</h3>
                <p>Photoshoots</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Heart size={32} /></div>
                <h3>{counters.clients}+</h3>
                <p>Happy Clients</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Award size={32} /></div>
                <h3>{counters.experience}+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-card">
                <div className="stat-icon-wrapper"><Sparkles size={32} /></div>
                <h3>{counters.moments}+</h3>
                <p>Captured Moments</p>
              </div>
            </div>
          </section>

          {/* 8. About Us Section */}
          <section className="about-section">
            <div className="container about-grid">
              <div className="about-graphic">
                <img 
                  src="https://images.unsplash.com/photo-1603566629097-6a445a2003c9?q=80&w=800&auto=format&fit=crop" 
                  alt="Photography Studio Setup" 
                  className="about-img"
                />
              </div>
              <div className="about-details">
                <span className="section-label">ABOUT US</span>
                <h2 className="section-title">
                  Why Choose <span className="text-gradient">Rangoli</span> Photo Studio?
                </h2>
                <p className="about-desc">
                  We believe every moment is unique and deserves to be captured beautifully. Our team combines creativity, passion, and professional equipment to deliver the best results.
                </p>
                
                <div className="about-features-grid">
                  <div className="about-feature-item">
                    <div className="feature-icon"><Users size={20} /></div>
                    <div>
                      <h4>Professional Photographers</h4>
                      <p>Experienced & creative team.</p>
                    </div>
                  </div>
                  <div className="about-feature-item">
                    <div className="feature-icon"><Compass size={20} /></div>
                    <div>
                      <h4>Creative & Unique Ideas</h4>
                      <p>Turning moments into memories.</p>
                    </div>
                  </div>
                  <div className="about-feature-item">
                    <div className="feature-icon"><Camera size={20} /></div>
                    <div>
                      <h4>High Quality Equipment</h4>
                      <p>Latest gear for perfect shots.</p>
                    </div>
                  </div>
                  <div className="about-feature-item">
                    <div className="feature-icon"><Star size={20} /></div>
                    <div>
                      <h4>Customer Satisfaction</h4>
                      <p>Your happiness is our priority.</p>
                    </div>
                  </div>
                </div>

                <button className="btn-gradient" onClick={() => handleNavClick('About Us')}>
                  Learn More About Us &rarr;
                </button>
              </div>
            </div>
          </section>

          {/* 14. Testimonials Section */}
          <section className="testimonials-section">
            <div className="container">
              <div className="text-center">
                <span className="section-label">TESTIMONIALS</span>
                <h2 className="section-title text-center">What Our Clients Say</h2>
              </div>
              <div className="testimonials-carousel">
                {testimonials.map((t) => (
                  <div key={t.id} className="testimonial-card">
                    <div className="testimonial-stars">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} size={18} fill="#ff007f" color="#ff007f" />
                      ))}
                    </div>
                    <p className="testimonial-text">"{t.text}"</p>
                    <div className="testimonial-user">
                      <img src={t.avatar} alt={t.name} className="user-avatar" />
                      <div>
                        <h4>{t.name}</h4>
                        <span>{t.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 15. Instagram / Social Gallery */}
          <section className="insta-gallery-section">
            <div className="container">
              <div className="text-center">
                <span className="section-label">FOLLOW OUR JOURNEY</span>
                <h2 className="section-title">@RangoliPhotoStudio</h2>
              </div>
              <div className="insta-grid">
                <div className="insta-item">
                  <img src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=300&auto=format&fit=crop" alt="Instagram Showcase 1" />
                  <div className="insta-hover">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                </div>
                <div className="insta-item">
                  <img src="https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=300&auto=format&fit=crop" alt="Instagram Showcase 2" />
                  <div className="insta-hover">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                </div>
                <div className="insta-item">
                  <img src="https://images.unsplash.com/photo-1519689680058-324335c77ebe?q=80&w=300&auto=format&fit=crop" alt="Instagram Showcase 3" />
                  <div className="insta-hover">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                </div>
                <div className="insta-item">
                  <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=300&auto=format&fit=crop" alt="Instagram Showcase 4" />
                  <div className="insta-hover">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="text-center mt-8">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn-gradient">
                  Follow Us on Instagram
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ABOUT US PAGE */}
      {activeTab === 'About Us' && (
        <section className="page-section">
          <div className="container">
            <span className="section-label">WHO WE ARE</span>
            <h1 className="page-title text-gradient">About Rangoli Photo Studio</h1>
            <div className="about-page-layout">
              <div className="about-page-content">
                <p className="large-lead">
                  Rangoli Photo Studio is a premier Indian photography and videography studio dedicated to framing your life's most precious memories. Based locally and specializing in large-scale wedding photography, cinematic wedding films, portrait sessions, baby shoots, and events.
                </p>
                <p>
                  Founded with a vision to combine modern lighting technology with warm, authentic Indian cultural storytelling, we have grown into a team of expert visual storytellers. Whether it is the subtle smile in a candid pre-wedding sequence or the rich energy of sangeet night celebrations, our team captures it with absolute fidelity.
                </p>
                <h3>Our Core Design Philosophy</h3>
                <p>
                  Every click matters. We utilize professional-grade DSLR/mirrorless cameras, specialized lenses, high-index color grading rigs, and drone devices to produce rich imagery. But more than tools, it is our unique vision and connection with our clients that allows us to produce high-value luxury photographic albums.
                </p>
                <div className="philosophies-grid">
                  <div className="philosophy-item">
                    <h4>Artistic Integrity</h4>
                    <p>We treat every frame as canvas art, selecting correct hues, alignments, and depths of field.</p>
                  </div>
                  <div className="philosophy-item">
                    <h4>Client Comfort</h4>
                    <p>We guide your poses and create a relaxed environment so your real smiles naturally shine through.</p>
                  </div>
                </div>
                <button className="btn-gradient mt-8" onClick={() => handleNavClick('Contact')}>
                  Book a Session Today
                </button>
              </div>
              <div className="about-page-media">
                <img 
                  src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop" 
                  alt="Photography Session Artwork" 
                  className="page-featured-img"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SERVICES PAGE */}
      {activeTab === 'Services' && (
        <section className="page-section">
          <div className="container">
            <span className="section-label">WHAT WE OFFER</span>
            <h1 className="page-title text-gradient">Our Photography Services</h1>
            
            {selectedService ? (
              <div className="service-deep-detail-card">
                <button className="btn-outline mb-6" onClick={() => setSelectedService(null)}>
                  &larr; Back to Services List
                </button>
                <div className="deep-service-grid">
                  <div>
                    <img src={selectedService.img} alt={selectedService.title} className="deep-service-img" />
                  </div>
                  <div className="deep-service-content">
                    <h2>{selectedService.title}</h2>
                    <p className="lead-desc">{selectedService.desc}</p>
                    
                    <h4 className="mt-6 mb-3 text-cyan">What is Included in the Session:</h4>
                    <ul className="included-list">
                      {selectedService.features.map((feat, i) => (
                        <li key={i}>
                          <Check size={18} className="text-pink mr-2" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <button 
                        className="btn-gradient" 
                        onClick={() => {
                          setBookingFormData(prev => ({ ...prev, eventType: selectedService.title }));
                          handleNavClick('Contact');
                        }}
                      >
                        Book This Service
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="services-list-grid">
                {serviceDetails.map((service) => (
                  <div key={service.id} className="service-detail-block">
                    <img src={service.img} alt={service.title} />
                    <div className="service-block-content">
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                      <button className="btn-outline mt-4" onClick={() => setSelectedService(service)}>
                        View Details &amp; Options &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PORTFOLIO PAGE */}
      {activeTab === 'Portfolio' && (
        <section className="page-section portfolio-page-section">
          <div className="container">
            <span className="section-label">PORTFOLIO</span>
            <h1 className="page-title text-gradient text-center">Our Portfolio</h1>
            <p className="page-subtitle text-center">A curation of sweet love stories, festive emotions, and premium profiles.</p>

            {/* Category Filter Tabs */}
            <div className="portfolio-filter-tabs">
              {['All', 'Wedding', 'Pre Wedding', 'Baby', 'Portrait', 'Candid', 'Events', 'Corporate'].map((cat) => (
                <button 
                  key={cat} 
                  className={`filter-tab ${portfolioFilter === cat ? 'active-filter' : ''}`}
                  onClick={() => setPortfolioFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className="portfolio-masonry-grid">
              {filteredPortfolio.map((item, index) => (
                <div 
                  key={item.id} 
                  className="portfolio-masonry-item"
                  onClick={() => openLightbox(index)}
                >
                  <img src={item.img} alt={item.title} />
                  <div className="portfolio-masonry-overlay">
                    <span className="p-cat">{item.category}</span>
                    <h3 className="p-title">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PACKAGES PAGE */}
      {activeTab === 'Packages' && (
        <section className="page-section">
          <div className="container">
            <span className="section-label">PRICING PLANS</span>
            <h1 className="page-title text-gradient text-center font-heading">Photography Packages</h1>
            <p className="page-subtitle text-center">Choose the package that perfectly captures your story.</p>

            <div className="packages-grid">
              {/* BASIC PACKAGE */}
              <div className="package-card">
                <span className="package-tier">BASIC</span>
                <span className="package-subtitle-text">Starting Package</span>
                <hr className="divider" />
                <ul className="package-features">
                  <li><Check size={18} /> Photography coverage (1 Day)</li>
                  <li><Check size={18} /> 100 Selected edited photos</li>
                  <li><Check size={18} /> Interactive Online Gallery</li>
                  <li><Check size={18} /> Standard Photobook Album</li>
                </ul>
                <div className="package-price-info">
                  <span>Starting From</span>
                  <h4>₹19,999</h4>
                </div>
                <button 
                  className="btn-outline w-full"
                  onClick={() => {
                    setBookingFormData(prev => ({ ...prev, package: 'BASIC' }));
                    handleNavClick('Contact');
                  }}
                >
                  Get Quote
                </button>
              </div>

              {/* PREMIUM PACKAGE */}
              <div className="package-card featured-package">
                <div className="popular-badge">MOST POPULAR</div>
                <span className="package-tier text-gradient">PREMIUM</span>
                <span className="package-subtitle-text text-white">Most Popular Choice</span>
                <hr className="divider border-gradient" />
                <ul className="package-features">
                  <li><Check size={18} /> Photography &amp; Cinematic video</li>
                  <li><Check size={18} /> 250 Fully edited high-res photos</li>
                  <li><Check size={18} /> Premium photobook Album (12x15)</li>
                  <li><Check size={18} /> Exclusive pre-wedding shoot session</li>
                  <li><Check size={18} /> HD highlights wedding teaser video</li>
                </ul>
                <div className="package-price-info">
                  <span className="text-cyan">Starting From</span>
                  <h4 className="text-gradient">₹49,999</h4>
                </div>
                <button 
                  className="btn-gradient w-full"
                  onClick={() => {
                    setBookingFormData(prev => ({ ...prev, package: 'PREMIUM' }));
                    handleNavClick('Contact');
                  }}
                >
                  Book Package
                </button>
              </div>

              {/* LUXURY PACKAGE */}
              <div className="package-card">
                <span className="package-tier">LUXURY</span>
                <span className="package-subtitle-text">Complete Wedding Experience</span>
                <hr className="divider" />
                <ul className="package-features">
                  <li><Check size={18} /> Full wedding photo coverage (3 Days)</li>
                  <li><Check size={18} /> Full cinematic wedding movie (40 mins)</li>
                  <li><Check size={18} /> Outdoor romantic pre-wedding session</li>
                  <li><Check size={18} /> 2 Premium royal albums</li>
                  <li><Check size={18} /> Professional Drone coverage included</li>
                  <li><Check size={18} /> Instagram highlights &amp; video teasers</li>
                </ul>
                <div className="package-price-info">
                  <span>Starting From</span>
                  <h4>₹99,999</h4>
                </div>
                <button 
                  className="btn-outline w-full"
                  onClick={() => {
                    setBookingFormData(prev => ({ ...prev, package: 'LUXURY' }));
                    handleNavClick('Contact');
                  }}
                >
                  Get Custom Quote
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BLOG PAGE */}
      {activeTab === 'Blog' && (
        <section className="page-section">
          <div className="container">
            <span className="section-label">OUR JOURNAL</span>
            <h1 className="page-title text-gradient text-center">Photography Journal &amp; Blog</h1>
            <p className="page-subtitle text-center">Get tips, photography guides, and creative checklists directly from our photographers.</p>

            <div className="blog-grid">
              {blogPosts.map((post) => (
                <article key={post.id} className="blog-card">
                  <div className="blog-card-img-wrapper">
                    <img src={post.img} alt={post.title} />
                    <span className="blog-badge">{post.category}</span>
                  </div>
                  <div className="blog-card-content">
                    <span className="blog-date">{post.date}</span>
                    <h3>{post.title}</h3>
                    <p>{post.desc}</p>
                    <a href="#read" className="blog-read-more-btn" onClick={(e) => e.preventDefault()}>
                      Read More &rarr;
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT PAGE & BOOKING FORM */}
      {activeTab === 'Contact' && (
        <section className="page-section">
          <div className="container">
            <span className="section-label">GET IN TOUCH</span>
            <h1 className="page-title text-gradient text-center">Let's Capture Your Story</h1>
            <p className="page-subtitle text-center">Send us a request to check dates, get custom quotations, or plan your next photography session.</p>

            <div className="contact-grid">
              
              {/* Contact Info (Left) */}
              <div className="contact-info-block">
                <h2>Studio Contact Info</h2>
                <p className="contact-lead-desc">We would love to host you at our studio office. Reach out to us via any channel.</p>

                <div className="contact-items-stack">
                  <div className="contact-info-item">
                    <div className="info-icon"><Phone size={20} /></div>
                    <div>
                      <h4>Call / WhatsApp</h4>
                      <p>+91 99999 88888</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="info-icon"><Mail size={20} /></div>
                    <div>
                      <h4>Email Us</h4>
                      <p>info@rangoliphotostudio.com</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="info-icon"><MapPin size={20} /></div>
                    <div>
                      <h4>Studio Address</h4>
                      <p>Shop 104, Royal Crest Complex, CG Road, Ahmedabad, India</p>
                    </div>
                  </div>
                  <div className="contact-info-item">
                    <div className="info-icon"><Clock size={20} /></div>
                    <div>
                      <h4>Business Hours</h4>
                      <p>10:00 AM - 08:30 PM (Tuesday - Sunday)</p>
                    </div>
                  </div>
                </div>

                <div className="maps-mock-container">
                  <iframe 
                    title="Google Map Studio Location" 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.6979262071375!2d72.55964861496796!3d23.03486338494635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f479d27575%3A0xc3f60f64bbfecbd!2sC.G.%20Road%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="200" 
                    style={{ border: 0, borderRadius: '8px' }} 
                    allowFullScreen="" 
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              {/* Booking Form (Right) */}
              <div className="booking-form-wrapper">
                <h2>Book Your Session Today</h2>
                
                {formSubmitted ? (
                  <div className="form-success-alert">
                    <div className="success-icon-wrapper"><Check size={32} /></div>
                    <h3>Booking Request Sent!</h3>
                    <p>Thank you, {bookingFormData.name}. Our representative will contact you on {bookingFormData.mobile} within 24 hours to confirm studio availability.</p>
                    <button className="btn-gradient mt-4" onClick={() => {
                      setFormSubmitted(false);
                      setBookingFormData({
                        name: '',
                        mobile: '',
                        email: '',
                        eventType: 'Wedding Photography',
                        eventDate: '',
                        location: '',
                        package: 'PREMIUM',
                        message: ''
                      });
                    }}>
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="booking-form">
                    {formError && <div className="form-error-alert">{formError}</div>}
                    
                    <div className="form-group">
                      <label htmlFor="formName">Full Name *</label>
                      <input 
                        type="text" 
                        id="formName" 
                        placeholder="Enter your full name" 
                        value={bookingFormData.name}
                        onChange={(e) => setBookingFormData(p => ({ ...p, name: e.target.value }))}
                        required 
                      />
                    </div>

                    <div className="form-row-grid">
                      <div className="form-group">
                        <label htmlFor="formMobile">Mobile Number *</label>
                        <input 
                          type="tel" 
                          id="formMobile" 
                          placeholder="Your 10-digit number"
                          value={bookingFormData.mobile}
                          onChange={(e) => setBookingFormData(p => ({ ...p, mobile: e.target.value }))}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="formEmail">Email Address *</label>
                        <input 
                          type="email" 
                          id="formEmail" 
                          placeholder="Your email address" 
                          value={bookingFormData.email}
                          onChange={(e) => setBookingFormData(p => ({ ...p, email: e.target.value }))}
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-row-grid">
                      <div className="form-group">
                        <label htmlFor="formEventType">Event Type</label>
                        <select 
                          id="formEventType"
                          value={bookingFormData.eventType}
                          onChange={(e) => setBookingFormData(p => ({ ...p, eventType: e.target.value }))}
                        >
                          <option value="Wedding Photography">Wedding Photography</option>
                          <option value="Pre Wedding Shoot">Pre Wedding Shoot</option>
                          <option value="Baby Photography">Baby Photography</option>
                          <option value="Candid Photography">Candid Photography</option>
                          <option value="Corporate Photography">Corporate Photography</option>
                          <option value="Videography Services">Videography Services</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="formEventDate">Event Date *</label>
                        <input 
                          type="date" 
                          id="formEventDate" 
                          value={bookingFormData.eventDate}
                          onChange={(e) => setBookingFormData(p => ({ ...p, eventDate: e.target.value }))}
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-row-grid">
                      <div className="form-group">
                        <label htmlFor="formLocation">Event Location</label>
                        <input 
                          type="text" 
                          id="formLocation" 
                          placeholder="City / Venue" 
                          value={bookingFormData.location}
                          onChange={(e) => setBookingFormData(p => ({ ...p, location: e.target.value }))}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="formPackage">Select Package</label>
                        <select 
                          id="formPackage"
                          value={bookingFormData.package}
                          onChange={(e) => setBookingFormData(p => ({ ...p, package: e.target.value }))}
                        >
                          <option value="BASIC">BASIC Package</option>
                          <option value="PREMIUM">PREMIUM (Most Popular)</option>
                          <option value="LUXURY">LUXURY Package</option>
                          <option value="CUSTOM">CUSTOM Quotation</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="formMessage">Special Notes / Messages</label>
                      <textarea 
                        id="formMessage" 
                        rows="4" 
                        placeholder="Tell us about your shoot ideas, themes, timeline details..."
                        value={bookingFormData.message}
                        onChange={(e) => setBookingFormData(p => ({ ...p, message: e.target.value }))}
                      ></textarea>
                    </div>

                    <button type="submit" className="btn-gradient w-full mt-4">
                      Send Booking Request
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 16. Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src={logoImg} alt="Rangoli Photo Studio Logo" className="footer-logo" />
            <p>Rangoli Photo Studio captures weddings, pre-wedding shoots, baby photography, candid moments, portraits, events, and cinematic videos with creativity and passion.</p>
            <div className="footer-social-row">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Phone size={18} /></a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Packages', 'Contact'].map((tab) => (
                <li key={tab}>
                  <a href={`#${tab.toLowerCase()}`} onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(tab);
                  }}>{tab}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Wedding Photography</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Pre Wedding Shoots</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Baby Photography</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Candid Photography</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Corporate Photography</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('Services'); }}>Videography</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact Info</h4>
            <ul className="footer-contact-info">
              <li><Phone size={16} /> +91 99999 88888</li>
              <li><Mail size={16} /> info@rangoliphotostudio.com</li>
              <li><MapPin size={16} /> Shop 104, Royal Crest Complex, CG Road, Ahmedabad, India</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom text-center">
          <p>&copy; 2026 Rangoli Photo Studio. All Rights Reserved.</p>
        </div>
      </footer>

      {/* 17. Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919999988888?text=Hello%20Rangoli%20Photo%20Studio!%20I'd%20like%20to%20inquire%20about%20a%20photoshoot." 
        className="whatsapp-float-btn"
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <span className="whatsapp-tooltip">Chat with us!</span>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.488 1.449 5.411 1.451 5.428.002 9.845-4.417 9.849-9.848.002-2.632-1.02-5.107-2.875-6.963C17.178 1.978 14.708.956 12.013.956c-5.432 0-9.85 4.416-9.854 9.848-.002 1.902.497 3.757 1.446 5.36L2.612 20.8l4.035-1.046zm11.758-6.84c-.3-.15-1.77-.874-2.045-.974-.275-.1-.475-.15-.675.15-.2.3-.77.974-.945 1.173-.175.2-.35.225-.65.075-.3-.15-1.266-.467-2.41-1.485-.89-.793-1.49-1.773-1.665-2.07-.175-.3-.02-.46.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.52-.172-.007-.37-.01-.567-.01-.198 0-.52.074-.79.37-.27.295-1.03.793-1.03 1.932 0 1.14.83 2.239.945 2.39.115.15 1.63 2.49 3.95 3.493 2.32 1.002 2.32.668 2.74.63.42-.037 1.77-.723 2.02-1.41.25-.688.25-1.275.175-1.4-.075-.125-.275-.2-.575-.35z"/>
        </svg>
      </a>

      {/* PORTFOLIO LIGHTBOX / DIALOG */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={() => setLightboxOpen(false)}>
          <div className="lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Close Lightbox">
              <X size={32} />
            </button>
            <button className="lightbox-nav lightbox-prev" onClick={prevLightboxImage} aria-label="Previous Image">
              <ChevronLeft size={40} />
            </button>
            <div className="lightbox-img-container">
              <img 
                src={filteredPortfolio[lightboxIndex]?.img} 
                alt={filteredPortfolio[lightboxIndex]?.title} 
                className="lightbox-img"
              />
              <div className="lightbox-caption">
                <span className="lightbox-cat">{filteredPortfolio[lightboxIndex]?.category}</span>
                <h3>{filteredPortfolio[lightboxIndex]?.title}</h3>
              </div>
            </div>
            <button className="lightbox-nav lightbox-next" onClick={nextLightboxImage} aria-label="Next Image">
              <ChevronRight size={40} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
