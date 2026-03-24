import React, { useEffect } from 'react';
import {
  Users, Target, Globe, Briefcase,
  Clock, TrendingUp, Shield, CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import teamImage from './assets/Meeting1.jpg';
import officeImage from './assets/Meeting2.jpg';
import SEO from './Components/SEO';

function AboutUs() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <SEO  
        title="About Systems2Cloud (S2C)"
        description="Learn about S2C (Systems2Cloud) - our mission, team, and approach to cloud migration,JDE Development and ERP transformation."
        canonical="/aboutus"
      />


      <div className="bg-white">
        {/* Clean Hero */}
        <section className="pt-32 pb-10 bg-[#d5f8eb] relative overflow-hidden">
                              <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-700 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-10"></div>
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-emerald-700 rounded-full translate-x-1/3 translate-y-1/3 opacity-10"></div>

          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
               <span className='text-yellow-500'>About</span>  Our Company
              </h1>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We are a technology solutions provider specializing in enterprise software,
                ERP implementation, and digital transformation for businesses.
              </p>
            </div>

            {/* Simple Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">10+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">30+</div>
                <div className="text-sm text-gray-600">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
                <div className="text-sm text-gray-600">Enterprise Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600 mb-2">99%</div>
                <div className="text-sm text-gray-600">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Who We Are</h2>
                <div className="space-y-6">
                  <p className="text-gray-600 leading-relaxed">
                    Founded with a commitment to delivering reliable technology solutions,
                    we help businesses streamline operations and achieve digital transformation.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Our team combines technical expertise with business understanding to
                    provide solutions that address real business challenges and drive growth.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    We believe in building long-term partnerships with our clients,
                    working collaboratively to achieve sustainable success.
                  </p>
                </div>
              </div>

              <div>
                <img
                  src={teamImage}
                  alt="Our Team"
                  className="rounded-2xl shadow-lg w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Expertise
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We specialize in delivering comprehensive technology solutions for modern businesses.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">ERP Solutions</h3>
                <p className="text-sm text-gray-600">Enterprise resource planning implementation and customization</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Custom Development</h3>
                <p className="text-sm text-gray-600">Bespoke software solutions tailored to business needs</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">System Integration</h3>
                <p className="text-sm text-gray-600">Seamless integration of business systems and applications</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">Digital Transformation</h3>
                <p className="text-sm text-gray-600">Modernizing business processes and technology infrastructure</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Why Work With Us
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                We bring together experience, expertise, and a client-focused approach.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Experienced Team</h3>
                    <p className="text-gray-600 text-sm">Certified professionals with industry knowledge</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  Our team brings together technical expertise and business understanding
                  to deliver solutions that work.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Reliable Solutions</h3>
                    <p className="text-gray-600 text-sm">Stable and secure technology implementations</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  We focus on delivering robust, secure, and scalable solutions that businesses can depend on.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Timely Delivery</h3>
                    <p className="text-gray-600 text-sm">Projects completed on schedule</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  We follow structured methodologies to ensure projects are delivered
                  on time and meet quality standards.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Ongoing Support</h3>
                    <p className="text-gray-600 text-sm">Continuous maintenance and assistance</p>
                  </div>
                </div>
                <p className="text-gray-600">
                  We provide comprehensive support to ensure your systems continue to
                  perform optimally after implementation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <img
                  src={officeImage}
                  alt="Our Approach"
                  className="rounded-2xl shadow-lg w-full h-auto"
                />
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">How We Work</h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-emerald-600 font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Discovery</h4>
                      <p className="text-gray-600">Understanding your business needs and objectives</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-emerald-600 font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Planning</h4>
                      <p className="text-gray-600">Designing tailored solutions and implementation roadmap</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-emerald-600 font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Implementation</h4>
                      <p className="text-gray-600">Executing the solution with precision and care</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-emerald-600 font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">Support</h4>
                      <p className="text-gray-600">Providing ongoing maintenance and optimization</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple CTA */}
        <section className="py-20 bg-emerald-50">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Let's Work Together
            </h2>

            <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
              Contact us to discuss how we can help your business with technology solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/contactus')}
                className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition-colors"
              >
                Contact Us
              </button>
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 rounded-lg font-semibold transition-colors"
              >
                View Services
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}



export default AboutUs;