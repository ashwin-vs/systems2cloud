import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#0f2f2a] text-gray-300">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Systems2Cloud
          </h3>
          <p className="text-sm leading-relaxed">
            We deliver reliable ERP, digital transformation, and IT solutions
            that help businesses scale efficiently and securely.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-emerald-400 cursor-pointer"><Link to="/">Home</Link></li>
            <li className="hover:text-emerald-400 cursor-pointer"><Link to="/aboutus">About Us</Link></li>
            <li className="hover:text-emerald-400 cursor-pointer"><Link to="/internship">Internship</Link></li>
            <li className="hover:text-emerald-400 cursor-pointer"><Link to="/contactus">ContactUs</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Our Services
          </h4>
          <ul className="space-y-2 text-sm">
            <li >NetSuite Cloud ERP</li>
            <li >JD Edwards Implimentation</li>
            <li >ERP Customization and support</li>
            <li>Support & Maintenance</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-emerald-400" />
              <span>Kochi, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-emerald-400" />
              <span>+91 97473 27569</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-emerald-400" />
              <span>info@systems2cloud.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Systems2Cloud. All rights reserved.
          </p>
          <div className="flex gap-4 mt-3 md:mt-0">
            <span className="hover:text-emerald-400 cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-emerald-400 cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
