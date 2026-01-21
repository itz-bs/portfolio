import React, { useState } from 'react';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! (Demo)');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        
        {/* Header */}
        <header className="bg-gradient-to-br from-slate-900 to-blue-800 text-white py-16 px-5 text-center relative">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="absolute top-4 right-4 p-2 bg-blue-500 rounded-lg hover:bg-blue-600"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <h1 className="text-4xl font-bold mb-2">Bhavani Sankar M</h1>
          <p className="text-blue-200 text-lg">Electronics & Communication Engineering Student | IoT & Embedded Systems</p>
          <div className="mt-6 space-x-3">
            <a href="https://www.linkedin.com/in/bhavani-sankar-m-kdys-lkjfiytrstrsuhihoug" className="inline-block bg-sky-400 text-slate-900 px-4 py-2 rounded-md font-semibold hover:bg-sky-300">LinkedIn</a>
            <a href="https://github.com/bhavanisankar" className="inline-block bg-sky-400 text-slate-900 px-4 py-2 rounded-md font-semibold hover:bg-sky-300">GitHub</a>
            <a href="resume.pdf" className="inline-block bg-sky-400 text-slate-900 px-4 py-2 rounded-md font-semibold hover:bg-sky-300">Resume</a>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-5">
          
          {/* About */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">About Me</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <p className="leading-relaxed">
                I am an Electronics and Communication Engineering student with strong interest in IoT, embedded systems, and real-time monitoring solutions. I have hands-on experience with ESP32, sensor integration, MQTT, and web-based dashboards. I am actively seeking internships and entry-level opportunities to apply my technical skills and grow professionally.
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">Education</h2>
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold">B.E – Electronics and Communication Engineering</h3>
                <p>Rajalakshmi Institute of Technology, Chennai</p>
                <p><strong>CGPA:</strong> 8.16 | 2024 – 2028</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold">HSC – Bio Maths</h3>
                <p>P.A.C.M Higher Secondary School</p>
                <p><strong>Percentage:</strong> 92.67% | TNEA Cutoff: 190.5</p>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">Technical Skills</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <div className="flex flex-wrap gap-3">
                {['ESP32', 'Arduino', 'IoT', 'MQTT', 'BLE', 'OTA', 'Sensors', 'Blynk', 'Python', 'Java', 'SQL', 'Git', 'VS Code', 'Tinkercad', 'Wokwi'].map(skill => (
                  <span key={skill} className="bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200 px-4 py-2 rounded-full text-sm font-medium">{skill}</span>
                ))}
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-red-400 to-orange-500 flex items-center justify-center">
                  <span className="text-white text-6xl">🚨</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Emergency Event Detection & Monitoring System</h3>
                  <ul className="text-sm space-y-1">
                    <li>• ESP32-based system using gas, flame, and temperature sensors</li>
                    <li>• Real-time monitoring with Wi-Fi and web dashboard alerts</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                  <span className="text-white text-6xl">🏥</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">HealthLink – Healthcare Management Platform</h3>
                  <ul className="text-sm space-y-1">
                    <li>• Web-based healthcare data management platform</li>
                    <li>• Improved accessibility and efficiency of medical records</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                  <span className="text-white text-6xl">🌱</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Smart Irrigation Monitoring System</h3>
                  <ul className="text-sm space-y-1">
                    <li>• Automated irrigation using soil moisture sensors</li>
                    <li>• Reduced water wastage through smart control logic</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">Experience</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold">IoT & Embedded Systems Intern – Mars Exploration</h3>
              <p className="text-gray-600 dark:text-gray-400 italic mb-3">Jan 2026 – Feb 2026</p>
              <ul className="space-y-2">
                <li>• Developed ESP32 and Arduino-based IoT systems</li>
                <li>• Worked with MQTT, BLE, OTA updates, and sensor integration</li>
                <li>• Used Tinkercad and Wokwi for simulation and testing</li>
              </ul>
            </div>
          </section>

          {/* Contact Form */}
          <section className="py-12">
            <h2 className="text-3xl font-bold mb-6 border-b-4 border-sky-400 inline-block pb-1">Contact</h2>
            <div className="grid md:grid-cols-2 gap-8">
              
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Get In Touch</h3>
                <div className="space-y-3">
                  <p><strong>Email:</strong> sankarbhavani486@gmail.com</p>
                  <p><strong>Phone:</strong> +91 9790896599</p>
                  <p><strong>Location:</strong> Chennai, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Send Message</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-sky-500 text-white py-3 rounded-md font-semibold hover:bg-sky-600 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-slate-900 text-gray-300 text-center py-6 mt-12">
          <p>© 2026 Bhavani Sankar M | Portfolio</p>
        </footer>
      </div>
    </div>
  );
};

export default App;