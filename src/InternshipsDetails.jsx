import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { internshipPrograms } from './data/internshipPrograms';
import { 
  ArrowLeft, Clock, Target, Calendar, CheckCircle, 
  Award, Briefcase, Code, Database, FileCode, Zap, 
  BookOpen, TrendingUp, Globe, Shield, Star, Rocket,
  Layers, Cpu, Building, Code2, Server, Users
} from "lucide-react";

function InternshipsDetails() {
    const { programid } = useParams();
    const navigate = useNavigate();

     useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [programid]);


    const program = internshipPrograms.find(
        (item) => item.id == programid
    )

    if (!program) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-[#d5f8eb] to-white flex items-center justify-center">
                <div className="text-center p-10">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Program Not Found</h2>
                    <p className="text-gray-600 mb-8">The internship program you're looking for doesn't exist.</p>
                    <button
                        onClick={() => navigate('/internships')}
                        className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all"
                    >
                        Browse All Programs
                    </button>
                </div>
            </div>
        );
    }

    // Get appropriate icon for program
    const getProgramIcon = () => {
        switch(program.id) {
            case 'live-project': return <Building className="w-8 h-8" />;
            case 'react': return <Code2 className="w-8 h-8" />;
            case 'node': return <Server className="w-8 h-8" />;
            case 'project_based': return <Layers className="w-8 h-8" />;
            case 'jd_edwards': return <Database className="w-8 h-8" />;
            case 'javascript': return <Code className="w-8 h-8" />;
            default: return <Briefcase className="w-8 h-8" />;
        }
    };

    return (
        <div className="bg-gradient-to-b from-white to-[#f9fdfb]">
            {/* Hero Header */}
            <section className="pt-28 pb-16 relative overflow-hidden bg-gradient-to-r from-[#d5f8eb] to-emerald-50">
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-400/5 rounded-full blur-3xl"></div>
                
                <div className="max-w-6xl mx-auto px-6 relative">
                    <button
                        onClick={() => navigate('/internship')}
                        className="group flex items-center gap-2 text-emerald-700 hover:text-yellow-600 mb-8 transition-colors"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        Back to All Programs
                    </button>

                    <div className="flex flex-col lg:flex-row items-start gap-8">
                        <div className="lg:w-2/3">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm mb-6">
                                <Rocket className="w-4 h-4 text-yellow-600" />
                                <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                    Internship Program Details
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                                {program.title}
                            </h1>

                            <p className="text-xl text-gray-700 leading-relaxed mb-8 max-w-4xl">
                                {program.description}
                            </p>

                            {/* Program Overview */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-5 h-5 text-yellow-600" />
                                        <span className="text-sm font-medium text-gray-700">Duration</span>
                                    </div>
                                    <p className="text-lg font-bold text-emerald-600">{program.duration}</p>
                                </div>

                                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Target className="w-5 h-5 text-yellow-600" />
                                        <span className="text-sm font-medium text-gray-700">Level</span>
                                    </div>
                                    <p className="text-lg font-bold text-emerald-600">{program.level}</p>
                                </div>

                                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Calendar className="w-5 h-5 text-yellow-600" />
                                        <span className="text-sm font-medium text-gray-700">Format</span>
                                    </div>
                                    <p className="text-lg font-bold text-emerald-600">Hands-on</p>
                                </div>

                                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Users className="w-5 h-5 text-yellow-600" />
                                        <span className="text-sm font-medium text-gray-700">Availability</span>
                                    </div>
                                    <p className="text-lg font-bold text-emerald-600">{program.spots}</p>
                                </div>
                            </div>
                        </div>

                        {/* Program Image */}
                        <div className="lg:w-1/3">
                            <div className="relative group">
                                <div className="absolute -inset-3 bg-gradient-to-r from-yellow-400/20 to-emerald-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    className="relative w-full h-64 object-cover rounded-2xl shadow-xl transform group-hover:scale-[1.02] transition-transform duration-500"
                                />
                            </div>

                            {/* Program Icon Badge */}
                            <div className="mt-6 flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                                <div className="w-14 h-14 bg-yellow-50 rounded-xl flex items-center justify-center">
                                    {getProgramIcon()}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Program Type</p>
                                    <p className="text-lg font-bold text-gray-900">{program.title.split(' ')[0]}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Sections */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Program Highlights */}
                            <div className="mb-16">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-yellow-600" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900">Program Highlights</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {program.highlights.map((highlight, index) => (
                                        <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-yellow-300 transition-all shadow-sm">
                                            <div className="flex items-start gap-3">
                                                <span className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-bold">
                                                    {index + 1}
                                                </span>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 mb-2">{highlight}</h3>
                                                    <p className="text-gray-600 text-sm">
                                                        Gain practical experience through structured learning modules and hands-on projects.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Detailed Curriculum */}
                            <div className="mb-16">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                                        <BookOpen className="w-5 h-5 text-yellow-600" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900">Curriculum Structure</h2>
                                </div>

                                <div className="space-y-4">
                                    {program.curriculum.map((item, index) => (
                                        <div key={index} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                                            <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center font-bold">
                                                {index + 1}
                                            </div>
                                            <div className="flex-grow">
                                                <h4 className="font-semibold text-gray-900 mb-2">{item}</h4>
                                                <p className="text-gray-600 text-sm">
                                                    Comprehensive learning module with practical assignments, assessments, and hands-on exercises.
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Learning Outcomes */}
                            <div className="mb-16">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                                        <Award className="w-5 h-5 text-yellow-600" />
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900">Learning Outcomes</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {program.outcomes.map((outcome, index) => (
                                        <div key={index} className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-6 border border-emerald-100 shadow-sm">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                                                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                                                </div>
                                                <h3 className="font-bold text-gray-900">{outcome}</h3>
                                            </div>
                                            <p className="text-gray-600 text-sm">
                                                Achieve industry-recognized outcomes that enhance your career prospects and professional development.
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1 space-y-8">
                            {/* Key Features */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <Star className="w-6 h-6 text-yellow-600" />
                                    <h3 className="text-xl font-bold text-gray-900">Key Features</h3>
                                </div>

                                <ul className="space-y-4">
                                    {program.features.map((feature, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <CheckCircle className="w-3 h-3 text-emerald-600" />
                                            </div>
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Technology Stack */}
                            <div className="bg-gradient-to-br from-white to-[#f9fdfb] rounded-2xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <Cpu className="w-6 h-6 text-yellow-600" />
                                    <h3 className="text-xl font-bold text-gray-900">Technology Stack</h3>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {program.techStack.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium border border-emerald-100"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Prerequisites */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <Shield className="w-6 h-6 text-yellow-600" />
                                    <h3 className="text-xl font-bold text-gray-900">Prerequisites</h3>
                                </div>

                                <ul className="space-y-4">
                                    {program.prerequisites.map((req, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <div className="w-6 h-6 bg-yellow-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <span className="text-xs font-bold text-yellow-600">✓</span>
                                            </div>
                                            <span className="text-gray-700">{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Program Benefits */}
                            <div className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl p-8 shadow-lg border border-emerald-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <TrendingUp className="w-6 h-6 text-yellow-600" />
                                    <h3 className="text-xl font-bold text-gray-900">Program Benefits</h3>
                                </div>

                                <ul className="space-y-3">
                                    {program.benefits.map((benefit, index) => (
                                        <li key={index} className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                                            <span className="text-gray-700">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Summary & Next Steps */}
            <section className="py-20 bg-gradient-to-r from-[#d5f8eb] to-emerald-50">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Program Summary */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm mb-6">
                                <Globe className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                                    Program Summary
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                                Ready to Enhance Your <span className="text-yellow-500">Skills</span>?
                            </h2>

                            <div className="space-y-6">
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    This {program.duration} internship program is designed to provide you with practical, 
                                    industry-relevant experience in {program.title.toLowerCase().includes('react') ? 'modern frontend development' : 
                                    program.title.toLowerCase().includes('node') ? 'backend development' : 
                                    program.title.toLowerCase().includes('javascript') ? 'JavaScript programming' : 
                                    program.title.toLowerCase().includes('jde') ? 'enterprise ERP systems' : 
                                    'real-world project development'}.
                                </p>

                                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                                    <h4 className="font-bold text-gray-900 mb-4">Program Delivery</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3">
                                            <Clock className="w-5 h-5 text-yellow-600" />
                                            <span className="text-gray-700">Flexible scheduling options available</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <Users className="w-5 h-5 text-yellow-600" />
                                            <span className="text-gray-700">Small batch sizes for personalized attention</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <Award className="w-5 h-5 text-yellow-600" />
                                            <span className="text-gray-700">Certificate upon successful completion</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
                                    <BookOpen className="w-6 h-6 text-yellow-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">Get Program Details</h3>
                                    <p className="text-gray-600">Contact us for more information</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4 p-4 bg-[#f9fdfb] rounded-xl">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Users className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Program Coordinator</h4>
                                        <p className="text-gray-600 text-sm">Available Monday to Friday, 9AM - 6PM</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 bg-[#f9fdfb] rounded-xl">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Calendar className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Next Batch Starting</h4>
                                        <p className="text-gray-600 text-sm">Rolling admissions - Contact for dates</p>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-100">
                                    <button
                                        onClick={() => navigate('/contactus')}
                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-semibold text-lg transition-all duration-300 hover:shadow-lg"
                                    >
                                        Contact for Details
                                    </button>
                                    
                                    <p className="text-center text-gray-500 text-sm mt-4">
                                        Interested in this program? Contact our team for detailed information.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Programs */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Explore Other <span className="text-yellow-500">Programs</span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Discover more internship opportunities to enhance your skills and career prospects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {internshipPrograms
                            .filter(p => p.id !== program.id)
                            .slice(0, 3)
                            .map((relatedProgram) => (
                                <div 
                                    key={relatedProgram.id}
                                    onClick={() => navigate(`/internshipdetails/${relatedProgram.id}`)}
                                    className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-yellow-300 transition-all cursor-pointer shadow-sm hover:shadow-xl"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                                            {relatedProgram.duration}
                                        </span>
                                        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                                            {relatedProgram.level}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-yellow-600 transition-colors">
                                        {relatedProgram.title}
                                    </h3>
                                    
                                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                        {relatedProgram.description}
                                    </p>
                                    
                                    <div className="flex items-center text-emerald-600 font-medium text-sm group-hover:text-emerald-700">
                                        View Details
                                        <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default InternshipsDetails;