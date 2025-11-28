import React, { useState, useRef } from 'react';
import { Camera, MapPin, Info, Scan, Recycle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Custom Dustbin Component
const Dustbin = ({ color, size = "w-12 h-16" }) => {
  const getColorClasses = (colorName) => {
    switch(colorName) {
      case 'green': return 'fill-green-500';
      case 'blue': return 'fill-blue-500';
      case 'black': return 'fill-gray-700';
      case 'red': return 'fill-red-500';
      case 'yellow': return 'fill-yellow-500';
      default: return 'fill-gray-500';
    }
  };

  return (
    <div className={`${size} mx-auto`}>
      <svg viewBox="0 0 100 120" className="w-full h-full">
        {/* Lid */}
        <rect x="15" y="10" width="70" height="8" rx="2" className={getColorClasses(color)} />
        <rect x="10" y="15" width="80" height="6" rx="3" className={getColorClasses(color)} />
        
        {/* Main body */}
        <path d="M20 25 L25 100 L75 100 L80 25 Z" className={getColorClasses(color)} />
        
        {/* Lid handle */}
        <rect x="45" y="5" width="10" height="8" rx="2" className={getColorClasses(color)} />
        
        {/* Recycling symbol */}
        <g transform="translate(50,60) scale(0.8)">
          <Recycle className="w-6 h-6 text-white" style={{transform: 'translate(-12px, -12px)'}} />
        </g>
        
        {/* Wheels */}
        <circle cx="30" cy="105" r="8" className="fill-gray-600" />
        <circle cx="70" cy="105" r="8" className="fill-gray-600" />
        <circle cx="30" cy="105" r="4" className="fill-gray-400" />
        <circle cx="70" cy="105" r="4" className="fill-gray-400" />
      </svg>
    </div>
  );
};


const RecyclingHomepage = ({ isLoggedIn, user, onLogout }) => {
  const [selectedBin, setSelectedBin] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const videoRef = useRef(null);

  const recyclingBins = [
    {
      color: 'bg-green-600',
      dotColor: 'bg-green-500',
      binColor: 'green',
      title: 'Green Recyclable Bin',
      description: 'For wet, biodegradable waste like food scraps and garden waste, sent for composting.',
      items: ['Food scraps', 'Garden waste', 'Organic matter']
    },
    {
      color: 'bg-blue-600',
      dotColor: 'bg-blue-500',
      binColor: 'blue',
      title: 'Blue Recyclable Bin',
      description: 'For dry recyclable materials like paper, cardboard, and clean containers.',
      items: ['Paper', 'Cardboard', 'Clean containers']
    },
    {
      color: 'bg-gray-800',
      dotColor: 'bg-gray-600',
      binColor: 'black',
      title: 'Black General Bin',
      description: 'For non-recyclable waste that cannot be composted or recycled.',
      items: ['Non-recyclable plastics', 'Mixed waste', 'Contaminated items']
    },
    {
      color: 'bg-red-600',
      dotColor: 'bg-red-500',
      binColor: 'red',
      title: 'Red Hazardous Bin',
      description: 'For hazardous materials like batteries, chemicals, and electronic waste.',
      items: ['Batteries', 'Electronics', 'Chemical waste']
    },
    {
      color: 'bg-yellow-600',
      dotColor: 'bg-yellow-500',
      binColor: 'yellow',
      title: 'Yellow Medical Bin',
      description: 'For medical waste, pharmaceuticals, and other healthcare-related materials.',
      items: ['Medical waste', 'Pharmaceuticals', 'Healthcare items']
    }
  ];

  const startScanning = async () => {
    setIsScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      // Simulate scanning for demo purposes
      setTimeout(() => {
        setIsScanning(false);
        setSelectedBin(Math.floor(Math.random() * recyclingBins.length));
      }, 2000);
    }
  };

  const stopScanning = () => {
    setIsScanning(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  return (


    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
    <Header isLoggedIn={isLoggedIn} user={user} onLogout={onLogout}/>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
         <h1
  className="
    text-3xl        /* mobile */
    sm:text-4xl     /* small devices */
    md:text-5xl     /* tablets */
    lg:text-6xl     /* laptops */
    font-bold 
    text-gray-900 
    leading-tight
    mb-4
  "
>
  Smarter Recycling for a
  <span
    className="
      block 
      text-green-600 
      text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
      leading-tight
    "
  >
    Cleaner Future
  </span>
</h1>

<p
  className="
    text-base      /* mobile */
    sm:text-lg     /* small screens */
    md:text-xl     /* tablets */
    text-gray-600 
    mb-8
  "
>
  Scan Your First Item
</p>

          
          {/* Scanner */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative bg-white rounded-2xl shadow-lg border-4 border-dashed border-gray-300 p-8 hover:border-green-400 transition-colors">
              {!isScanning ? (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-green-600" />
                  </div>
                  <button 
                    onClick={startScanning}
                    className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-colors font-medium"
                  >
                    Start Scanning
                  </button>
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-green-400"></div>
                  <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-green-400"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-green-400"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-green-400"></div>
                </div>
              ) : (
                <div className="text-center">
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="animate-pulse text-green-600 mb-4">Scanning...</div>
                  <button 
                    onClick={stopScanning}
                    className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition-colors"
                  >
                    Stop Scanning
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Color Dots Navigation */}
          <div className="flex justify-center space-x-4 mb-8">
            {recyclingBins.map((bin, index) => (
              <button
                key={index}
                onClick={() => setSelectedBin(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  selectedBin === index ? 'ring-4 ring-offset-2 ring-gray-300 scale-125' : 'hover:scale-110'
                } ${bin.dotColor}`}
              />
            ))}
          </div>

          {/* Information Card */}
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-400"></div>
              
              <div className="flex items-start space-x-6">
                <div className={`w-20 h-24 ${recyclingBins[selectedBin].color} rounded-lg flex items-center justify-center relative shadow-lg p-2`}>
                  <Dustbin color={recyclingBins[selectedBin].binColor} size="w-12 h-16" />
                  <div className="absolute bottom-2 w-6 h-1 bg-white rounded-full opacity-50"></div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-gray-400 rounded-full"></div>
                </div>
                
                <div className="flex-1 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {recyclingBins[selectedBin].title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {recyclingBins[selectedBin].description}
                  </p>
                  <button className="text-green-600 font-medium hover:text-green-700 transition-colors text-sm">
                    Know More →
                  </button>
                </div>
              </div>

              {/* Items list */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {recyclingBins[selectedBin].items.map((item, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scan className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Scanning</h3>
            <p className="text-gray-600">AI-powered item recognition for accurate waste sorting guidance.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Find Centers</h3>
            <p className="text-gray-600">Locate the nearest recycling centers and collection points.</p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Info className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Learn More</h3>
            <p className="text-gray-600">Get detailed information about proper recycling practices.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer/>
    </div>
        
  );
};

export default RecyclingHomepage;