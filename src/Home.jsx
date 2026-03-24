import React, { useEffect } from 'react'
import slider from './assets/banner-4.png'
import hero from './assets/hero background image.webp'
import handshake from './assets/Handshake.jpg'
import Meeting1 from './assets/Meeting1.jpg'
import Meeting2 from './assets/Meeting2.jpg'
import blog from './assets/blog_bg_image.jpg'
import TestimonialsWithLogos from './Components/TestimonialsWithLogos'
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom'
import Counter from "./Components/Counter";
import { slideUpMotion } from "./Hooks/slideUpMotion";
import SEO from './Components/SEO'


function Home() {

    const heroRef = useRef(null);
    const isInView = useInView(heroRef, { once: true, amount: 0.3 });
    const navigate = useNavigate();

    const [sectionRef, sectionVisible] = slideUpMotion();
    const [sectionRef2, sectionVisible2] = slideUpMotion();
    const [sectionRef3, sectionVisible3] = slideUpMotion();
    const [sectionRef4, sectionVisible4] = slideUpMotion();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    return (
        <>
            <SEO
                title="Systems2Cloud Solutions"
                description="S2C (Systems2Cloud) provides complete cloud migration , Erp systems, internship programs, Jd edwards solutions "
                canonical="/"
            />

            <motion.div
                className="bg-emerald-100 bg-cover bg-center bg-no-repeat w-full "
                style={{ backgroundImage: `url(${hero})` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-6 py-8">

                    {/* LEFT CONTENT */}
                    <motion.div
                        className="basis-2/3 mt-5"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p className="text-sm md:text-base font-semibold text-emerald-700 uppercase tracking-wide">
                            ERP • Web • Enterprise Solutions
                        </p>

                        <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            Empowering Businesses with
                            <span className="text-yellow-500"> Smart ERP Systems</span>
                        </h1>

                        <p className="mt-4 text-base md:text-lg text-gray-700 max-w-xl">
                            We specialize in ERP implementation, customization, and integration
                            to streamline operations, improve productivity, and enable
                            data-driven decision making.
                        </p>

                        <ul className="mt-5 space-y-2 text-gray-700">
                            <li className="flex items-center">
                                <span className="text-emerald-600 mr-2">✔</span>
                                ERP Implementation & Support
                            </li>
                            <li className="flex items-center">
                                <span className="text-emerald-600 mr-2">✔</span>
                                Business Process Automation
                            </li>
                            <li className="flex items-center">
                                <span className="text-emerald-600 mr-2">✔</span>
                                System Integration & Reporting
                            </li>
                        </ul>

                        <div className="mt-6 flex flex-wrap gap-4">
                            <Link to="/internship">
                                <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition">
                                    Get Started
                                </button></Link>

                            <button onClick={() =>
                                sectionRef.current?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                })
                            } className="px-6 py-3 border border-emerald-600 text-emerald-700 rounded-lg font-medium hover:bg-emerald-100 transition">
                                Our ERP Services
                            </button>

                        </div>
                    </motion.div>

                    {/* RIGHT IMAGE */}
                    <motion.div
                        className="basis-1/3 mt-8 md:mt-5 flex justify-center"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <img
                            src={slider}
                            alt="ERP Solutions"
                            loading="eager"
                            fetchpriority="high"
                            decoding="async"
                            className="w-full max-w-md object-contain"

                        />
                    </motion.div>

                </div>
            </motion.div>

            {/* About us */}
            <section ref={sectionRef4} className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    <p className={`text-sm font-semibold text-emerald-600 uppercase tracking-wide 
                        transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                    ${sectionVisible4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: "300ms" }} >
                        About Us
                    </p>

                    <h2 className={`mt-2 text-3xl md:text-4xl font-bold text-gray-900 transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                    ${sectionVisible4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: "400ms" }} >
                        Your Trusted ERP & Technology Partner
                    </h2>

                    <p className={`mt-5 text-gray-700 text-sm md:text-base lg:text-lg max-w-4xl mx-auto leading-relaxed transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                    ${sectionVisible4 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: "500ms" }} >
                        We are an IT solutions company focused on delivering reliable ERP systems
                        and enterprise web solutions. Our expertise helps businesses streamline
                        operations, enhance productivity, and achieve sustainable growth through
                        scalable and customized technology solutions.
                    </p>

                </div>
            </section>


            {/* What We Do */}
            <section ref={sectionRef} className="bg-[#f9fdfb] py-16">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Section Heading */}
                    <div className="text-center">
                        <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                            What We Do
                        </p>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
                            Our Core Services
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div
                            onClick={() => navigate('/services/netsuite-erp')}
                            className={`group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer overflow-hidden
    transform transition duration-700
    ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
  `}
                            style={{ transitionDelay: "300ms" }}                        >
                            <div className="overflow-hidden">
                                <img
                                    src={handshake}
                                    alt="NetSuite Cloud ERP"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <p className="text-sm font-semibold text-yellow-500 uppercase">
                                    ERP Implementation
                                </p>
                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    NetSuite Cloud ERP
                                </h3>
                                <p className="mt-3 text-gray-700 text-sm">
                                    End-to-end NetSuite cloud ERP implementation designed to
                                    streamline enterprise operations and improve business visibility.
                                </p>
                                <div className="flex items-center mt-4 text-emerald-600 font-medium group-hover:text-emerald-700 transition-colors">
                                    Learn more →
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div
                            onClick={() => navigate('/services/jd-edwards')}
                            className={`group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer overflow-hidden
                             transform transition duration-700
                            ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                            `}
                            style={{ transitionDelay: "400ms" }}                        >
                            <div className="overflow-hidden">
                                <img
                                    src={Meeting1}
                                    alt="JD Edwards Solutions"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <p className="text-sm font-semibold text-yellow-500 uppercase">
                                    ERP Implementation
                                </p>
                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    JD Edwards Solutions
                                </h3>
                                <p className="mt-3 text-gray-700 text-sm">
                                    Comprehensive JD Edwards ERP implementations with custom
                                    modules, integrations, and business process optimization.
                                </p>
                                <div className="flex items-center mt-4 text-emerald-600 font-medium group-hover:text-emerald-700 transition-colors">
                                    Learn more →
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div
                            onClick={() => navigate('/services/erp-customization')}
                            className={`group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer overflow-hidden
    transform transition duration-700
    ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
  `}
                            style={{ transitionDelay: "500ms" }}                        >
                            <div className="overflow-hidden">
                                <img
                                    src={Meeting2}
                                    alt="ERP Customization & Support"
                                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <p className="text-sm font-semibold text-yellow-500 uppercase">
                                    System Enhancement
                                </p>
                                <h3 className="mt-2 text-xl font-bold text-gray-900">
                                    ERP Customization & Support
                                </h3>
                                <p className="mt-3 text-gray-700 text-sm">
                                    Advanced ERP enhancements, reporting, and performance
                                    optimization to improve system usability and efficiency.
                                </p>
                                <div className="flex items-center mt-4 text-emerald-600 font-medium group-hover:text-emerald-700 transition-colors">
                                    Learn more →
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Why Choose Us */}
            {/* Why Choose Us */}
            <section ref={sectionRef2} className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Section Header */}
                    <div className={`text-center  transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                        style={{ transitionDelay: "150ms" }} >
                        <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                            Why Choose Us
                        </p>
                        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
                            What Sets Us Apart
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                        {/* Card 1 */}
                        <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition 
                           transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}  `}
                            style={{ transitionDelay: "250ms" }}>
                            <h3 className="text-xl font-bold text-gray-900">
                                ERP Expertise
                            </h3>
                            <p className="mt-3 text-gray-700 text-sm">
                                Specialized experience in JD Edwards, NetSuite, and enterprise ERP platforms.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition 
                           transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}  `}
                            style={{ transitionDelay: "350ms" }}>
                            <h3 className="text-xl font-bold text-gray-900">
                                Tailored Solutions
                            </h3>
                            <p className="mt-3 text-gray-700 text-sm">
                                Custom ERP implementations aligned with your business processes.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition 
                           transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}  `}
                            style={{ transitionDelay: "450ms" }}>
                            <h3 className="text-xl font-bold text-gray-900">
                                Reliable Delivery
                            </h3>
                            <p className="mt-3 text-gray-700 text-sm">
                                Proven methodologies ensuring on-time and quality project delivery.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition 
                           transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}  `}
                            style={{ transitionDelay: "550ms" }}>
                            <h3 className="text-xl font-bold text-gray-900">
                                Ongoing Support
                            </h3>
                            <p className="mt-3 text-gray-700 text-sm">
                                24/7 ERP monitoring, support, and continuous system optimization.
                            </p>
                        </div>

                    </div>
                </div>
            </section>




            {/* Stats Section */}
            <section className="bg-[#f9fdfb] py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

                        <div>
                            <h3 className="text-4xl font-bold text-emerald-600">
                                <Counter end={50} suffix="+" />
                            </h3>
                            <p className="mt-2 text-gray-700">Happy Clients</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-emerald-600">
                                <Counter end={30} suffix="+" />
                            </h3>
                            <p className="mt-2 text-gray-700">Projects Completed</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-emerald-600">
                                <Counter end={99.9} suffix="%" />
                            </h3>
                            <p className="mt-2 text-gray-700">Uptime Guarantee</p>
                        </div>

                        <div>
                            <h3 className="text-4xl font-bold text-emerald-600">
                                <Counter end={24} suffix="/7" />
                            </h3>
                            <p className="mt-2 text-gray-700">Support Available</p>
                        </div>

                    </div>
                </div>
            </section>


            {/* Blog / Insight Section */}
            <section ref={sectionRef3}
                className="py-20 bg-no-repeat bg-center bg-cover"
                style={{
                    backgroundImage: `url(${blog})`,
                    backgroundSize: '130%',

                }}
            >
                <div className={`max-w-7xl mx-auto px-6 transition 
                           transition-all cursor-pointer overflow-hidden
                      transform transition duration-700
                     ${sectionVisible3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: "250ms" }}>
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        {/* Left Image with enhanced effect */}
                        <div className="md:w-1/2">
                            <div className="relative group">
                                {/* Glow effect */}
                                <div className="absolute -inset-3 bg-gradient-to-r from-yellow-400/20 to-emerald-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                                {/* Image container */}
                                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                    <img
                                        src={Meeting1}
                                        alt="ERP Insights"
                                        className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {/* Overlay effect */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="md:w-1/2">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 mb-6">
                                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                                <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                                    Insights
                                </p>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                                Driving Business Growth with <span className="text-yellow-500">ERP</span>
                            </h2>

                            <div className="mt-6 space-y-4">
                                <p className="text-gray-700 text-lg leading-relaxed">
                                    Modern ERP systems play a critical role in improving operational
                                    efficiency, visibility, and decision-making. By integrating core
                                    business processes into a unified platform, organizations can
                                    reduce complexity, improve collaboration, and scale confidently
                                    in an evolving digital landscape.
                                </p>

                                <p className="text-gray-700 text-lg leading-relaxed">
                                    Our ERP solutions are designed to align technology with business
                                    strategy, helping enterprises achieve long-term success.
                                </p>
                            </div>

                            <button onClick={() => navigate("/aboutus")} className="mt-8 group flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg">
                                Read Full Article
                                <span className="group-hover:translate-x-2 transition-transform">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>


            {/* testimonial section */}
            <section>
                <TestimonialsWithLogos />
            </section>



        </>
    )
}

export default Home
