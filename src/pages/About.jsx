import React, { useState, useEffect } from 'react';
import { Recycle, ChevronRight, Play, Globe, Target, Lightbulb, Users, TrendingUp, Award, Shield, Zap, Heart, ArrowRight, CheckCircle, Menu, X } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AboutPage = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [visibleSection, setVisibleSection] = useState('hero');

  // Auto-scroll timeline
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTimeline((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const timelineData = [
    {
      year: '2023',
      title: 'The Vision',
      description: 'Founded with a mission to revolutionize waste management through AI technology.',
      icon: Lightbulb
    },
    {
      year: '2024',
      title: 'First Launch',
      description: 'Launched our MVP with basic item recognition and local recycling center data.',
      icon: Zap
    },
    {
      year: '2025',
      title: 'Scale & Impact',
      description: 'Reached 50K+ users and partnered with 500+ recycling centers nationwide.',
      icon: TrendingUp
    },
    {
      year: 'Future',
      title: 'Global Expansion',
      description: 'Planning international rollout and advanced sustainability features.',
      icon: Globe
    }
  ];

  const impactMetrics = [
    { value: '2.5M', label: 'Items Properly Sorted', prefix: '', suffix: '+' },
    { value: '89', label: 'Waste Reduction', prefix: '', suffix: '%' },
    { value: '1.2M', label: 'CO₂ Emissions Saved', prefix: '', suffix: ' tons' },
    { value: '750', label: 'Partner Locations', prefix: '', suffix: '+' }
  ];

  const coreValues = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'Accurate AI recognition with 98.5% precision rate, backed by continuous learning algorithms.',
      color: 'blue'
    },
    {
      icon: Heart,
      title: 'Sustainability',
      description: 'Every decision we make prioritizes long-term environmental impact and community welfare.',
      color: 'green'
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Making recycling knowledge and tools available to everyone, regardless of technical expertise.',
      color: 'purple'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Delivering exact recycling guidance tailored to local regulations and facility capabilities.',
      color: 'orange'
    }
  ];

  const milestones = [
    { achievement: 'Winner of GreenTech Innovation Award 2024', type: 'award' },
    { achievement: 'Partnership with National Recycling Association', type: 'partnership' },
    { achievement: 'Featured in TechCrunch sustainability spotlight', type: 'media' },
    { achievement: 'ISO 14001 Environmental Management Certification', type: 'certification' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Built-in Enhanced Navigation */}
   <Header/>

      {/* Hero Section - Story-driven - Mobile Responsive */}
      <section className="pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile: Stacked, Desktop: Side by Side */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-16 items-center space-y-8 lg:space-y-0">
          <div className="text-left lg:text-left">

  {/* Badge */}
  <div
    className="
      inline-flex items-center 
      bg-gradient-to-r from-green-100 to-emerald-100 
      text-green-700 
      px-3 py-1.5 
      rounded-full 
      text-[11px] sm:text-sm 
      font-semibold 
      mb-4 sm:mb-6 
      border border-green-200
    "
  >
    <Globe className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
    Transforming Global Recycling
  </div>

  {/* Headline */}
  <h1
    className="
      text-2xl           /* mobile base */
      sm:text-4xl        
      md:text-5xl        
      lg:text-6xl        
      font-bold 
      text-gray-900 
      leading-snug       /* tighter, professional */
      mb-3 sm:mb-5
      max-w-xs sm:max-w-none
    "
  >
    The Science Behind
    <span
      className="
        block 
        text-transparent bg-clip-text 
        bg-gradient-to-r from-green-500 to-emerald-600
        text-3xl sm:text-4xl md:text-5xl lg:text-6xl
      "
    >
      Smarter Recycling
    </span>
  </h1>

  {/* Description */}
  <p
    className="
      text-sm sm:text-lg md:text-xl
      text-gray-600 
      leading-relaxed 
      mb-5 sm:mb-8 
      max-w-sm sm:max-w-lg 
    "
  >
    Born from the intersection of environmental urgency and technological
    possibility, EcoScan represents a paradigm shift in how humanity
    approaches waste management.
  </p>

  {/* CTA Buttons */}
  <div
    className="
      flex flex-col 
      sm:flex-row 
      gap-3 sm:gap-4
      items-start sm:items-center 
    "
  >
    {/* Primary */}
    <button
      className="
        flex items-center justify-center
        bg-gradient-to-r from-green-500 to-emerald-600 
        text-white 
        px-5 py-3 
        sm:px-8 sm:py-4 
        rounded-xl 
        text-sm sm:text-base 
        font-semibold 
        hover:shadow-xl 
        transition-all duration-300 
        group
        w-full sm:w-auto
      "
    >
      <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
      Watch Our Story
    </button>

    {/* Secondary */}
    <button
      className="
        flex items-center justify-center
        border-2 border-gray-300 
        text-gray-700 
        px-5 py-3 
        sm:px-8 sm:py-4 
        rounded-xl 
        text-sm sm:text-base 
        font-semibold 
        hover:border-green-500 hover:text-green-600 
        transition-all duration-300
        w-full sm:w-auto
      "
    >
      Explore Technology
      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
    </button>
  </div>
</div>

            
            {/* Stats Card - Mobile Responsive */}
            <div className="relative w-full max-w-md lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl transform rotate-6 opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-500">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 text-center">
                  <div className="p-2 sm:p-4">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 mb-1 sm:mb-2">98.5%</div>
                    <div className="text-xs sm:text-sm text-gray-600">AI Accuracy Rate</div>
                  </div>
                  <div className="p-2 sm:p-4">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">24/7</div>
                    <div className="text-xs sm:text-sm text-gray-600">Smart Recognition</div>
                  </div>
                  <div className="p-2 sm:p-4">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-purple-600 mb-1 sm:mb-2">15s</div>
                    <div className="text-xs sm:text-sm text-gray-600">Average Scan Time</div>
                  </div>
                  <div className="p-2 sm:p-4">
                    <div className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-600 mb-1 sm:mb-2">500+</div>
                    <div className="text-xs sm:text-sm text-gray-600">Partner Centers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline - Mobile Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-left sm:text-center mb-8 sm:mb-12 md:mb-16">

  {/* Heading */}
  <h2
    className="
      text-2xl           /* mobile */
      sm:text-3xl 
      md:text-4xl 
      lg:text-5xl 
      font-bold 
      text-gray-900 
      leading-snug 
      mb-3 sm:mb-5
      max-w-xs sm:max-w-none
    "
  >
    Our <span className="text-green-500">Journey</span>
  </h2>

  {/* Description */}
  <p
    className="
      text-sm            /* mobile */
      sm:text-lg 
      md:text-xl 
      text-gray-600 
      leading-relaxed 
      max-w-sm sm:max-w-3xl 
      mx-0 sm:mx-auto
    "
  >
    From a simple idea to a global movement — discover how we're reshaping 
    the future of waste management.
  </p>

</div>

          
          {/* Mobile: Vertical Timeline, Desktop: Horizontal with center line */}
   <div className="relative">

  {/* Center line - desktop only */}
  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-400 to-blue-500 rounded-full"></div>

  {/* MOBILE VIEW - 2 COLUMN GRID */}
  <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:hidden">
    {timelineData.map((item, index) => (
      <div
        key={index}
        className="bg-white rounded-2xl p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300"
      >
        {/* ICON + YEAR */}
        <div className="flex items-center mb-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-3">
            <item.icon className="w-5 h-5 text-white sm:w-6 sm:h-6" />
          </div>
          <div className="text-lg sm:text-xl font-bold text-green-600">
            {item.year}
          </div>
        </div>

        {/* TITLE */}
        <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
          {item.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          {item.description}
        </p>
      </div>
    ))}
  </div>

  {/* DESKTOP TIMELINE (UNCHANGED) */}
  <div
    className="
      hidden
      lg:block
    "
  >
    {timelineData.map((item, index) => (
      <div
        key={index}
        className={`
          flex flex-col lg:flex-row lg:items-center lg:mb-16
          ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}
        `}
      >
        <div
          className={`w-full lg:w-1/2 ${
            index % 2 === 0 ? "lg:pl-16" : "lg:pr-16"
          }`}
        >
          <div
            className={`transform transition-all duration-500 ${
              activeTimeline === index ? "scale-105" : "scale-100"
            }`}
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300">

              {/* ICON + YEAR */}
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-green-600">
                  {item.year}
                </div>
              </div>

              {/* TITLE */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </div>

        {/* Dot — Desktop Only */}
        <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-green-500 rounded-full z-10"></div>
      </div>
    ))}
  </div>
</div>

        </div>
      </section>

      {/* Impact Metrics Dashboard - Mobile Responsive */}
  <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* HEADER */}
    <div className="text-left sm:text-center mb-8 sm:mb-12 md:mb-16">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
        Real Impact, <span className="text-green-400">Measurable Results</span>
      </h2>
      <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-3xl mx-0 sm:mx-auto leading-relaxed">
        Every scan, every sort, every recycling decision contributes to these meaningful environmental outcomes.
      </p>
    </div>

    {/* IMPACT METRICS GRID */}
    <div
      className="
        grid 
        grid-cols-2 gap-4             /* Mobile: 2 columns */
        sm:grid-cols-2 sm:gap-6        /* Tablet small */
        lg:grid-cols-4 lg:gap-8        /* Desktop */
      "
    >
      {impactMetrics.map((metric, index) => (
        <div
          key={index}
          className="
            bg-white/10 backdrop-blur-lg border border-white/20 
            rounded-2xl p-4 sm:p-6 
            hover:bg-white/20 transition-all duration-300 
            group
          "
        >
          <div className="text-center">

            {/* Value */}
            <div className="
              text-xl 
              sm:text-3xl 
              md:text-4xl 
              lg:text-5xl 
              font-bold 
              text-green-400 mb-2 sm:mb-3 
              group-hover:scale-110 transition-transform
            ">
              {metric.prefix}{metric.value}{metric.suffix}
            </div>

            {/* Label */}
            <div className="text-gray-300 text-xs sm:text-sm md:text-base lg:text-lg font-medium">
              {metric.label}
            </div>

          </div>
        </div>
      ))}
    </div>

    {/* AWARDS */}
    <div className="mt-12 sm:mt-16 text-center">

      <p className="text-gray-400 text-xs sm:text-base lg:text-lg mb-6 sm:mb-8">
        Recognized by leading environmental organizations
      </p>

      {/* Awards Grid */}
      <div
        className="
          grid 
          grid-cols-2 gap-3            /* Mobile: 2 columns */
          sm:grid-cols-2 sm:gap-6       /* Tablet small */
          md:grid-cols-4 md:gap-8       /* Desktop */
          opacity-60
        "
      >
        {milestones.map((milestone, index) => (
          <div key={index} className="flex items-center justify-start md:justify-center">

            <Award className="w-4 h-4 sm:w-6 sm:h-6 text-green-400 mr-2" />

            <span className="text-[10px] sm:text-sm font-medium">
              {milestone.achievement.split(" ")[0]} {milestone.achievement.split(" ")[1]}
            </span>

          </div>
        ))}
      </div>
    </div>

  </div>
</section>


      {/* Core Values - Mobile Responsive */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="text-left sm:text-center mb-8 sm:mb-12 md:mb-16">

  {/* Heading */}
  <h2
    className="
      text-2xl            /* mobile size */
      sm:text-3xl 
      md:text-4xl 
      lg:text-5xl 
      font-bold 
      text-gray-900 
      leading-snug 
      mb-3 sm:mb-5
      max-w-xs sm:max-w-none
    "
  >
    Built on <span className="text-green-500">Uncompromising Values</span>
  </h2>

  {/* Description */}
  <p
    className="
      text-sm             /* mobile-friendly */
      sm:text-lg 
      md:text-xl 
      text-gray-600 
      leading-relaxed 
      max-w-sm sm:max-w-3xl 
      mx-0 sm:mx-auto
    "
  >
    Our principles guide every algorithm, every partnership, and every feature
    we develop.
  </p>

</div>

          
          {/* Mobile: 1 column, Desktop: 2 columns */}
      <div
  className="
    grid 
    grid-cols-2 gap-4          /* mobile: 2 column grid */
    sm:grid-cols-2 sm:gap-6     /* small screens */
    md:grid-cols-2 md:gap-8     /* keep existing for larger screens */
  "
>
  {coreValues.map((value, index) => (
    <div key={index} className="group cursor-pointer">

      <div
        className="
          bg-white rounded-2xl 
          p-4 sm:p-6 md:p-8 
          shadow-lg hover:shadow-2xl 
          transition-all duration-500
          border-2 border-transparent 
          hover:border-green-200
          group-hover:scale-[1.03]
        "
      >

        {/* ICON */}
        <div
          className={`
            w-10 h-10 
            sm:w-14 sm:h-14 
            md:w-16 md:h-16 
            bg-gradient-to-r
            ${
              value.color === "blue"
                ? "from-blue-500 to-blue-600"
                : value.color === "green"
                ? "from-green-500 to-emerald-600"
                : value.color === "purple"
                ? "from-purple-500 to-purple-600"
                : "from-orange-500 to-orange-600"
            }
            rounded-2xl 
            flex items-center justify-center 
            mb-3 sm:mb-5 md:mb-6
            transition-transform 
            group-hover:scale-110
          `}
        >
          <value.icon className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
        </div>

        {/* TITLE */}
        <h3
          className="
            text-base 
            sm:text-lg 
            md:text-xl 
            lg:text-2xl 
            font-bold 
            text-gray-900 
            mb-2 sm:mb-3 md:mb-4
          "
        >
          {value.title}
        </h3>

        {/* DESCRIPTION */}
        <p
          className="
            text-xs 
            sm:text-sm 
            md:text-base 
            lg:text-lg 
            text-gray-600 
            leading-relaxed
          "
        >
          {value.description}
        </p>

        {/* LEARN MORE */}
        <div
          className="
            mt-3 sm:mt-5 md:mt-6 
            flex items-center 
            text-green-600 
            font-semibold 
            group-hover:translate-x-2 
            transition-transform
            text-xs sm:text-sm md:text-base
          "
        >
          Learn More <ArrowRight className="w-4 h-4 ml-2" />
        </div>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>

      {/* Technology Showcase - Mobile Responsive */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-green-50 to-blue-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Mobile = Stacked and LEFT aligned | Desktop = Side by side */}
    <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center space-y-10 lg:space-y-0">

      {/* TEXT CONTENT */}
      <div className="text-left">

        {/* HEADING (Mobile improved) */}
        <h2
          className="
            text-2xl 
            sm:text-3xl 
            md:text-4xl 
            lg:text-5xl 
            font-bold 
            text-gray-900 
            leading-snug
            mb-4 sm:mb-6
          "
        >
          Advanced AI That
          <span className="block text-green-500">
            Actually Works
          </span>
        </h2>

        {/* FEATURES LIST */}
        <div className="space-y-6">

          {[
            {
              title: "Computer Vision Excellence",
              desc: "Our neural networks process over 10,000 material classifications with industry-leading accuracy."
            },
            {
              title: "Real-time Learning",
              desc: "Continuous model improvement through community feedback and expert validation systems."
            },
            {
              title: "Local Optimization",
              desc: "Recommendations tailored to your specific location's recycling infrastructure and regulations."
            }
          ].map((item, i) => (
            <div key={i} className="flex items-start space-x-3">

              {/* Bullet Icon */}
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </div>

              {/* Text */}
              <div>
                <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-1">
                  {item.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* VISUALIZATION CARD (Responsive Improvements Only for Mobile) */}
      <div className="relative">
        <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-8 transform hover:rotate-1 transition-transform duration-500">

          {/* Bar Section */}
          <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="text-sm sm:text-base lg:text-lg font-semibold">AI Processing</div>
              <div className="text-green-600 font-bold text-sm sm:text-base">98.5% Accurate</div>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <div className="h-2 sm:h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full w-full"></div>
              <div className="h-2 sm:h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full w-4/5"></div>
              <div className="h-2 sm:h-3 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full w-3/4"></div>
            </div>
          </div>

          {/* Caption */}
          <div className="text-left text-xs sm:text-sm text-gray-500">
            Live processing visualization
          </div>

        </div>
      </div>

    </div>
  </div>
</section>


      
       {/* Footer Bottom - Mobile Responsive */}
          <Footer/>
    </div>
  );
};

export default AboutPage;