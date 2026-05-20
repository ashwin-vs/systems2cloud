// components/ServiceDetails.jsx
import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { servicesData } from './data/servicesData';
import {
    ArrowLeft, CheckCircle, Zap, Award,
    Settings, Cpu, FileText, Users,
    BarChart, Shield, Clock, TrendingUp,
    Building, Cloud, Wrench, Target,
    Layers, Database, Code, Globe
} from 'lucide-react';

function ServiceDetails() {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    // Scroll to top on component mount
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [serviceId]);

    const service = servicesData.find(item => item.id === serviceId);

    if (!service) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-[#d5f8eb] to-white flex items-center justify-center">
                <div className="text-center p-10">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Service Not Found</h2>
                    <p className="text-gray-600 mb-8">The service you're looking for doesn't exist.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    // Get service-specific icon
    const getServiceIcon = () => {
        switch (service.id) {
            case 'netsuite-erp': return <Cloud className="w-8 h-8" />;
            case 'jd-edwards': return <Building className="w-8 h-8" />;
            case 'erp-customization': return <Wrench className="w-8 h-8" />;
            default: return <Settings className="w-8 h-8" />;
        }
    };

    return (
        <div className="bg-gradient-to-b from-white to-[#f9fdfb]">
            {/* Hero Section - Different from internship */}
            <section className="relative pt-12 pb-20 overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-white via-[#d5f8eb]/30 to-emerald-50/20"></div>

                {/* Floating Shapes */}
                <div className="absolute top-20 right-20 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 left-20 w-60 h-60 bg-emerald-400/5 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Content */}
                        <div className="lg:w-1/2">
                            <div className="mb-10">
                                <button
                                    onClick={() => navigate('/')}
                                    className="inline-flex items-center gap-2 text-emerald-700 hover:text-yellow-600 transition-colors group"
                                >
                                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                    <span className="font-medium">Back to Services</span>
                                </button>
                            </div>

                            {/* Service Tag */}
                            {/* <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full mb-8">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            {getServiceIcon()}
          </div>
          <span className="text-sm font-semibold text-emerald-700">{service.category}</span>
        </div> */}

                            {/* Main Title */}
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight">
                                {service.title.split(" ").slice(0, -1).join(" ")}{" "}
                                <span className="text-yellow-500">
                                    {service.title.split(" ").slice(-1)}
                                </span>
                            </h1>

                            {/* Description */}
                            <div className="mb-10">
                                <p className="text-xl text-gray-700 leading-relaxed max-w-2xl">
                                    {service.overview}
                                </p>
                            </div>

                            {/* Quick Stats */}
                            <div className="flex items-center gap-8">
                                <div>
                                    <div className="text-3xl font-bold text-emerald-600">10+</div>
                                    <div className="text-sm text-gray-600">Years Experience</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-yellow-500">100+</div>
                                    <div className="text-sm text-gray-600">Projects Delivered</div>
                                </div>
                                <div>
                                    <div className="text-3xl font-bold text-emerald-600">98%</div>
                                    <div className="text-sm text-gray-600">Success Rate</div>
                                </div>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="lg:w-1/2">
                            <div className="relative">
                                <div className="absolute -inset-6 bg-gradient-to-r from-yellow-400/20 to-emerald-400/10 rounded-[2.5rem] blur-xl"></div>

                                <div className="relative overflow-hidden rounded-2xl shadow-xl">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                                </div>

                                {/* Bottom CTA */}
                                <div className="mt-8">

                                </div>

                            </div>
                            <button
                                onClick={() => {
                                    console.log("clicked");
                                    navigate('/contactus');
                                }}
                                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl"
                            >
                                Schedule a Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions Features */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 mb-6">
                            <Zap className="w-4 h-4 text-emerald-600" />
                            <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                Our Solution Features
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Comprehensive <span className="text-yellow-500">{service.title}</span> Features
                        </h2>
                        <p className="text-gray-600 max-w-3xl mx-auto">
                            We deliver end-to-end solutions with comprehensive features designed to optimize your business operations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {service.features.map((feature, index) => (
                            <div key={index} className="group bg-gradient-to-b from-white to-[#f9fdfb] rounded-2xl p-8 border border-gray-100 hover:border-yellow-300 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-50 to-emerald-50 rounded-xl flex items-center justify-center mb-6">
                                    <Layers className="w-6 h-6 text-yellow-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature}</h3>
                                <p className="text-gray-600">
                                    Complete implementation and ongoing support for seamless integration with your business processes.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Implementation Approach */}
            <section className="py-20 bg-gradient-to-r from-[#d5f8eb]/30 to-emerald-50/30">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white mb-6">
                                <FileText className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                    Our Approach
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                                Structured Implementation <span className="text-yellow-500">Methodology</span>
                            </h2>

                            <div className="space-y-6">
                                {service.process.map((step, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 bg-white border-2 border-emerald-600 text-emerald-600 rounded-full flex items-center justify-center font-bold">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900 mb-2">{step}</h4>
                                            <p className="text-gray-600">
                                                Systematic approach ensuring quality, compliance, and successful delivery.
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Benefits Sidebar */}
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                                    <TrendingUp className="w-6 h-6 text-yellow-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">Business Value</h3>
                                    <p className="text-gray-600">Key benefits you'll achieve</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {service.benefits.map((benefit, index) => (
                                    <div key={index} className="flex items-start gap-3 p-4 bg-[#f9fdfb] rounded-xl">
                                        <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{benefit}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 pt-8 border-t border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4">Technology Expertise</h4>
                                <div className="flex flex-wrap gap-3">
                                    {service.technologies.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deliverables & Support */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 mb-6">
                            <Database className="w-4 h-4 text-yellow-600" />
                            <span className="text-sm font-semibold text-yellow-700 uppercase tracking-wide">
                                Deliverables & Support
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            What You <span className="text-yellow-500">Receive</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {service.deliverables.map((deliverable, index) => (
                            <div key={index} className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-8 border border-emerald-100 hover:border-yellow-300 transition-all">
                                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                                    <BarChart className="w-5 h-5 text-emerald-600" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">{deliverable}</h3>
                                <p className="text-gray-600 text-sm">
                                    Professional documentation and support materials for long-term success.
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="mt-20 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center">
                        <div className="max-w-3xl mx-auto">
                            <h3 className="text-3xl font-bold text-white mb-6">
                                Ready to Transform Your Business with {service.title}?
                            </h3>
                            <p className="text-emerald-100 mb-8 text-lg">
                                Contact our experts for a personalized consultation and discover how our solutions can drive your business growth.
                            </p>
                            <button
                                onClick={() => {
                                    console.log("clicked");
                                    navigate('/contactus');
                                }}
                                className="bg-white text-emerald-700 hover:bg-yellow-50 px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:shadow-2xl"
                            >
                                Schedule a Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Services - Different Styling */}
            <section className="py-20 bg-gradient-to-b from-white to-[#f9fdfb]">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Explore More <span className="text-yellow-500">Solutions</span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Discover our comprehensive suite of enterprise solutions designed for your business success.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicesData
                            .filter(s => s.id !== service.id)
                            .slice(0, 3)
                            .map((relatedService) => (
                                <div
                                    key={relatedService.id}
                                    onClick={() => navigate(`/services/${relatedService.id}`)}
                                    className="group bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-yellow-400 transition-all cursor-pointer shadow-lg hover:shadow-2xl"
                                >
                                    <div className="w-14 h-14 bg-gradient-to-br from-yellow-50 to-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                                        {relatedService.id === 'netsuite-erp' ? <Cloud className="w-6 h-6 text-yellow-600" /> :
                                            relatedService.id === 'jd-edwards' ? <Building className="w-6 h-6 text-yellow-600" /> :
                                                <Wrench className="w-6 h-6 text-yellow-600" />}
                                    </div>

                                    <div className="mb-4">
                                        <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                                            {relatedService.category}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-yellow-600 transition-colors">
                                        {relatedService.title}
                                    </h3>

                                    <p className="text-gray-600 mb-6">
                                        {relatedService.description}
                                    </p>

                                    <div className="flex items-center text-emerald-600 font-semibold group-hover:text-yellow-600">
                                        View Solution Details
                                        <ArrowLeft className="w-4 h-4 ml-2 rotate-180 group-hover:translate-x-2 transition-transform" />
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ServiceDetails;