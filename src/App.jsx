import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Globe, 
  MapPin, 
  Megaphone, 
  ShoppingCart, 
  Shield, 
  Check, 
  ChevronRight, 
  ArrowUpRight, 
  Phone, 
  Mail, 
  Menu, 
  X, 
  Award, 
  Laptop,
  CheckCircle2,
  Zap,
  Play,
  Pause,
  ChevronDown,
  ChevronUp,
  Cpu,
  Database,
  Code,
  FileCode,
  DollarSign,
  Lock
} from 'lucide-react';

export default function App() {
  // State variables for interactive UI
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('web'); // web, maps, ads, speed
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null); // Clicked node state
  const [isDashLoading, setIsDashLoading] = useState(false); // Dashboard loading state
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  
  // Interactive Onboarding Pipeline Board State (Cofounder style)
  const [approvalStatus, setApprovalStatus] = useState({
    mapsApi: 'Needs Approval',
    domainBuy: 'Needs Approval'
  });
  
  const [activePlaybook, setActivePlaybook] = useState(null); // I, II, III, IV

  // Lead Simulator State
  const [leadIntervalActive, setLeadIntervalActive] = useState(false);
  const [liveLeads, setLiveLeads] = useState([
    { id: 1, text: "📞 Sharma Dental - New Map Direction Click", time: "Just now" },
    { id: 2, text: "💬 Bella Salon - New WhatsApp Consultation", time: "10 mins ago" },
    { id: 3, text: "📧 Iron Fitness Gym - Membership Quote Form", time: "1 hour ago" }
  ]);

  // Console Execution Logs State
  const [consoleLogs, setConsoleLogs] = useState([
    '[INFO] Scaffolding local business growth engine...',
    '[INFO] System online. Fetching citation checklist...',
    '[INFO] Status: Ready. Waiting for user approval on active tasks.'
  ]);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    service: 'Website Design & Development',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Monitor scroll for progress and header background transitions
  useEffect(() => {
    const handleScroll = () => {
      // Header scrolled state
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Leads Simulator
  useEffect(() => {
    if (!leadIntervalActive) return;
    const businesses = ["Sharma Dental Care", "Bella Hair Salon", "Iron Fitness Gym", "The Spice Cafe", "Royal Guest House", "Capital Real Estate"];
    const actions = ["Google Map Direction Click", "WhatsApp Lead Inquiry", "Consultation Quote Request", "Callback Requested"];
    
    const interval = setInterval(() => {
      const randBiz = businesses[Math.floor(Math.random() * businesses.length)];
      const randAct = actions[Math.floor(Math.random() * actions.length)];
      const isCall = Math.random() > 0.5;
      const text = `${isCall ? '📞' : '💬'} ${randBiz} - New ${randAct}`;
      
      setLiveLeads(prev => [
        { id: Date.now(), text, time: "Just now" },
        ...prev.slice(0, 4) // Keep last 5
      ]);
      
      // Also post log to terminal console
      setConsoleLogs(prev => [
        ...prev.slice(-7),
        `[LEAD] Generated lead for ${randBiz} (${randAct.split(' ')[0]})`
      ]);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [leadIntervalActive]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setIsSubmitted(true);
      setConsoleLogs(prev => [
        ...prev.slice(-7),
        `[FORM] Lead Consultation Form submitted by ${formData.name}.`
      ]);
      // Reset form after delay
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          businessName: '',
          service: 'Website Design & Development',
          message: ''
        });
      }, 5000);
    }
  };

  // Scroll reveal Intersection Observer hook
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-element');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
        }
      });
    }, {
      threshold: 0.1
    });
    revealElements.forEach(el => observer.observe(el));
    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  // Background random console log generator
  useEffect(() => {
    const randomLogs = [
      `[SYS] Citations database synced with Google Search Core index.`,
      `[SYS] Sub-second mobile viewport rendering verified: 0.3s.`,
      `[SYS] JSON-LD schema tags injected in page footers successfully.`,
      `[SYS] WhatsApp callback triggers audited: 100% active.`,
      `[SYS] Local business listing directories verification in progress...`,
      `[SYS] Core Web Vitals audit: LCP = 0.4s, FID = 12ms.`,
      `[SYS] Google Business Profile categories optimized for Sector 17 Chandigarh.`,
      `[SYS] Negative keywords mapping updated for Google Ads PPC campaign.`
    ];
    const logInterval = setInterval(() => {
      const randomLog = randomLogs[Math.floor(Math.random() * randomLogs.length)];
      setConsoleLogs(prev => [...prev.slice(-8), randomLog]);
    }, 7000);
    return () => clearInterval(logInterval);
  }, []);

  // Tab click handler with simulated loading state
  const handleTabClick = (tab) => {
    if (tab === activeTab) return;
    setIsDashLoading(true);
    const tabLogs = {
      web: `[SYS] Connecting to Google Search Console API... Fetching monthly impressions...`,
      maps: `[SYS] Connecting to Google Business Profile API... Pulling citation matches...`,
      ads: `[SYS] Connecting to Google Ads API... Streaming live lead counts...`,
      speed: `[SYS] Invoking Mobile Lighthouse Audit... Compiling page speed metrics...`
    };
    setConsoleLogs(prev => [
      ...prev.slice(-6),
      `[USER_ACTION] Selected tab: "${tab.toUpperCase()}"`,
      tabLogs[tab] || `[SYS] Fetching dashboard tab data...`
    ]);
    setTimeout(() => {
      setActiveTab(tab);
      setIsDashLoading(false);
    }, 600);
  };

  // Graph Node click handler
  const handleNodeClick = (nodeKey, nodeName) => {
    setSelectedNode(selectedNode === nodeKey ? null : nodeKey);
    const nodeLogs = {
      web: `[SCAN] Checking HTML semantics, viewport meta tags, and image dimensions for Web Dev...`,
      gbp: `[SCAN] Checking Google Maps geolocation tags, business categories, and photos for Maps...`,
      seo: `[SCAN] Auditing local index citations, keyword density, and schema markup for SEO...`,
      ads: `[SCAN] Checking PPC keywords, quality scores, landing page conversion triggers for Ads...`,
      ecom: `[SCAN] Auditing merchant payment secure checkout, Razorpay webhooks, cart logs for Shop...`,
      maint: `[SCAN] Initiating backup scripts, plugin audit, and database hotfix check for Support...`
    };
    setConsoleLogs(prev => [
      ...prev.slice(-5),
      `[USER_ACTION] Clicked graph node: "${nodeName}"`,
      nodeLogs[nodeKey] || `[SCAN] Commencing audit check...`,
      `[SCAN] Connection state: STABLE. Response time: 24ms.`
    ]);
  };

  // Nav scroll helper
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      setIsMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Onboarding Board Approvals
  const approveAction = (taskKey, taskName) => {
    setApprovalStatus(prev => ({ ...prev, [taskKey]: 'Completed' }));
    setConsoleLogs(prev => [
      ...prev.slice(-6),
      `[USER_APPROVAL] Task "${taskName}" approved successfully.`,
      `[SYSTEM] Triggering next milestones...`
    ]);
  };

  // Playbooks descriptions
  const playbookDetails = {
    I: {
      title: "Playbook I: Flat-Rate Local Business Funnels",
      chapters: [
        "Phase A: Designing for immediate customer action (WhatsApp click-throughs, sticky map widgets).",
        "Phase B: Eliminating render-blocking code (sub-second mobile rendering flow).",
        "Phase C: Ingesting semantic microdata schemas (JSON-LD) directly in page footers."
      ]
    },
    II: {
      title: "Playbook II: Rapid Deployment Strategy",
      chapters: [
        "Phase A: Agile layout reviews (figma wireframes converted to live React templates within 4 days).",
        "Phase B: Setting domain SSL certifications and auto-routing configurations.",
        "Phase C: Claiming, verifying, and indexing pages on search engines directly on launch day."
      ]
    },
    III: {
      title: "Playbook III: Mobile-First Optimization Matrix",
      chapters: [
        "Phase A: Compress image assets to next-gen formats (WebP format with sub-10KB weights).",
        "Phase B: Stripping heavy JavaScript frameworks to optimize critical paint speeds.",
        "Phase C: Cross-viewport responsive testing parameters on all mobile browsers."
      ]
    },
    IV: {
      title: "Playbook IV: Organic Google Dominance",
      chapters: [
        "Phase A: Setting Google Business Profiles with accurate geolocations & category mapping.",
        "Phase B: Submitting monthly citation audits and listing directory syncing.",
        "Phase C: Creating custom landing pages for ad campaigns to boost Google Quality Scores."
      ]
    }
  };

  // Services data
  const services = [
    {
      id: 'web-dev',
      title: 'Website Design & Development',
      price: '₹9,999',
      desc: 'We design and develop modern, responsive, and user-friendly websites tailored to your business goals. Every website is optimized for speed, mobile devices, and search engines.',
      icon: Laptop,
      features: [
        'Custom Business Website',
        'Mobile Responsive Design',
        'Contact Forms & Lead Capture',
        'WhatsApp & Social Integration',
        'Google Maps Integration',
        'Fast Loading Performance',
        'SSL Security Setup',
        'SEO-Friendly Code Structure'
      ]
    },
    {
      id: 'gbp-opt',
      title: 'Google Business Profile Setup',
      price: '₹2,999',
      desc: 'Improve your local search engine visibility on Google Search and Google Maps with a fully claimed, verified, and optimized Google Business Profile.',
      icon: MapPin,
      features: [
        'Complete Profile Setup & Verification Help',
        'Business Info & Hour Optimization',
        'Relevance Category Selection',
        'Service & Product Listing Setup',
        'Photo Upload & GEO Tag Optimization',
        'Initial Review Booster Setup',
        'Local Citation Audit'
      ]
    },
    {
      id: 'local-seo',
      title: 'Local SEO Services',
      price: '₹4,999/mo',
      desc: 'Rank higher for search terms in your area and attract nearby customers who are actively looking for your business or services.',
      icon: TrendingUp,
      features: [
        'Local Keyword Research',
        'Google Maps 3-Pack Strategy',
        'On-Page Local Content SEO',
        'Meta Title & Description Tuning',
        'Local Directory Citations',
        'Technical Site Audit',
        'Monthly Traffic & Rank Report'
      ]
    },
    {
      id: 'google-ads',
      title: 'Google Ads Management',
      price: '₹5,999/mo',
      desc: 'Generate immediate phone calls, store visits, and online inquiries through professionally managed local PPC Google Ads campaigns.',
      icon: Megaphone,
      features: [
        'Campaign Budget Setup & Planning',
        'High-Intent Keyword Targeting',
        'Conversion-Focused Ad Copy',
        'Conversion Tracking Setup',
        'Bid & Bid-Adjustment Optimization',
        'Landing Page Recommendation',
        'Monthly ROI Reporting'
      ]
    },
    {
      id: 'ecom-dev',
      title: 'E-Commerce Development',
      price: '₹19,999',
      desc: 'Launch your online store, upload products, set up secure payments, and start selling directly to your customers with order tracking.',
      icon: ShoppingCart,
      features: [
        'Product Inventory Management',
        'Seamless Shopping Cart System',
        'Secure Payment Gateway Setup',
        'Order & Customer Dashboard',
        'Mobile Optimization',
        'SEO Friendly Product Pages',
        'Discount Code Setup'
      ]
    },
    {
      id: 'maint-sup',
      title: 'Website Maintenance & Support',
      price: '₹999/mo',
      desc: 'Keep your website secure, software updated, and performing at its best, so you can focus entirely on running your business.',
      icon: Shield,
      features: [
        'Theme & Plugin Updates',
        '24/7 Security Monitoring',
        'Regular Backup Management',
        'Bug Fixes & CSS Layout Edits',
        'Ongoing Speed Optimization',
        'Email & WhatsApp Technical Support'
      ]
    }
  ];

  // Integrations/APIs list
  const integrations = [
    { name: 'Google Maps API', desc: 'Auto-embed driving routes & client coordinates', icon: MapPin },
    { name: 'WhatsApp Webhook', desc: 'Direct-to-chat client routing widget', icon: Phone },
    { name: 'Stripe Gateway', desc: 'Secure local billing & invoicing systems', icon: DollarSign },
    { name: 'Google Search API', desc: 'Auto-submit pages for indexing in 24h', icon: Globe },
    { name: 'Schema JSON-LD', desc: 'Semantic tags injected in site footprints', icon: Code },
    { name: 'PostCSS Compiler', desc: 'Clean sub-10KB stylesheets compiled', icon: FileCode }
  ];

  // Industries served
  const industries = [
    'Restaurants', 'Cafes', 'Grocery Stores', 'Salons', 'Gyms', 
    'Medical Clinics', 'Real Estate Agencies', 'Educational Institutes', 
    'Local Shops', 'Service-Based Businesses', 'Hotels & Guest Houses'
  ];

  // Chapters data
  const chapters = [
    {
      num: 'I',
      key: 'I',
      title: 'Affordable Pricing',
      desc: 'Top-tier digital assets custom-crafted for small and medium local business budgets. No hidden fees or massive upfront investments.'
    },
    {
      num: 'II',
      key: 'II',
      title: 'Fast Project Delivery',
      desc: 'Agile development flow ensures your professional business website and search assets are live and pulling leads within weeks.'
    },
    {
      num: 'III',
      key: 'III',
      title: 'Mobile-First Dev',
      desc: 'Over 65% of local searches originate on phones. Our websites scale flawlessly to match every viewport, loading instantly.'
    },
    {
      num: 'IV',
      key: 'IV',
      title: 'Local SEO Built-In',
      desc: 'We do not build hollow pages. Schema tags, map integrations, and semantic structures are baked straight into our codebases.'
    }
  ];

  // Pricing Package data
  const pricingPackages = [
    {
      name: 'Starter Package',
      price: '₹9,999',
      billed: 'one-time',
      tag: 'Best for new businesses',
      features: [
        '5 Page Modern Website',
        'Mobile Responsive Design',
        'Lead Capture Contact Form',
        'WhatsApp Chat Integration',
        'Basic SEO & Meta Setup',
        'Google Maps Location Integration',
        '1 Month Tech Support'
      ],
      recommended: false
    },
    {
      name: 'Growth Package',
      price: '₹19,999',
      billed: 'one-time',
      tag: 'Recommended for local dominance',
      features: [
        'Up to 10 Pages Premium Website',
        'Mobile Responsive Design',
        'Google Business Profile Setup & Optimization',
        'Advanced Local SEO Setup',
        'Google Analytics & Search Console Setup',
        'Speed Optimization (Sub-1s loads)',
        '3 Months Priority Tech Support & Updates'
      ],
      recommended: true
    },
    {
      name: 'Premium Package',
      price: '₹39,999',
      billed: 'one-time',
      tag: 'The complete digital growth engine',
      features: [
        'Custom Design & Unlimited Pages',
        'Everything in Growth Package',
        'Complete Local SEO Campaign (3 Months)',
        'Google Ads Setup & Campaign Management',
        'Ad Copy & High-Converting Landing Page',
        'Conversion Tracking Setup',
        '6 Months Priority Support & Monthly Edits'
      ],
      recommended: false
    }
  ];

  // Dynamic preview info for nodes in Section 1
  const getNodeDetails = () => {
    const activeKey = hoveredNode || selectedNode;
    switch (activeKey) {
      case 'web':
        return {
          title: 'Website Design & Development',
          deliverable: 'Custom React JSX code, semantic tags, mobile responsive UI, and WhatsApp/Maps integrations.',
          metric: 'Sub-1 second page loads, 95+ Core Web Vitals score.',
          impact: '+140% Lead Conversion Lift'
        };
      case 'gbp':
        return {
          title: 'Google Business Profile Setup',
          deliverable: 'Profile claim, category selection, hour audits, photo geotags, review booster setups, and citation audits.',
          metric: 'Immediate rank triggers on Google Search and Maps in your local area.',
          impact: '+80% Phone Calls & Direct Views'
        };
      case 'seo':
        return {
          title: 'Local SEO Services',
          deliverable: 'Keyword density maps, structured schema markup, local sitemaps, directory listings, and rank reports.',
          metric: 'Google Maps 3-Pack placement optimization and local organic search prominence.',
          impact: '+200% Organic Page Impressions'
        };
      case 'ads':
        return {
          title: 'Google Ads (PPC) Management',
          deliverable: 'Campaign structure, search query bids, negative keyword mapping, converting landing page copies, and ROI audit.',
          metric: 'Immediate click/call traffic targeting ready-to-buy local clients.',
          impact: '4.5x Average PPC Return-on-Ad-Spend'
        };
      case 'ecom':
        return {
          title: 'E-Commerce Store Development',
          deliverable: 'Secure shopping cart, Stripe/Razorpay merchant setup, inventory dashboard, client profiles, and discount systems.',
          metric: 'Robust payment flow and product catalog SEO structured pages.',
          impact: 'Direct Digital Revenue Stream'
        };
      case 'maint':
        return {
          title: 'Website Maintenance & Support',
          deliverable: 'Weekly backup scripts, core framework upgrades, vulnerability scans, formatting layout tweaks, and chat support.',
          metric: '99.9% uptime validation, malware scanning, and CSS hotfixes.',
          impact: 'Uptime & Security Guarantee'
        };
      default:
        return null;
    }
  };

  const nodeDetails = getNodeDetails();

  return (
    <div className="select-none bg-surface">
      
      {/* Scroll Progress Bar */}
      <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>

      {/* Global shadow definition filter */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          <filter id="headline-inner-shadow-dark">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.2"></feGaussianBlur>
            <feOffset dx="0" dy="2"></feOffset>
            <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowDiff"></feComposite>
            <feColorMatrix in="shadowDiff" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0" result="shadow"></feColorMatrix>
            <feComposite in="shadow" in2="SourceGraphic" operator="over"></feComposite>
          </filter>
        </defs>
      </svg>

      {/* PROMO TICKER BANNER */}
      <div className="promo-ticker">
        <div className="ticker-content">
          <span>⚡ SPECIAL LAUNCH OFFER: GET <strong>90% OFF NOW</strong> ON ALL DIGITAL GROWTH PACKAGES ⚡</span>
          <span>⚡ LIMITED SLOTS AVAILABLE FOR NOIDA LOCAL BUSINESS DOMINANCE — <strong>90% OFF NOW</strong> ⚡</span>
          <span>⚡ USE PROMO CODE: <strong>GROW90</strong> AT CONSULTATION BRIEF ⚡</span>
          <span>⚡ SPECIAL LAUNCH OFFER: GET <strong>90% OFF NOW</strong> ON ALL DIGITAL GROWTH PACKAGES ⚡</span>
          <span>⚡ LIMITED SLOTS AVAILABLE FOR NOIDA LOCAL BUSINESS DOMINANCE — <strong>90% OFF NOW</strong> ⚡</span>
          <span>⚡ USE PROMO CODE: <strong>GROW90</strong> AT CONSULTATION BRIEF ⚡</span>
        </div>
      </div>

      {/* HEADER / NAVIGATION */}
      <header className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}>
        <div className="nav-container">
          
          {/* Logo */}
          <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="nav-logo-box">
              <span className="nav-logo-text-box">UR</span>
            </div>
            <span className="nav-logo-text">
              UrbanRank<span className="footer-logo-dot">.</span>
            </span>
          </div>

          {/* Navigation Menu (Pill) */}
          <div className="nav-menu-wrapper">
            <nav className="nav-menu">
              <div className="nav-pill-container">
                <span className="nav-pill-item">
                  <span className="nav-pill-label">Grow:</span>
                </span>
                
                <span className="nav-divider"></span>
                <span className="nav-pill-item">
                  <button onClick={() => scrollToSection('services')} className="nav-pill-btn">
                    Services
                  </button>
                </span>

                <span className="nav-divider"></span>
                <span className="nav-pill-item">
                  <button onClick={() => scrollToSection('why-choose-us')} className="nav-pill-btn">
                    Why Us
                  </button>
                </span>

                <span className="nav-divider"></span>
                <span className="nav-pill-item">
                  <button onClick={() => scrollToSection('process')} className="nav-pill-btn">
                    Process
                  </button>
                </span>

                <span className="nav-divider"></span>
                <span className="nav-pill-item">
                  <button onClick={() => scrollToSection('pricing')} className="nav-pill-btn">
                    Pricing
                  </button>
                </span>
              </div>

              {/* Consultation Link */}
              <button onClick={() => scrollToSection('contact')} className="nav-cta-btn">
                Free Consultation
              </button>
            </nav>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="mobile-toggle-wrapper">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="mobile-toggle-btn">
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <button onClick={() => scrollToSection('services')} className="mobile-menu-link">Services</button>
          <button onClick={() => scrollToSection('why-choose-us')} className="mobile-menu-link">Why Choose Us</button>
          <button onClick={() => scrollToSection('process')} className="mobile-menu-link">Our Process</button>
          <button onClick={() => scrollToSection('pricing')} className="mobile-menu-link">Pricing Plans</button>
          <button onClick={() => scrollToSection('contact')} className="hero-btn-primary" style={{ width: '220px', textAlign: 'center' }}>Get Free Consultation</button>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="site-hero" className="hero-section">
        
        {/* Glowing Background Blobs */}
        <div className="hero-glow-blob hero-glow-blob-1"></div>
        <div className="hero-glow-blob hero-glow-blob-2"></div>
        
        <div className="hero-container">
          <div className="hero-content">
            
            {/* Monospace tag */}
            <div className="hero-stagger" style={{ '--stagger': 0 }}>
              <span className="mono-tag-dark" style={{ marginBottom: '20px' }}>Agency Overview</span>
            </div>
 
            {/* Headline */}
            <div className="hero-stagger" style={{ '--stagger': 1 }}>
              <h1 className="hero-title">
                Grow Your Business with a Website That Works for You
              </h1>
            </div>
 
            {/* Sub-headline */}
            <div className="hero-stagger" style={{ '--stagger': 2 }}>
              <p className="hero-description">
                We help local businesses increase their visibility on Google, attract more customers, and build a professional online presence through modern websites, local SEO, Google Business Profile optimization, and digital marketing solutions.
              </p>
            </div>
 
            {/* Actions */}
            <div className="hero-stagger" style={{ '--stagger': 3 }}>
              <div className="hero-actions">
                <button onClick={() => scrollToSection('contact')} className="hero-btn-primary">
                  Get Free Consultation
                </button>
                
                <button onClick={() => scrollToSection('services')} className="hero-btn-secondary">
                  <span className="hero-btn-secondary-blur"></span>
                  <span className="hero-btn-secondary-tint"></span>
                  <span className="hero-btn-secondary-hover"></span>
                  <span className="hero-btn-secondary-content">
                    <span>View Our Services</span>
                    <ChevronRight size={16} />
                  </span>
                </button>
              </div>
            </div>
 
          </div>

          {/* Right column: Premium CSS Laptop Mockup & Mobile Phone Mockup */}
          <div className="hero-laptop-column">
            
            {/* Laptop Mockup (Visible on Desktop/Tablet) */}
            <div className="hero-laptop-wrapper">
              
              {/* Floating Status Badges centered around the Laptop */}
              <div className="floating-hero-badge laptop-badge-1">
                <MapPin size={14} className="text-emerald-400" />
                <span>Google Maps Rank #1</span>
              </div>
              
              <div className="floating-hero-badge laptop-badge-2">
                <Shield size={14} className="text-emerald-400" />
                <span>Mobile Uptime 99.9%</span>
              </div>
              
              <div className="floating-hero-badge laptop-badge-3">
                <Zap size={14} className="text-emerald-400" />
                <span>Speed Index 0.4s</span>
              </div>

              {/* Laptop Screen Display */}
              <div className="laptop-screen-bezel">
                <div className="laptop-display">
                  
                  {/* Laptop Mini Dashboard Content */}
                  <div className="mini-dash-header">
                    <span className="mini-dash-title font-mono">urbanrank-dashboard v1.0</span>
                    <span className="mini-dash-badge">ACTIVE</span>
                  </div>

                  <div className="mini-dash-grid">
                    <div className="mini-card">
                      <span className="mini-card-title">GOOGLE MAPS RANK</span>
                      <span className="mini-card-value text-emerald-400">#1 Spot</span>
                      <span className="mini-card-sub">Sector 17, Chandigarh</span>
                    </div>
                    <div className="mini-card">
                      <span className="mini-card-title">LOCAL TRAFFIC</span>
                      <span className="mini-card-value text-cyan-400">+248%</span>
                      <span className="mini-card-sub">climbing organic traffic</span>
                    </div>
                  </div>

                  <div className="mini-dash-list">
                    <span className="mini-card-title">CAMPAIGN OPERATIONS LOG</span>
                    <div className="mini-log-line">
                      <span className="mini-log-dot"></span>
                      <span>Sector 17 Maps Citation: SYNCED</span>
                    </div>
                    <div className="mini-log-line">
                      <span className="mini-log-dot"></span>
                      <span>JSON-LD SEO Structured Schema: ACTIVE</span>
                    </div>
                    <div className="mini-log-line">
                      <span className="mini-log-dot"></span>
                      <span>Core Web Vitals FCP (0.3s): PASSED</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Laptop Keyboard Base */}
              <div className="laptop-keyboard-base"></div>

            </div>

            {/* Phone Mockup (Visible only on Mobile Viewports < 768px) */}
            <div className="hero-phone-wrapper">
              <div className="phone-body">
                
                {/* Dynamic Island / Notch */}
                <div className="phone-island"></div>
                
                {/* Side Buttons */}
                <div className="phone-button-left volume-up"></div>
                <div className="phone-button-left volume-down"></div>
                <div className="phone-button-right power"></div>

                {/* Display Screen */}
                <div className="phone-screen">
                  
                  {/* Status Bar */}
                  <div className="phone-status-bar">
                    <span className="status-time font-mono">09:41</span>
                    <div className="status-icons">
                      <span className="status-icon font-mono">5G</span>
                      <span className="status-icon">🔋</span>
                    </div>
                  </div>

                  {/* Mobile Search App Mockup */}
                  <div className="phone-search-app">
                    <div className="phone-search-header">
                      <div className="phone-search-bar">
                        <span className="search-icon">🔍</span>
                        <span className="search-text font-mono">dentist near chandigarh</span>
                      </div>
                    </div>

                    <div className="phone-search-results">
                      <span className="results-label">Google Search Result #1 Spot</span>
                      
                      {/* Rank #1 Client Card */}
                      <div className="phone-result-card active-client-card">
                        <div className="card-row">
                          <span className="client-name">1. Dr. Sharma Dental Clinic</span>
                          <span className="client-badge">CLIENT</span>
                        </div>
                        <div className="card-row">
                          <span className="client-rating">★★★★★ 4.9</span>
                          <span className="client-reviews">(124 reviews)</span>
                        </div>
                        <span className="client-location">Sector 17, Chandigarh</span>
                        
                        <div className="client-actions-row">
                          <div className="action-pill call-pill">
                            <span>📞 Call Now</span>
                          </div>
                          <div className="action-pill route-pill">
                            <span>📍 Directions</span>
                          </div>
                        </div>
                      </div>

                      {/* Rank #2 Competitor Card */}
                      <div className="phone-result-card competitor-card">
                        <span className="client-name-faint">2. Family Dental Care</span>
                        <span className="client-rating-faint">★★★★☆ 4.2 (89 reviews)</span>
                      </div>

                      {/* Rank #3 Competitor Card */}
                      <div className="phone-result-card competitor-card">
                        <span className="client-name-faint">3. City Dental Clinics</span>
                        <span className="client-rating-faint">★★★★☆ 4.0 (54 reviews)</span>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 1: GROWTH ENGINE HUB */}
      <section className="hub-section reveal-element">
        <div className="hub-container">
          
          <div className="hub-header">
            <span className="section-tag">Growth Engine</span>
            <h2 className="section-title">
              <span style={{ filter: 'url(#headline-inner-shadow-dark)' }}>UrbanRank Digital Growth Hub</span>
              <br />
              <span className="text-ink-faint" style={{ fontSize: '24px', fontWeight: 'normal' }}>orchestrated to put your business in front of customers</span>
            </h2>
          </div>

          {/* SVG Connector Frame scroll container for responsiveness */}
          <div className="hub-scroll-container">
            <div className="hub-frame">
              
              {/* Small Superoptimizer header */}
              <div className="hub-frame-metadata-header" style={{ position: 'absolute', top: '12px', left: '16px', display: 'flex', gap: '8px', zIndex: '10' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(32,32,32,0.4)', fontWeight: 'bold' }}>
                  <Cpu size={10} />
                  <span>urbanrank-digital/local-optimizer-engine</span>
                </span>
              </div>

              <div className="hub-frame-metadata-header" style={{ position: 'absolute', top: '12px', right: '16px', display: 'flex', gap: '8px', zIndex: '10' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(32,32,32,0.4)', fontWeight: 'bold' }}>
                  <span>STATUS: STABLE</span>
                  <span className="badge-dot" style={{ width: '6px', height: '6px' }}></span>
                </span>
              </div>

              <svg viewBox="0 0 800 450" className="hub-svg">
                {/* Connector lines to center */}
                <line x1="180" y1="120" x2="400" y2="225" stroke={(hoveredNode === 'web' || selectedNode === 'web') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'web' || selectedNode === 'web') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                <line x1="620" y1="120" x2="400" y2="225" stroke={(hoveredNode === 'gbp' || selectedNode === 'gbp') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'gbp' || selectedNode === 'gbp') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                <line x1="120" y1="225" x2="400" y2="225" stroke={(hoveredNode === 'seo' || selectedNode === 'seo') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'seo' || selectedNode === 'seo') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                <line x1="680" y1="225" x2="400" y2="225" stroke={(hoveredNode === 'ads' || selectedNode === 'ads') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'ads' || selectedNode === 'ads') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                <line x1="180" y1="330" x2="400" y2="225" stroke={(hoveredNode === 'ecom' || selectedNode === 'ecom') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'ecom' || selectedNode === 'ecom') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                <line x1="620" y1="330" x2="400" y2="225" stroke={(hoveredNode === 'maint' || selectedNode === 'maint') ? '#00ffcc' : 'rgba(32,32,32,0.12)'} strokeWidth={(hoveredNode === 'maint' || selectedNode === 'maint') ? '2.5' : '1.5'} style={{ transition: 'all 0.3s' }} />
                
                {/* Pulsing dashes when active */}
                {(hoveredNode === 'web' || selectedNode === 'web') && <line x1="180" y1="120" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
                {(hoveredNode === 'gbp' || selectedNode === 'gbp') && <line x1="620" y1="120" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
                {(hoveredNode === 'seo' || selectedNode === 'seo') && <line x1="120" y1="225" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
                {(hoveredNode === 'ads' || selectedNode === 'ads') && <line x1="680" y1="225" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
                {(hoveredNode === 'ecom' || selectedNode === 'ecom') && <line x1="180" y1="330" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
                {(hoveredNode === 'maint' || selectedNode === 'maint') && <line x1="620" y1="330" x2="400" y2="225" stroke="#16453d" strokeWidth="2.5" className="pulse-line" />}
              </svg>

              {/* Central Node */}
              <div className="hub-center-node">
                <div className="hub-center-card">
                  <span className="hub-center-title">UrbanRank</span>
                  <span className="hub-center-sub">Growth Hub</span>
                </div>
              </div>

              {/* Top Left: Web Dev */}
              <div 
                onMouseEnter={() => setHoveredNode('web')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('web', 'Website Design & Development')}
                className="hub-node-card top-left-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'web' || selectedNode === 'web') ? 'hub-node-content-active' : ''}`}>
                  <Laptop size={18} />
                  <span className="hub-node-title">Web Design</span>
                  <span className="hub-node-price">₹9,999</span>
                </div>
              </div>

              {/* Top Right: GBP */}
              <div 
                onMouseEnter={() => setHoveredNode('gbp')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('gbp', 'Google Business Profile Setup')}
                className="hub-node-card top-right-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'gbp' || selectedNode === 'gbp') ? 'hub-node-content-active' : ''}`}>
                  <MapPin size={18} />
                  <span className="hub-node-title">Google Profile</span>
                  <span className="hub-node-price">₹2,999</span>
                </div>
              </div>

              {/* Mid Left: Local SEO */}
              <div 
                onMouseEnter={() => setHoveredNode('seo')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('seo', 'Local SEO Services')}
                className="hub-node-card mid-left-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'seo' || selectedNode === 'seo') ? 'hub-node-content-active' : ''}`}>
                  <TrendingUp size={18} />
                  <span className="hub-node-title">Local SEO</span>
                  <span className="hub-node-price">₹4,999/mo</span>
                </div>
              </div>

              {/* Mid Right: Google Ads */}
              <div 
                onMouseEnter={() => setHoveredNode('ads')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('ads', 'Google Ads Management')}
                className="hub-node-card mid-right-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'ads' || selectedNode === 'ads') ? 'hub-node-content-active' : ''}`}>
                  <Megaphone size={18} />
                  <span className="hub-node-title">Google Ads</span>
                  <span className="hub-node-price">₹5,999/mo</span>
                </div>
              </div>

              {/* Bottom Left: E-Commerce */}
              <div 
                onMouseEnter={() => setHoveredNode('ecom')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('ecom', 'E-Commerce Development')}
                className="hub-node-card bottom-left-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'ecom' || selectedNode === 'ecom') ? 'hub-node-content-active' : ''}`}>
                  <ShoppingCart size={18} />
                  <span className="hub-node-title">E-Commerce</span>
                  <span className="hub-node-price">₹19,999</span>
                </div>
              </div>

              {/* Bottom Right: Maintenance */}
              <div 
                onMouseEnter={() => setHoveredNode('maint')} 
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => handleNodeClick('maint', 'Website Maintenance & Support')}
                className="hub-node-card bottom-right-node"
              >
                <div className={`hub-node-content ${(hoveredNode === 'maint' || selectedNode === 'maint') ? 'hub-node-content-active' : ''}`}>
                  <Shield size={18} />
                  <span className="hub-node-title">Support</span>
                  <span className="hub-node-price">₹999/mo</span>
                </div>
              </div>

              {/* Hover bar */}
              <div className="hub-status-bar">
                {hoveredNode || selectedNode ? (
                  <span>Active Link: {(hoveredNode || selectedNode).toUpperCase()} Node connected to Hub</span>
                ) : (
                  <span>Hover or click service nodes to inspect active connections</span>
                )}
              </div>

            </div>
          </div>

          {/* Node Details Info Card */}
          {nodeDetails && (
            <div className="node-detail-overlay-card border rounded-xl" style={{ width: '100%', padding: '20px', backgroundColor: 'var(--bg-raised)', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left', animation: 'hero-enter 0.3s ease-out' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifycontent: 'space-between', borderBottom: '1px solid rgba(32,32,32,0.05)', paddingBottom: '10px' }}>
                <span className="section-tag" style={{ color: '#065f46', backgroundColor: '#ecfdf5', borderColor: '#d1fae5' }}>{nodeDetails.title}</span>
                <span className="font-mono text-[12px]" style={{ color: 'var(--primary-accent)', fontWeight: 'bold' }}>Impact: {nodeDetails.impact}</span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-ink-strong)', marginTop: '4px' }}>
                <strong>Deliverable Details:</strong> {nodeDetails.deliverable}
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-ink-faint)', fontStyle: 'italic' }}>
                <strong>Standard KPI Objective:</strong> {nodeDetails.metric}
              </p>
            </div>
          )}

          {/* Under grid highlights */}
          <div className="hub-features-grid">
            <div className="hub-feature-col">
              <span className="hub-feature-num">01 / Synergy</span>
              <h3 className="hub-feature-title">Unified Growth Strategy</h3>
              <p className="hub-feature-desc">
                Instead of jumping between disconnected freelancers, we build cohesive ecosystems where your website feeds your SEO, and your Google Profile coordinates with ads.
              </p>
            </div>
            <div className="hub-feature-col">
              <span className="hub-feature-num">02 / Collaboration</span>
              <h3 className="hub-feature-title">Human-in-the-Loop Controls</h3>
              <p className="hub-feature-desc">
                You stay in absolute control. Nothing goes live—neither your website drafts, your optimized maps listings, nor your Google ad copy—without your final review and approval.
              </p>
            </div>
            <div className="hub-feature-col">
              <span className="hub-feature-num">03 / Tech-Stack</span>
              <h3 className="hub-feature-title">Extensible Scale Options</h3>
              <p className="hub-feature-desc">
                Start with a basic footprint and scale as your traffic climbs. Add shopping carts, local reviews tracking, automated booking links, or CRM feeds easily.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: WHY CHOOSE US (PLAYBOOKS / RETRO BOOK COVERS) */}
      <section id="why-choose-us" className="chapters-section reveal-element">
        <div className="chapters-container">
          
          <div className="chapters-header" style={{ marginBottom: '64px' }}>
            <span className="section-tag">Playbooks & Chapters</span>
            <h2 className="section-title" style={{ marginTop: '12px', fontSize: '32px' }}>
              Why Choose UrbanRank Digital?
            </h2>
            <p className="showcase-desc">
              At UrbanRank Digital, we understand that local businesses need more than just a website. They need a complete digital presence that generates leads, builds trust, and helps them compete in today's online market. Our playbooks outline our core growth values and methodologies.
            </p>
          </div>

          {/* Retro Book Covers Chapters Grid */}
          <div className="chapters-grid">
            {chapters.map((ch, idx) => (
              <div 
                key={idx} 
                className="retro-book-card"
                onClick={() => setActivePlaybook(activePlaybook === ch.key ? null : ch.key)}
                style={{ cursor: 'pointer' }}
              >
                <div className="book-border-line"></div>
                <span className="book-chapter-num">CHAPTER {ch.num}</span>
                <span className="book-author">by UrbanRank 2026</span>
                
                <h3 className="book-title">{ch.title}</h3>
                
                <p className="book-synopsis">{ch.desc}</p>
                
                <div style={{ marginTop: 'auto', borderTop: '1px dashed rgba(32,32,32,0.1)', paddingTop: '12px', display: 'flex', itemsCenter: 'center', justifyContent: 'space-between' }}>
                  <span className="book-action-btn">
                    {activePlaybook === ch.key ? 'Close Folder' : `Inspect Playbook (${ch.num})`}
                  </span>
                  <Award size={14} className="text-emerald-800" />
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic booklet details drawers */}
          {activePlaybook && (
            <div className="playbook-drawer-card border rounded-xl" style={{ marginTop: '32px', padding: '24px', backgroundColor: 'var(--bg-raised)', textAlign: 'left', animation: 'hero-enter 0.3s ease-out' }}>
              <h3 className="chapter-title" style={{ fontSize: '18px', borderBottom: '1px solid rgba(32,32,32,0.06)', paddingBottom: '10px' }}>
                {playbookDetails[activePlaybook].title}
              </h3>
              <ul className="features-ul" style={{ marginTop: '16px', gap: '10px' }}>
                {playbookDetails[activePlaybook].chapters.map((ph, phIdx) => (
                  <li key={phIdx} className="feature-li" style={{ fontSize: '13.5px' }}>
                    <CheckCircle2 size={16} className="text-emerald-700 mt-0.5" />
                    <span>{ph}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </section>

      {/* SECTION 3: SERVICES */}
      <section id="services" className="services-section reveal-element">
        <div className="services-container">
          
          <div className="services-header">
            <span className="section-tag">Core Capabilities</span>
            <h2 className="section-title" style={{ marginTop: '12px', fontSize: '32px' }}>
              Our Professional Digital Services
            </h2>
            <p className="showcase-desc" style={{ marginTop: '8px' }}>
              Select local components from our agency catalogue. Everything is optimized for mobile responsiveness, page speed, and local map rankings.
            </p>
          </div>

          <div className="services-grid" style={{ marginBottom: '60px' }}>
            {services.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <div key={idx} className="service-card">
                  
                  <div className="service-card-header">
                    <div className="service-icon-box">
                      <IconComp size={20} />
                    </div>
                    <h3 className="service-title">{srv.title}</h3>
                  </div>

                  <p className="service-desc">{srv.desc}</p>

                  <div className="service-features-list">
                    <span className="pricing-body-label">Includes:</span>
                    <ul className="features-ul">
                      {srv.features.slice(0, 5).map((f, fIdx) => (
                        <li key={fIdx} className="feature-li">
                          <Check size={14} />
                          <span>{f}</span>
                        </li>
                      ))}
                      {srv.features.length > 5 && (
                        <li className="features-more">
                          + {srv.features.length - 5} more optimizations
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="service-card-footer">
                    <div>
                      <span className="service-price-label">Starting Price</span>
                      <span className="service-price-value">{srv.price}</span>
                    </div>
                    <button 
                      onClick={() => {
                        setFormData(prev => ({ ...prev, service: srv.title }));
                        scrollToSection('contact');
                      }}
                      className="nav-cta-btn"
                      style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span>Inquire</span>
                        <ArrowUpRight size={12} />
                      </span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

          {/* API & Tech Integrations Grid (Cofounder quality detail) */}
          <div style={{ borderTop: '1px solid rgba(32,32,32,0.06)', paddingTop: '60px', textAlign: 'center' }}>
            <span className="section-tag" style={{ marginBottom: '16px' }}>Built-In Connections</span>
            <h3 className="section-title" style={{ fontSize: '24px', marginBottom: '12px' }}>Integrated APIs & Systems</h3>
            <p className="showcase-desc" style={{ maxW: '600px', margin: '0 auto 40px auto' }}>
              We hook up premium local tools directly into your layouts to automate bookings, maps indices, WhatsApp prompts, and analytics.
            </p>
            
            <div className="integration-grid">
              {integrations.map((int, iIdx) => {
                const IntIcon = int.icon;
                return (
                  <div key={iIdx} className="integration-card">
                    <div style={{ display: 'flex', itemsCenter: 'center', gap: '10px' }}>
                      <div className="integration-icon-box">
                        <IntIcon size={16} />
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <span className="integration-name">{int.name}</span>
                        <span className="integration-desc">{int.desc}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4: SHOWCASE REPORTING DASHBOARD */}
      <section className="showcase-section reveal-element">
        <div className="showcase-container">
          <div className="showcase-grid">
            
            <div className="showcase-info">
              <span className="section-tag">Growth Reporting</span>
              <h2 className="section-title" style={{ marginTop: '16px', fontSize: '32px', textAlign: 'left' }}>
                Live Performance Tracking & Metrics
              </h2>
              <p className="showcase-desc">
                We believe in complete transparency. Our solutions are equipped with standard data tracking to monitor your traffic climb, local search visibility rankings, load speeds, and ads ROI. 
              </p>
              <p className="showcase-desc" style={{ marginTop: '8px' }}>
                Click through the tabs on the panel to inspect real-time mock dashboards representing key client data reporting layouts.
              </p>

              {/* Selector Tabs */}
              <div className="showcase-tabs">
                <button 
                  onClick={() => handleTabClick('web')} 
                  className={`showcase-tab-btn ${activeTab === 'web' ? 'showcase-tab-btn-active' : ''}`}
                >
                  <Globe size={16} />
                  <span className="font-mono" style={{ fontSize: '12px' }}>Web Traffic Metrics</span>
                </button>

                <button 
                  onClick={() => handleTabClick('maps')} 
                  className={`showcase-tab-btn ${activeTab === 'maps' ? 'showcase-tab-btn-active' : ''}`}
                >
                  <MapPin size={16} />
                  <span className="font-mono" style={{ fontSize: '12px' }}>Maps & Google Profile</span>
                </button>

                <button 
                  onClick={() => handleTabClick('ads')} 
                  className={`showcase-tab-btn ${activeTab === 'ads' ? 'showcase-tab-btn-active' : ''}`}
                >
                  <Megaphone size={16} />
                  <span className="font-mono" style={{ fontSize: '12px' }}>Google Ads & Leads</span>
                </button>

                <button 
                  onClick={() => handleTabClick('speed')} 
                  className={`showcase-tab-btn ${activeTab === 'speed' ? 'showcase-tab-btn-active' : ''}`}
                >
                  <Zap size={16} />
                  <span className="font-mono" style={{ fontSize: '12px' }}>Page Speed Audit</span>
                </button>
              </div>
            </div>

            {/* Mockup Display */}
            <div className="showcase-display">
              <div className="mock-window">
                
                <div className="mock-window-header">
                  <div className="mock-window-dots">
                    <div className="mock-dot mock-dot-red"></div>
                    <div className="mock-dot mock-dot-yellow"></div>
                    <div className="mock-dot mock-dot-green"></div>
                  </div>
                  <span className="mock-window-title">URBANRANK_ANALYTICS_V2.0</span>
                  <div style={{ width: '16px', height: '16px' }}></div>
                </div>

                <div className="mock-window-body" style={{ position: 'relative' }}>
                  
                  {isDashLoading ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '260px', gap: '16px', color: 'var(--glow-accent)', fontFamily: 'var(--font-mono)' }}>
                      <div className="scanning-radar-line"></div>
                      <Cpu size={32} style={{ animation: 'spin-slow 2s linear infinite' }} />
                      <div style={{ fontSize: '11px', textAlign: 'center', textShadow: '0 0 4px rgba(0, 255, 204, 0.4)' }}>
                        [CONNECTING TO CLOUD PORT...]
                        <br />
                        <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '9px' }}>STAGING METRIC AND SYNAPSE COMPILATION...</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      {activeTab === 'web' && (
                        <div>
                          <div className="dash-page-header">
                            <div className="dash-page-title-box">
                              <span className="dash-meta-label">MONTHLY TRAFFIC GROWTH</span>
                              <span className="dash-page-title">1,248 Unique Visitors</span>
                            </div>
                            <span className="dash-badge">+182% Organic Boost</span>
                          </div>

                          <div className="chart-container">
                            <svg className="chart-svg" viewBox="0 0 400 150">
                              <line x1="0" y1="37" x2="400" y2="37" stroke="rgba(255,255,255,0.03)" />
                              <line x1="0" y1="75" x2="400" y2="75" stroke="rgba(255,255,255,0.03)" />
                              <line x1="0" y1="112" x2="400" y2="112" stroke="rgba(255,255,255,0.03)" />
                              
                              <path 
                                d="M 10 135 Q 80 120 150 95 T 290 55 T 390 15" 
                                fill="none" 
                                stroke="#00ffcc" 
                                strokeWidth="3"
                              />
                              <circle cx="150" cy="95" r="4" fill="#00ffcc" />
                              <circle cx="290" cy="55" r="4" fill="#00ffcc" />
                              <circle cx="390" cy="15" r="5" fill="#ffffff" />
                            </svg>
                            <div className="chart-legend-top">Visits/mo</div>
                            <div className="chart-legend-bottom">Active Period (3 Months)</div>
                          </div>

                          <div className="dash-stats-grid">
                            <div className="dash-stat-box">
                              <span className="stat-box-title">BOUNCE RATE</span>
                              <span className="stat-box-value">38.2%</span>
                            </div>
                            <div className="dash-stat-box">
                              <span className="stat-box-title">AVG SESSION</span>
                              <span className="stat-box-value">2m 45s</span>
                            </div>
                            <div className="dash-stat-box">
                              <span className="stat-box-title">FORM LEADS</span>
                              <span className="stat-box-value stat-box-value-green">42 Leads</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === 'maps' && (
                        <div>
                          <div className="dash-page-header">
                            <div className="dash-page-title-box">
                              <span className="dash-meta-label">GOOGLE MAPS OPTIMIZATION</span>
                              <span className="dash-page-title">Google 3-Pack Rankings</span>
                            </div>
                          </div>

                          <div className="maps-results-list" style={{ marginTop: '16px' }}>
                            <div className="maps-query-box">
                              <span style={{ fontWeight: 'bold', color: '#fff' }}>Query:</span>
                              <span className="maps-query-value">"best dentist near me"</span>
                            </div>

                            <div className="maps-result-item maps-result-active">
                              <div className="maps-result-info">
                                <span className="maps-result-name">
                                  1. Dr. Sharma Dental Clinic <span className="maps-client-tag">(Your Client)</span>
                                </span>
                                <span className="maps-stars">★★★★★ 4.9 (124 reviews)</span>
                                <span className="maps-meta-text">Open • Closes 8 PM • Near Sector 17 Chandigarh</span>
                              </div>
                              <div className="maps-pin-box">
                                <MapPin size={14} />
                              </div>
                            </div>

                            <div className="maps-result-item">
                              <div className="maps-result-info">
                                <span className="maps-result-name" style={{ color: 'rgba(255,255,255,0.7)' }}>2. Family Dental Care</span>
                                <span className="maps-stars" style={{ color: 'rgba(245, 158, 11, 0.7)' }}>★★★★☆ 4.2 (89 reviews)</span>
                                <span className="maps-meta-text">Open • Closes 7 PM</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === 'ads' && (
                        <div>
                          <div className="ads-stats-header">
                            <div className="dash-page-title-box">
                              <span className="dash-meta-label">CAMPAIGN ROI & CALL LEADS</span>
                              <span className="dash-page-title">Google Ads Tracker</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <span className="dash-meta-label">MONTHLY SPEND</span>
                              <span className="dash-page-title" style={{ fontSize: '15px' }}>₹15,000</span>
                            </div>
                          </div>

                          <div className="ads-stats-grid">
                            <div className="ads-stat-card">
                              <span className="ads-stat-label">IMPRESSIONS</span>
                              <span className="ads-stat-value">12.4K</span>
                            </div>
                            <div className="ads-stat-card">
                              <span className="ads-stat-label">CLICKS</span>
                              <span className="ads-stat-value">1,054</span>
                            </div>
                            <div className="ads-stat-card">
                              <span className="ads-stat-label">AVG CTR</span>
                              <span className="ads-stat-value ads-stat-value-green">8.5%</span>
                            </div>
                            <div className="ads-stat-card">
                              <span className="ads-stat-label">LEADS</span>
                              <span className="ads-stat-value ads-stat-value-green">{38 + liveLeads.length} Leads</span>
                            </div>
                          </div>

                          {/* Live Leads Generator panel */}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '14px 0 8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px' }}>
                            <span className="leads-stream-title" style={{ margin: 0 }}>Local Leads stream</span>
                            <button 
                              onClick={() => setLeadIntervalActive(!leadIntervalActive)} 
                              className="nav-cta-btn" 
                              style={{ height: '24px', padding: '0 8px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: leadIntervalActive ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: leadIntervalActive ? '#f87171' : '#34d399', borderColor: 'transparent' }}
                            >
                              {leadIntervalActive ? (
                                <>
                                  <Pause size={8} />
                                  <span>Pause Live Leads</span>
                                </>
                              ) : (
                                <>
                                  <Play size={8} />
                                  <span>Start Live Leads</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="leads-stream">
                            {liveLeads.map(lead => (
                              <div key={lead.id} className="lead-item" style={{ animation: 'hero-enter 0.3s ease-out' }}>
                                <span className="lead-text">{lead.text}</span>
                                <span className="lead-time">{lead.time}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === 'speed' && (
                        <div>
                          <div className="dash-page-header">
                            <div className="dash-page-title-box">
                              <span className="dash-meta-label">WEBSITE PERFORMANCE AUDIT</span>
                              <span className="dash-page-title">Core Web Vitals</span>
                            </div>
                            <span className="dash-badge">LCP passed</span>
                          </div>

                          <div className="speed-dial-container">
                            <div className="speed-circle">
                              <span className="speed-score">99</span>
                              <span className="speed-total">/100</span>
                            </div>
                            
                            <div className="speed-metrics-list">
                              <div className="speed-metric-item">
                                <div className="metric-dot"></div>
                                <span className="metric-text">First Contentful Paint: 0.3s</span>
                              </div>
                              <div className="speed-metric-item">
                                <div className="metric-dot"></div>
                                <span className="metric-text">Time to Interactive: 0.6s</span>
                              </div>
                              <div className="speed-metric-item">
                                <div className="metric-dot"></div>
                                <span className="metric-text">Total Blocking Time: 0ms</span>
                              </div>
                              <div className="speed-metric-item">
                                <div className="metric-dot"></div>
                                <span className="metric-text">Speed Index: 0.4s</span>
                              </div>
                            </div>
                          </div>

                          <div className="speed-disclaimer">
                            ⚡ Every website is built on a clean responsive stack, stripping heavy JS frameworks to score 95+ out of the box on both mobile and desktop audits.
                          </div>
                        </div>
                      )}
                    </>
                  )}

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE ONBOARDING PIPELINE BOARD (Cofounder style) */}
      <section id="process" className="process-section reveal-element">
        <div className="process-container">
          
          <div className="process-header" style={{ marginBottom: '64px' }}>
            <span className="section-tag">Interactive Operations</span>
            <h2 className="section-title" style={{ marginTop: '12px', fontSize: '32px' }}>
              Your Project Roadmap & Tasks
            </h2>
            <p className="showcase-desc">
              Track active milestones, review files, and approve automated agent tasks directly from the project cockpit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            
            {/* Task Cockpit Table / Pipeline Board */}
            <div className="lg:col-span-3 cockpit-window border rounded-xl" style={{ backgroundColor: 'var(--bg-raised)', padding: '20px', overflowX: 'auto', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifycontent: 'space-between', borderBottom: '1px solid rgba(32,32,32,0.06)', paddingBottom: '12px', marginBottom: '16px' }}>
                <span className="font-mono text-[10px] text-ink-faint uppercase font-bold">Active Onboarding Tasks Matrix</span>
                <span className="font-mono text-[9px] text-[#065f46] font-bold">LIVE STAGE: SETUP</span>
              </div>

              {/* Grid Matrix Table */}
              <table style={{ width: '100%', minWidth: '500px', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(32,32,32,0.06)', color: 'var(--text-ink-faint)', fontSize: '11px', fontFamily: 'var(--font-mono)' }}>
                    <th style={{ padding: '8px 12px' }}>Task Description</th>
                    <th style={{ padding: '8px 12px' }}>Type</th>
                    <th style={{ padding: '8px 12px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  
                  {/* Row 1 */}
                  <tr style={{ borderBottom: '1px solid rgba(32,32,32,0.04)' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Competitor SEO volume scan</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}><span className="maps-client-tag" style={{ fontSize: '10px' }}>Completed</span></td>
                  </tr>

                  {/* Row 2 */}
                  <tr style={{ borderBottom: '1px solid rgba(32,32,32,0.04)' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Local keywords mapping</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}><span className="maps-client-tag" style={{ fontSize: '10px' }}>Completed</span></td>
                  </tr>

                  {/* Row 3 */}
                  <tr style={{ borderBottom: '1px solid rgba(32,32,32,0.04)' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>React web framework scaffold</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}><span className="maps-client-tag" style={{ fontSize: '10px' }}>Completed</span></td>
                  </tr>

                  {/* Row 4 (Approval Interactive Node) */}
                  <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)', backgroundColor: approvalStatus.mapsApi === 'Needs Approval' ? 'rgba(245, 158, 11, 0.03)' : 'transparent' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Scaffold Google Maps API coordinates</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}>
                      {approvalStatus.mapsApi === 'Needs Approval' ? (
                        <button 
                          onClick={() => approveAction('mapsApi', 'Scaffold Google Maps API coordinates')}
                          className="pricing-cta-btn" 
                          style={{ padding: '2px 8px', fontSize: '9px', width: 'auto', backgroundColor: 'var(--primary-accent)', color: '#fff', border: 0 }}
                        >
                          Approve Action
                        </button>
                      ) : (
                        <span className="maps-client-tag" style={{ fontSize: '10px' }}>Completed</span>
                      )}
                    </td>
                  </tr>

                  {/* Row 5 */}
                  <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Logo & Style Guidelines Specification</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px', backgroundColor: 'rgba(32,32,32,0.05)', color: 'var(--text-ink)', borderColor: 'transparent' }}>User Task</span></td>
                    <td style={{ padding: '12px' }}>
                      {approvalStatus.mapsApi === 'Completed' ? (
                        <span className="maps-client-tag" style={{ fontSize: '10px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#b45309' }}>In Progress</span>
                      ) : (
                        <span className="maps-meta-text">Pending</span>
                      )}
                    </td>
                  </tr>

                  {/* Row 6 (Approval Interactive Node 2) */}
                  <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Claim Google Business Maps Profile</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}>
                      {approvalStatus.mapsApi === 'Completed' ? (
                        approvalStatus.domainBuy === 'Needs Approval' ? (
                          <button 
                            onClick={() => approveAction('domainBuy', 'Claim Google Business Maps Profile')}
                            className="pricing-cta-btn" 
                            style={{ padding: '2px 8px', fontSize: '9px', width: 'auto', backgroundColor: 'var(--primary-accent)', color: '#fff', border: 0 }}
                          >
                            Approve Action
                          </button>
                        ) : (
                          <span className="maps-client-tag" style={{ fontSize: '10px' }}>Completed</span>
                        )
                      ) : (
                        <span className="maps-meta-text">Pending</span>
                      )}
                    </td>
                  </tr>

                  {/* Row 7 */}
                  <tr>
                    <td style={{ padding: '12px', fontWeight: '500' }}>Trigger Google Ads local launch</td>
                    <td style={{ padding: '12px' }}><span className="mono-tag" style={{ fontSize: '9px' }}>Agent Task</span></td>
                    <td style={{ padding: '12px' }}><span className="maps-meta-text">Pending</span></td>
                  </tr>

                </tbody>
              </table>

            </div>

            {/* Simulated Console Logs (Cofounder style console output) */}
            <div className="lg:col-span-2 flex flex-col h-full" style={{ gap: '20px' }}>
              
              <div className="process-detail-card" style={{ flexGrow: '1', padding: '20px', minHeight: '300px' }}>
                
                <div className="process-card-header">
                  <span className="process-card-title">Live Terminal System</span>
                  <div className="process-card-badge">
                    <span className="badge-dot"></span>
                    <span className="badge-text">Console Active</span>
                  </div>
                </div>

                <div className="console-window" style={{ backgroundColor: '#0e1514', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '16px', fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#c5c5c5', flexGrow: '1', minHeight: '220px', overflowY: 'auto', textAlign: 'left' }}>
                  <div style={{ color: 'rgba(255,255,255,0.25)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '6px', marginBottom: '8px', fontSize: '9px', textTransform: 'uppercase' }}>
                    Agent Execution logs
                  </div>
                  {consoleLogs.map((log, lIdx) => (
                    <div key={lIdx} className="console-line" style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>
                      <span style={{ color: 'var(--glow-accent)' }}>&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  {/* Blinking prompt line */}
                  <div className="console-line" style={{ display: 'flex', gap: '6px', marginTop: '6px', color: 'rgba(255, 255, 255, 0.4)' }}>
                    <span style={{ color: 'var(--glow-accent)' }}>$</span>
                    <span>urbanrank-agent --listen<span className="console-cursor"></span></span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6: INDUSTRIES SERVED */}
      <section className="industries-section reveal-element">
        <div className="industries-container">
          <span className="section-tag">Market Expertise</span>
          <h2 className="section-title" style={{ marginTop: '12px', fontSize: '28px', marginBottom: '24px' }}>
            Industries We Serve
          </h2>
          
          <div className="industries-badge-cloud">
            {industries.map((ind, idx) => (
              <span key={idx} className="industry-badge">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: PRICING */}
      <section id="pricing" className="process-section reveal-element" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="pricing-container">
          
          <div className="pricing-header">
            <span className="section-tag">Predictable Plans</span>
            <h2 className="section-title" style={{ marginTop: '12px', fontSize: '32px' }}>
              Flat-Rate Affordable Packages
            </h2>
            <p className="showcase-desc" style={{ marginTop: '8px' }}>
              No long commitments. Choose a plan that fits your growth milestone. Upgrade or request adjustments at any time.
            </p>
          </div>

          <div className="pricing-grid" style={{ marginBottom: '40px' }}>
            {pricingPackages.map((pkg, idx) => (
              <div 
                key={idx}
                className={`pricing-card ${pkg.recommended ? 'pricing-card-recommended' : ''}`}
              >
                
                {pkg.recommended && (
                  <span className="pricing-recommended-badge">
                    Most Popular
                  </span>
                )}

                <div className="pricing-card-header">
                  <span className="pricing-card-tag">{pkg.tag}</span>
                  <h3 className="pricing-card-title">{pkg.name}</h3>
                  
                  <div className="price-box">
                    <span className="price-value">{pkg.price}</span>
                    <span className="price-period">/{pkg.billed}</span>
                  </div>
                </div>

                <div className="pricing-card-body">
                  <span className="pricing-body-label">Includes in Plan:</span>
                  <ul className="pricing-features-list">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="pricing-feature-item">
                        <CheckCircle2 size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => {
                    setFormData(prev => ({ ...prev, service: pkg.name }));
                    scrollToSection('contact');
                  }}
                  className="pricing-cta-btn"
                  style={{
                    backgroundColor: pkg.recommended ? 'var(--primary-accent)' : '#f1f1ee',
                    color: pkg.recommended ? '#fff' : '#202020',
                    border: pkg.recommended ? '0' : '1px solid rgba(32,32,32,0.1)',
                  }}
                >
                  Choose {pkg.name.split(' ')[0]}
                </button>

              </div>
            ))}
          </div>

          {/* Pricing Comparison Matrix */}
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <button 
              onClick={() => setShowComparison(!showComparison)} 
              className="nav-cta-btn" 
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', border: '1px solid rgba(32,32,32,0.1)', color: 'var(--text-ink-strong)' }}
            >
              <span>{showComparison ? 'Hide Feature Matrix' : 'Compare All Features'}</span>
              {showComparison ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {showComparison && (
              <div className="comparison-matrix-wrapper border rounded-xl" style={{ marginTop: '24px', backgroundColor: 'var(--bg-raised)', overflowX: 'auto', textAlign: 'left', animation: 'hero-enter 0.3s ease-out' }}>
                <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', fontSize: '13px', color: 'var(--text-ink-strong)' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.08)', backgroundColor: 'rgba(32, 32, 32, 0.02)' }}>
                      <th style={{ padding: '12px 16px', fontWeight: 'bold' }}>Feature Deliverables</th>
                      <th style={{ padding: '12px 16px', fontWeight: 'bold' }}>Starter</th>
                      <th style={{ padding: '12px 16px', fontWeight: 'bold' }}>Growth</th>
                      <th style={{ padding: '12px 16px', fontWeight: 'bold' }}>Premium</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Custom Web Pages</td>
                      <td style={{ padding: '12px 16px' }}>5 Pages</td>
                      <td style={{ padding: '12px 16px' }}>10 Pages</td>
                      <td style={{ padding: '12px 16px' }}>Unlimited Custom Pages</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Google Business Profile</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-ink-faint)' }}>Optional Add-on</td>
                      <td style={{ padding: '12px 16px' }}>Claim & Complete optimization</td>
                      <td style={{ padding: '12px 16px' }}>Weekly Postings & Review Booster</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Local SEO Campaign</td>
                      <td style={{ padding: '12px 16px' }}>Basic Meta tags</td>
                      <td style={{ padding: '12px 16px' }}>Advanced keyword setup</td>
                      <td style={{ padding: '12px 16px' }}>Full 3 Months Rank Campaign</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Google Ads Management</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-ink-faint)' }}>Not Included</td>
                      <td style={{ padding: '12px 16px', color: 'var(--text-ink-faint)' }}>Not Included</td>
                      <td style={{ padding: '12px 16px' }}>Setup + PPC campaign manage</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(32, 32, 32, 0.04)' }}>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Page Load Performance</td>
                      <td style={{ padding: '12px 16px' }}>Optimized standard</td>
                      <td style={{ padding: '12px 16px' }}>Sub-second speed dials</td>
                      <td style={{ padding: '12px 16px' }}>Extreme compression CDN files</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '12px 16px', fontWeight: '500' }}>Support & Maintenance</td>
                      <td style={{ padding: '12px 16px' }}>1 Month</td>
                      <td style={{ padding: '12px 16px' }}>3 Months Priority</td>
                      <td style={{ padding: '12px 16px' }}>6 Months VIP + Monthly Edits</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* SECTION 8: CONTACT */}
      <section id="contact" className="contact-section reveal-element">
        <div className="contact-container">
          
          <div className="contact-grid">
            
            <div className="contact-info-col">
              <div>
                <span className="section-tag">Direct Access</span>
                <h2 className="section-title" style={{ marginTop: '16px', fontSize: '32px', textAlign: 'left', lineHeight: '1.15' }}>
                  Ready to Grow Your Business Online?
                </h2>
                <p className="showcase-desc" style={{ marginTop: '16px' }}>
                  Partner with UrbanRank Digital and let us help your business get found, chosen, and trusted by more local customers.
                </p>
                <p className="showcase-desc">
                  Book your free consultation today and discover how a professional digital presence can transform your business.
                </p>
              </div>

              <div className="contact-channels">
                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <Phone size={15} />
                  </div>
                  <span className="channel-value">+91 98785 61173</span>
                </div>

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <Mail size={15} />
                  </div>
                  <span className="channel-value">urbanrank001@gmail.com</span>
                </div>

                <div className="contact-channel-item">
                  <div className="channel-icon-box">
                    <MapPin size={15} />
                  </div>
                  <span className="channel-value">Sector 17, Chandigarh, India</span>
                </div>
              </div>
            </div>

            <div className="contact-form-col">
              <div className="contact-form-card">
                
                <div className="form-card-header">
                  <span className="form-card-title">Consultation Brief</span>
                  <span className="form-card-badge">FREE OF COST</span>
                </div>

                {isSubmitted ? (
                  <div className="form-success-container">
                    <div className="success-icon-box">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="success-title">Thank You for Connecting!</h3>
                    <p className="success-desc">
                      We have received your growth consultation request. A strategist from UrbanRank Digital will email or call you within 24 hours.
                    </p>
                    <span className="success-redirect">Redirecting you...</span>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="brief-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Your Name *</label>
                        <input 
                          type="text" 
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address *</label>
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Phone Number *</label>
                        <input 
                          type="tel" 
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98785 61173"
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Business Name</label>
                        <input 
                          type="text" 
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          placeholder="Local Shop Ltd."
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Select Service Inquired</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="form-select"
                      >
                        <option>Website Design & Development</option>
                        <option>Google Business Profile Setup</option>
                        <option>Local SEO Services</option>
                        <option>Google Ads Management</option>
                        <option>E-Commerce Development</option>
                        <option>Website Maintenance & Support</option>
                        <option>Starter Package (₹9,999)</option>
                        <option>Growth Package (₹19,999)</option>
                        <option>Premium Package (₹39,999)</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Tell us about your business goals</label>
                      <textarea 
                        name="message"
                        rows="3"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="I want to double my local store foot traffic using Google Maps..."
                        className="form-textarea"
                      ></textarea>
                    </div>

                    <button type="submit" className="form-submit-btn">
                      Book Free Consultation
                    </button>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-container">
          
          <div className="footer-main-grid">
            
            <div className="footer-brand-col">
              <div className="footer-logo-row">
                <div className="footer-logo-box">
                  <span className="footer-logo-initials">UR</span>
                </div>
                <span className="footer-logo-text">
                  UrbanRank<span className="footer-logo-dot">.</span>
                </span>
              </div>
              <p className="footer-tagline">
                Helping Local Businesses Get Found, Chosen, and Trusted. Modern websites, local SEO optimizations, Google Business Profile setups, and Google Ads.
              </p>
              <div className="footer-credit">
                Design inspired by Cofounder.co
              </div>
            </div>

            <div>
              <span className="footer-col-title">Explore links</span>
              <ul className="footer-links-list">
                <li><button onClick={() => scrollToSection('services')} className="footer-links-list">Services Catalogue</button></li>
                <li><button onClick={() => scrollToSection('why-choose-us')} className="footer-links-list">Why Choose Us</button></li>
                <li><button onClick={() => scrollToSection('process')} className="footer-links-list">Our Growth Flow</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="footer-links-list">Flat-Rate Pricing</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="footer-links-list">Book Consultation</button></li>
              </ul>
            </div>

            <div>
              <span className="footer-col-title">Compliance</span>
              <ul className="footer-links-list footer-links-list-faint">
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
                <li><a href="#cookies">Cookie settings</a></li>
                <li className="footer-soc2-row">
                  <Shield size={12} />
                  <span>SOC 2 Compliant Hosting</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="footer-bottom-bar">
            <span className="footer-copyright">
              Copyright © 2026 UrbanRank Digital. All rights reserved. Chandigarh, India.
            </span>
            
            <div className="footer-socials">
              <a href="https://wa.me/919878561173" target="_blank" rel="noreferrer" className="footer-social-link">
                WhatsApp
              </a>
              <a href="mailto:urbanrank001@gmail.com" className="footer-social-link">
                Email Support
              </a>
              <a href="#linkedin" className="footer-social-link">
                LinkedIn
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
