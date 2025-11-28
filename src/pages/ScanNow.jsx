import React, { useState, useRef, useEffect } from 'react';
import { Upload, Image, Video, Trash2 } from 'lucide-react';
import Header from '../components/Header';

const PlasticBottle3D = ({ isScanning = false }) => {
  return (
    <div className="relative w-full h-64 flex items-center justify-center">
      {isScanning ? (
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Scanning...</p>
        </div>
      ) : (
        <div className="relative">
          {/* Bottle Body */}
          <div className="relative">
            {/* Main bottle shape with 3D effect */}
            <div 
              className="w-24 h-40 rounded-t-3xl rounded-b-lg relative"
              style={{
                background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 30%, #90caf9 60%, #64b5f6 100%)',
                boxShadow: 'inset -8px 0 16px rgba(0,0,0,0.1), inset 8px 0 16px rgba(255,255,255,0.3), 4px 8px 20px rgba(0,0,0,0.15)'
              }}
            >
              {/* Bottle neck narrowing */}
              <div 
                className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-6 rounded-t-lg"
                style={{
                  background: 'linear-gradient(135deg, #e3f2fd 0%, #90caf9 100%)',
                  boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.1), inset 2px 0 4px rgba(255,255,255,0.3)'
                }}
              ></div>

              {/* Cap */}
              <div 
                className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-6 h-4 rounded-sm"
                style={{
                  background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
                  boxShadow: '2px 2px 6px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.2)'
                }}
              >
                {/* Cap ridges */}
                <div className="absolute inset-x-0 top-1 space-y-0.5">
                  <div className="h-0.5 bg-black opacity-20 rounded-full mx-1"></div>
                  <div className="h-0.5 bg-black opacity-20 rounded-full mx-1"></div>
                </div>
              </div>

              {/* Label area with creases */}
              <div className="absolute inset-x-2 top-6 bottom-8 opacity-60">
                <div 
                  className="w-full h-1 mb-2 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.2) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 80%, transparent 100%)'
                  }}
                ></div>
                <div 
                  className="w-full h-1 mb-3 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.15) 70%, transparent 100%)'
                  }}
                ></div>
                <div 
                  className="w-full h-1 rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.2) 20%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 80%, transparent 100%)'
                  }}
                ></div>
              </div>

              {/* Bottle curves/indentations */}
              <div 
                className="absolute left-1 top-8 w-1 h-16 rounded-full"
                style={{
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.3) 100%)'
                }}
              ></div>
              <div 
                className="absolute right-1 top-8 w-1 h-16 rounded-full"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.4) 100%)'
                }}
              ></div>

              {/* Bottom curve highlight */}
              <div 
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-4 rounded-full"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, transparent 70%)'
                }}
              ></div>
            </div>
          </div>

          {/* Shadow */}
          <div 
            className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-20 h-3 rounded-full opacity-30"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.4) 0%, transparent 70%)'
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

const UploadCloud3D = () => {
  return (
    <div className="w-20 h-16 mb-6">
      <div className="relative w-full h-full">
        {/* Cloud shape with 3D effect */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(145deg, #f5f5f5 0%, #e0e0e0 100%)',
            boxShadow: 'inset 3px 3px 6px rgba(0,0,0,0.1), inset -3px -3px 6px rgba(255,255,255,0.8), 2px 4px 12px rgba(0,0,0,0.15)',
            clipPath: 'polygon(20% 60%, 25% 40%, 40% 45%, 55% 25%, 75% 35%, 85% 55%, 75% 75%, 25% 80%)'
          }}
        ></div>
        
        {/* Arrow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div 
            className="w-1 h-6 rounded-full mb-1"
            style={{
              background: 'linear-gradient(180deg, #666 0%, #333 100%)',
              boxShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}
          ></div>
          <div 
            className="w-3 h-3 border-l-2 border-t-2 border-gray-600 transform rotate-45 -mt-2 ml-0.5"
            style={{
              filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.3))'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

const TrashBin3D = () => {
  return (
    <div className="w-8 h-10 relative">
      <div 
        className="w-full h-full rounded-sm relative"
        style={{
          background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 50%, #0d47a1 100%)',
          boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.2), inset 2px 0 4px rgba(255,255,255,0.2), 2px 2px 6px rgba(0,0,0,0.3)'
        }}
      >
        {/* Lid */}
        <div 
          className="absolute -top-1 -left-0.5 w-9 h-2 rounded-sm"
          style={{
            background: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)',
            boxShadow: '1px 1px 3px rgba(0,0,0,0.4)'
          }}
        ></div>
        
        {/* Lid handle */}
        <div 
          className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-2 h-1 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)',
            boxShadow: '1px 1px 2px rgba(0,0,0,0.4)'
          }}
        ></div>

        {/* Trash icon */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Trash2 className="w-4 h-4 text-white opacity-80" />
        </div>
      </div>
    </div>
  );
};

