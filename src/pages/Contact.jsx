import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Component */}
      <Header/>

      {/* Contact Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Get in <span className="text-green-600">Touch</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions about recycling? Need help with our platform? We're here to help you make a positive impact.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <p className="text-gray-600 mb-6">
                  Reach out to us through any of the following channels. Our team is committed to helping you with all your recycling needs.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Address</h3>
                    <p className="text-sm text-gray-600">123 Eco Street, Green Valley<br />Mumbai, Maharashtra 400001</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Phone</h3>
                    <p className="text-sm text-gray-600">+91 98765-43210</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Email</h3>
                    <p className="text-sm text-gray-600">contact@ecoscan.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-orange-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">Business Hours</h3>
                    <p className="text-sm text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 10:00 AM - 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center mt-6">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">Interactive Map</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
           <div className="bg-white rounded-lg shadow-md p-6">
  {isSubmitted ? (
    <div className="text-center py-6">
      <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
      <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
      <p className="text-gray-600 text-sm">
        Your message has been sent successfully. We'll get back to you soon.
      </p>
    </div>
  ) : (
    <>
      {/* TITLE */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Send us a Message
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Fill out the form below and we'll respond within 24 hours.
        </p>
      </div>

      {/* FORM */}
    <form onSubmit={handleSubmit} className="space-y-6">

  {/* NAME + EMAIL — 2 per row on ALL screens */}
  <div className="grid grid-cols-2 gap-4">

    {/* NAME */}
    <div className="relative">
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleInputChange}
        placeholder=" "
        required
        className="
          peer w-full px-3 py-3 
          border border-gray-300 rounded-md
          focus:ring-2 focus:ring-green-500 
          focus:border-green-500
          outline-none transition-all
          text-sm bg-white
        "
      />
      <label
        className="
          absolute left-3 top-3 
          text-gray-500 text-xs
          transition-all duration-200
          pointer-events-none
          peer-placeholder-shown:text-sm
          peer-placeholder-shown:top-3.5
          peer-focus:top-1 
          peer-focus:text-xs 
          peer-focus:text-green-600
        "
      >
        Full Name *
      </label>
    </div>

    {/* EMAIL */}
    <div className="relative">
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        placeholder=" "
        required
        className="
          peer w-full px-3 py-3 
          border border-gray-300 rounded-md
          focus:ring-2 focus:ring-green-500 
          focus:border-green-500
          outline-none transition-all
          text-sm bg-white
        "
      />
      <label
        className="
          absolute left-3 top-3 
          text-gray-500 text-xs
          transition-all duration-200
          pointer-events-none
          peer-placeholder-shown:text-sm
          peer-placeholder-shown:top-3.5
          peer-focus:top-1 
          peer-focus:text-xs 
          peer-focus:text-green-600
        "
      >
        Email Address *
      </label>
    </div>

  </div>

  {/* SUBJECT */}
  <div className="relative">
    <input
      type="text"
      name="subject"
      value={formData.subject}
      onChange={handleInputChange}
      placeholder=" "
      required
      className="
        peer w-full px-3 py-3 
        border border-gray-300 rounded-md
        focus:ring-2 focus:ring-green-500 
        focus:border-green-500
        outline-none transition-all 
        text-sm bg-white
      "
    />
    <label
      className="
        absolute left-3 top-3 
        text-gray-500 text-xs
        transition-all duration-200
        pointer-events-none
        peer-placeholder-shown:text-sm
        peer-placeholder-shown:top-3.5
        peer-focus:top-1 
        peer-focus:text-xs 
        peer-focus:text-green-600
      "
    >
      Subject *
    </label>
  </div>

  {/* MESSAGE */}
  <div className="relative">
    <textarea
      name="message"
      value={formData.message}
      onChange={handleInputChange}
      placeholder=" "
      rows={5}
      required
      className="
        peer w-full px-3 py-3 
        border border-gray-300 rounded-md
        focus:ring-2 focus:ring-green-500 
        focus:border-green-500
        outline-none transition-all 
        text-sm bg-white resize-none
      "
    />
    <label
      className="
        absolute left-3 top-3 
        text-gray-500 text-xs
        transition-all duration-200
        pointer-events-none
        peer-placeholder-shown:text-sm
        peer-placeholder-shown:top-3.5
        peer-focus:top-1 
        peer-focus:text-xs 
        peer-focus:text-green-600
      "
    >
      Message *
    </label>
  </div>

  {/* BUTTON */}
  <button
    type="submit"
    className="
      w-full bg-green-600 hover:bg-green-700
      text-white font-medium 
      py-3 rounded-md 
      transition-colors text-sm
      flex items-center justify-center space-x-2
    "
  >
    <Send className="w-4 h-4" />
    <span>Send Message</span>
  </button>
</form>

    </>
  )}
</div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer/>
    </div>
  );
};

export default ContactPage;