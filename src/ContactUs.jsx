import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Send, Clock, Users, ArrowRight, CheckCircle } from "lucide-react";
import SEO from "./Components/SEO";

const ContactUs = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
    });

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);


    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Basic validation
        if (!formData.fullName || !formData.email || !formData.message) {
            setError('Please fill in all required fields');
            setLoading(false);
            return;
        }

        try {
            // Use your NEW deployment URL here
            const response = await fetch("https://script.google.com/macros/s/AKfycbzQQE5MXbZfOItxoSs8dmFYFPlNecRkryE1ZtI8pnsbrYzR6ElNmsA3xlBgbDc9x4NFGg/exec", {
                method: "POST",
                mode: "no-cors", // Google Apps Script works better with no-cors
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            // With no-cors mode, we can't read the response
            // But the data will still be sent

            // Clear form
            setFormData({
                fullName: '',
                email: '',
                phone: '',
                company: '',
                service: '',
                message: ''
            });

            alert("Message sent successfully! We'll contact you within 24 hours.");

        } catch (error) {
            console.error('Error:', error);
            setError('Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            <SEO
                title="Contact Systems2Cloud (S2C)"
                description="Contact S2C (Systems2Cloud) for cloud migration consulting, ERP solutions, JD Edwards implementation, and digital transformation services."
                keywords="contact S2C, Systems2Cloud contact, cloud consulting contact, ERP support, JDE consultation"
                canonical="/contactus"
            />
            <div className="bg-gradient-to-b from-white to-[#f9fdfb]">
                {/* Enhanced Hero */}
                <section className="relative py-24 overflow-hidden bg-[#d5f8eb] ">
                    {/* Background decorative elements */}
                    <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-700 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-10"></div>
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-emerald-700 rounded-full translate-x-1/3 translate-y-1/3 opacity-10"></div>

                    <div className="relative max-w-6xl mx-auto px-6 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm mb-6">
                            <MessageSquare className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                Get In Touch
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                            Let's <span className="text-yellow-500">Connect</span> & Collaborate
                        </h1>

                        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                            Discuss your ERP and technology needs with our experts. We're here to help
                            transform your business operations with tailored solutions.
                        </p>
                    </div>
                </section>

                {/* Contact Info Cards */}
                <section className="max-w-7xl mx-auto px-6 py-20">
                    {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: <Phone size={30} />,
              title: "Call Us",
              value: "+91 98765 43210",
              description: "Available Monday to Friday, 9AM - 6PM",
              action: "Call Now",
              color: "emerald"
            },
            {
              icon: <Mail size={30} />,
              title: "Email",
              value: "info@yourcompany.com",
              description: "Response within 24 hours",
              action: "Send Email",
              color: "yellow"
            },
            {
              icon: <MapPin size={30} />,
              title: "Our Office",
              value: "Pune, Maharashtra, India",
              description: "Visit our headquarters",
              action: "Get Directions",
              color: "emerald"
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-yellow-300"
            >
              <div className={`w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-xl ${
                item.color === 'yellow' ? 'bg-yellow-50 text-yellow-600' : 'bg-emerald-50 text-emerald-600'
              } group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                {item.title}
              </h3>
              
              <p className="text-gray-700 text-lg font-semibold mb-3 text-center">
                {item.value}
              </p>
              
              <p className="text-gray-600 text-sm text-center mb-6">
                {item.description}
              </p>
              
              <button className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                item.color === 'yellow' 
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}>
                {item.action}
              </button>
            </div>
          ))}
        </div> */}

                    {/* Form Section with Enhanced Design */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        {/* Left Content */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 mb-6">
                                <MessageSquare className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                    Quick Response
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Ready to <span className="text-yellow-500">Transform</span> Your Business?
                            </h2>

                            <p className="text-gray-700 text-lg leading-relaxed mb-8">
                                Whether you're looking for ERP implementation, system integration, or
                                enterprise web solutions, our team is ready to support your goals with
                                expert consultation.
                            </p>

                            {/* Benefits List */}
                            <div className="space-y-6 mb-10">
                                {[
                                    "Enterprise ERP Consulting & Strategy",
                                    "Custom Web & System Integration",
                                    "Dedicated Support & Maintenance",
                                    "Cloud Migration & Optimization",
                                    "Training & Knowledge Transfer"
                                ].map((benefit, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                                        <span className="text-gray-700">{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Stats */}
                            <div className="bg-gradient-to-r from-[#d5f8eb] to-emerald-50 rounded-2xl p-6 border border-emerald-100">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-emerald-600 mb-1">24h</div>
                                        <div className="text-sm text-gray-600">Avg. Response Time</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-yellow-500 mb-1">100+</div>
                                        <div className="text-sm text-gray-600">Projects Delivered</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Contact Form */}
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400/10 to-emerald-400/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="relative bg-white rounded-3xl border border-gray-200 shadow-xl p-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                                        <Send className="w-6 h-6 text-yellow-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">Send Us a Message</h3>
                                        <p className="text-gray-600">We'll get back to you shortly</p>
                                    </div>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {error && (
                                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                                            {error}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                type="email"
                                                placeholder="john@gmail.com"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number *
                                            </label>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Location *
                                            </label>
                                            <input
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                type="text"
                                                placeholder="Your Location"
                                                className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Service Interest *
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                            required
                                        >
                                            <option value="">Select a service</option>
                                            <option value="erp implementation">ERP Implementation</option>
                                            <option value="About Internship">About Internship</option>
                                            <option value="Web development">Web Development</option>
                                            <option value="support and maintenance">Support & Maintenance</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Your Message *
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="4"
                                            placeholder="Tell us about your project requirements..."
                                            className="w-full border border-gray-300 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className={`group w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {loading ? 'Sending...' : 'Submit Enquiry'}
                                        {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                                    </button>

                                    <p className="text-center text-gray-500 text-sm">
                                        By submitting, you agree to our privacy policy. We'll contact you within 24 hours.
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Enhanced Map Section */}
                <section className="py-12 bg-gradient-to-b from-white to-[#f9fdfb]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 mb-6">
                                <MapPin className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                    Visit Us
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                                Our <span className="text-yellow-500">Locations</span>
                            </h2>
                            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                                We are headquartered in Chicago, with a branch office in Aluva. We’d love to meet you in person!
                            </p>
                        </div>

                        <div className="flex justify-center py-8">
                            <div className="grid md:grid-cols-2 gap-12 w-full max-w-4xl">
                                {/* Chicago Card */}
                                <div className="bg-white rounded-2xl p-8 shadow-xl border border-emerald-100 hover:shadow-2xl transition-all duration-300">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                                <MapPin className="w-6 h-6 text-emerald-600" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Head Office</div>
                                                <h3 className="text-xl font-bold text-gray-900">Chicago, USA</h3>
                                            </div>
                                        </div>
                                        <a
                                            href="https://maps.google.com/?q=123+Business+Avenue+Chicago+IL+60601"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1 text-sm whitespace-nowrap"
                                        >
                                            Get Directions
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-gray-700 font-medium">312 E 8rd St</p>
                                        <p className="text-gray-600 text-sm"> chicago, NY-10028</p>
                                        <p className="text-gray-500 text-xs">📍 New York</p>
                                    </div>
                                </div>

                                {/* Aluva Card */}
                                <div className="bg-white rounded-2xl p-8 shadow-xl border border-yellow-100 hover:shadow-2xl transition-all duration-300">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                                                <MapPin className="w-6 h-6 text-yellow-600" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-semibold text-yellow-600 uppercase tracking-wide">Branch Office</div>
                                                <h3 className="text-xl font-bold text-gray-900">Aluva, India</h3>
                                            </div>
                                        </div>
                                        <div className="self-center">
                                            <a
                                                href="https://www.google.com/maps/dir/Best+Bakers+%E0%B4%AC%E0%B5%86%E0%B4%B8%E0%B5%8D%E0%B4%B1%E0%B5%8D%E0%B4%B1%E0%B5%8D+%E0%B4%AC%E0%B5%87%E0%B4%95%E0%B5%8D%E0%B4%95%E0%B5%87%E0%B4%B4%E0%B5%8D%E2%80%8C%E0%B4%B8%E0%B5%8D/Best+Bakers+659,+State+Highway+16,+Periyar+Nagar+Bypass+Junction+Aluva,+Kerala+683101/@10.1108218,76.3499757,21z/data=!4m13!4m12!1m5!1m1!1s0x3b080f264f66ab39:0x24362131e1c49523!2m2!1d76.3501558!2d10.1106954!1m5!1m1!1s0x3b080f264f66ab39:0x24362131e1c49523!2m2!1d76.3501558!2d10.1106954?entry=ttu&g_ep=EgoyMDI2MDEwNy4wIKXMDSoASAFQAw%3D%3D"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-yellow-600 hover:text-yellow-700 font-medium flex items-center gap-1 text-sm whitespace-nowrap"
                                            >
                                                Get Directions
                                                <ArrowRight className="w-4 h-4" />
                                            </a>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-gray-700 font-medium">Near Aluva Metro Station</p>
                                        <p className="text-gray-600 text-sm">Mokkath Building, 3rd Floor, Kochi</p>
                                        <p className="text-gray-500 text-xs">📍 Kerala, India 683101</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative rounded-3xl overflow-hidden shadow border border-gray-200">
                            <iframe
                                title="Google Map"
                                className="w-full h-96"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.203127525768!2d76.34796251538415!3d10.110485215270195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080f264f66ab39%3A0x24362131e1c49523!2sBest%20Bakers!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>

                            {/* Map Overlay Info */}
                            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-6 max-w-sm">
                                <h4 className="text-lg font-bold text-gray-900 mb-2">Aluva Office</h4>
                                <p className="text-gray-600 mb-3">
                                    Aluva , Metrostation<br />
                                    Kochi, India
                                </p>
                                <p className="text-sm text-gray-500">
                                    <Clock className="inline w-4 h-4 mr-1" />
                                    Mon-Fri: 9AM - 6PM
                                </p>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                                <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <Clock className="w-6 h-6 text-yellow-600" />
                                </div>
                                <h4 className="font-bold text-gray-900 mb-2">Working Hours</h4>
                                <p className="text-gray-600">Monday - Friday<br />9:00 AM - 6:00 PM IST</p>
                            </div>

                            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <Users className="w-6 h-6 text-emerald-600" />
                                </div>
                                <h4 className="font-bold text-gray-900 mb-2">Meet Our Team</h4>
                                <p className="text-gray-600">Schedule a meeting with our ERP experts</p>
                            </div>

                            <div className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                                <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <MessageSquare className="w-6 h-6 text-yellow-600" />
                                </div>
                                <h4 className="font-bold text-gray-900 mb-2">Quick Support</h4>
                                <p className="text-gray-600">24/7 support for existing clients</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default ContactUs;