const ScanNowPage = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        setIsScanning(true);
        setTimeout(() => {
          setScanResult({
            wasteType: 'Plastic Bottle',
            confidence: 87,
            recommendedBin: 'Blue Bin',
            recommendations: 'Rinse, remove cap/label if possible, and recycle'
          });
          setIsScanning(false);
        }, 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      const event = { target: { files: [file] } };
      handleFileUpload(event);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current.click();
  };

  const scanAnotherItem = () => {
    setUploadedImage(null);
    setScanResult(null);
    setIsScanning(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
   <Header/>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Section - Upload or Image Display */}
          <div className="flex-1 lg:max-w-md">
            {!uploadedImage ? (
              /* Upload Section with 3D Cloud */
              <div 
                className="border-2 border-dashed border-green-400 rounded-lg p-8 lg:p-12 text-center bg-white hover:border-green-500 transition-colors cursor-pointer min-h-[400px] flex flex-col justify-center"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={openFileDialog}
              >
                <div className="flex flex-col items-center">
                  <UploadCloud3D />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Drag & Drop to upload</h3>
                  <p className="text-green-600 text-lg mb-6">Or Browse</p>
                </div>
                
                <input 
                  ref={fileInputRef}
                  type="file" 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </div>
            ) : (
              /* 3D Bottle Display */
              <div className="bg-white rounded-lg border-2 border-gray-300 p-6 min-h-[400px] flex flex-col justify-center">
                <PlasticBottle3D isScanning={isScanning} />
                
                {scanResult && (
                  <div className="mt-8">
                    <button 
                      onClick={scanAnotherItem}
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full text-lg font-medium transition-colors"
                    >
                      Scan Another Item
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Section - Upload Info or Results */}
          <div className="flex-1">
            {!scanResult ? (
              /* Upload Information */
              <div className="space-y-6">
                <div className="flex items-center space-x-4 bg-white rounded-lg p-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Image className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Images</h3>
                    <p className="text-gray-600">(PNG, JPG)</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-white rounded-lg p-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Video className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Videos</h3>
                    <p className="text-gray-600">(up to 20 seconds)</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 border-2 border-dashed border-gray-300 text-center">
                  <p className="text-gray-600 text-sm">
                    Max image size should be upto 10 mb
                  </p>
                </div>

                <div className="text-center">
                  <button 
                    onClick={openFileDialog}
                    className="bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-full text-lg font-medium transition-colors"
                  >
                    Upload
                  </button>
                </div>
              </div>
            ) : (
              /* Scan Results */
              <div className="bg-white rounded-lg p-6 space-y-6">
                <div>
                  <span className="text-lg text-gray-700">
                    Waste Type : <span className="text-blue-600 font-medium">Plastic Bottle</span>
                  </span>
                </div>

                <div>
                  <span className="text-lg text-gray-700">
                    Confidence Score : <span className="text-blue-600 font-medium">87 % Sure</span>
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-lg text-gray-700">
                    Recommended Bin : <span className="text-blue-600 font-medium">Blue Bin</span>
                  </span>
                  <TrashBin3D />
                </div>

                <div>
                  <div className="text-lg text-gray-700 mb-3">Recommendations :</div>
                  <p className="text-blue-600 font-medium text-lg leading-relaxed">
                    Rinse, remove cap/label if possible, and recycle
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <input 
        ref={fileInputRef}
        type="file" 
        className="hidden" 
        accept="image/*"
        onChange={handleFileUpload}
      />
    </div>
  );
};

export default ScanNowPage;