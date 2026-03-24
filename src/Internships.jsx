import React, { useEffect } from "react";
import { Clock, Briefcase, Code, Database, FileCode, ArrowRight, Star, Calendar, Users, Target } from "lucide-react";
import hero from './assets/hero background image.webp';

import { internshipPrograms } from './data/internshipPrograms';
import { Link, useNavigate } from "react-router-dom";
import SEO from "./Components/SEO";


function Internships() {

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <SEO
        title="Internship Program | Systems2Cloud (S2C)"
        description="Join our S2C internship program. Gain hands-on experience in cloud migration, ERP solutions, and digital transformation at Systems2Cloud."
        keywords="S2C internship, cloud internship, ERP internship, Systems2Cloud internship, tech internship, cloud migration training"
        canonical="/internship"
      />

      {/* Enhanced Header with gradient overlay */}
      <section
        className="pt-28 pb-20 relative overflow-hidden"
        style={{
          backgroundColor: '#d5f8eb',
          backgroundImage: `linear-gradient(rgba(213, 248, 235, 0.9), rgba(213, 248, 235, 0.95)), url(${hero})`
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-700 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-emerald-700 rounded-full translate-x-1/3 translate-y-1/3 opacity-10"></div>

        <div className="max-w-5xl mx-auto text-center px-6 relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm">
            <Star size={18} className="text-yellow-500" />
            <span className="text-sm font-medium text-gray-700">Industry-Ready Programs</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="text-yellow-500">Internship</span> Programs
          </h1>

          <p className="mt-5 text-gray-700 text-xl leading-relaxed max-w-3xl mx-auto">
            Professionally designed internship programs focused on practical
            exposure, industry standards, and career readiness.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar size={20} className="text-yellow-500" />
              <span className="text-sm font-medium text-emerald-700">Flexible Durations</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Users size={20} className="text-yellow-500" />
              <span className="text-sm font-medium text-emerald-700">1:1 Mentorship</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Target size={20} className="text-yellow-500" />
              <span className="text-sm font-medium text-emerald-700">Project-Based Learning</span>
            </div>
          </div>
        </div>
      </section>

      {/* Internship Cards - Enhanced Design */}
      <section className="py-16 bg-gradient-to-b from-white to-[#f0fdf9]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section subtitle */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose Your <span className="text-yellow-500">Career Path</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select from our specialized internship programs designed to give you real-world experience and industry-relevant skills.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {internshipPrograms.map((program) => (
              <div
                key={program.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-yellow-300 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Image container with overlay */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    src={program.image}
                    alt={program.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                  {/* Duration badge */}
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                      <Clock size={12} />
                      <span>{program.duration}</span>
                    </div>
                  </div>

                  {/* Level badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${program.level === "Beginner" ? "bg-green-100 text-green-800" :
                      program.level === "Intermediate" ? "bg-blue-100 text-blue-800" :
                        "bg-purple-100 text-purple-800"
                      }`}>
                      {program.level}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-50 text-yellow-600 group-hover:bg-yellow-100 transition-colors">
                      {program.icon}
                    </div>

                    {program.spots === "Limited spots" && (
                      <div className="text-xs font-medium text-red-700 bg-red-50 px-2 py-1 rounded">
                        {program.spots}
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {program.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {program.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <button onClick={() => navigate(`/internshipdetails/${program.id}`)} className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 px-4 rounded-xl font-medium hover:bg-yellow-600 hover:shadow-lg transition-all duration-300 group/btn">
                    <span>View Program Details</span>
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-yellow-50 to-[#d5f8eb] p-8 rounded-2xl border border-yellow-100 max-w-3xl mx-auto">
              <div className="text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Not sure which program is right for you?
                </h3>
                <p className="text-gray-700">
                  Book a free consultation with our career advisors to find the best match for your goals.
                </p>
              </div>
              <Link to="/contactus">
                <button className="whitespace-nowrap bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-3 px-8 rounded-xl transition-colors">
                  Schedule a Call
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Internships;