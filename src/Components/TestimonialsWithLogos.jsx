import React from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import { Star, Quote, ChevronLeft, ChevronRight,Clock,ArrowRight,CheckCircle } from 'lucide-react'
import testimonial1 from '../assets/testimonial1.jpg'
import testimonial2 from '../assets/testimonial2.jpg'
import testimonial3 from '../assets/testimonial3.jpg'
import testimonial6 from '../assets/testimonial6.avif'
import { internshipPrograms } from '../data/internshipPrograms'
import { useNavigate } from 'react-router-dom'


const TestimonialsWithLogos = () => {
  // const testimonials = [
  //   {
  //     id: 1,
  //     name: 'John Smith',
  //     role: 'CEO',
  //     companyLogo: testimonial1,
  //     rating: 5,
  //     content: 'Their ERP solutions helped us improve efficiency and gain better control over operations.',
  //   },
  //   {
  //     id: 2,
  //     name: 'Sarah Johnson',
  //     role: 'Operations Director',
  //     companyLogo: testimonial3,
  //     rating: 5,
  //     content: 'A reliable technology partner with deep ERP expertise and excellent delivery.',
  //   },
  //   {
  //     id: 3,
  //     name: 'Michael Chen',
  //     role: 'IT Manager',
  //     companyLogo: testimonial2,
  //     rating: 4,
  //     content: 'Professional team with strong JD Edwards and enterprise system knowledge.',
  //   },
  //   {
  //     id: 4,
  //     name: 'Romero Rodriguez',
  //     role: 'CTO',
  //     companyLogo: testimonial6,
  //     rating: 5,
  //     content: 'They delivered exactly what we needed and continue to support us post go-live.',
  //   }
  // ]

  const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 640 }, items: 2 },
    mobile: { breakpoint: { max: 640, min: 0 }, items: 1 }
  }
const navigate = useNavigate();

  const CustomButtonGroup = ({ next, previous }) => (
    <div className="flex justify-center gap-4 mt-8">
      <button
        onClick={previous}
        className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700" />
      </button>
      <button
        onClick={next}
        className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition"
      >
        <ChevronRight className="w-5 h-5 text-gray-700" />
      </button>
    </div>
  )

  const renderStars = (rating) =>
    Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={16}
        className={
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'fill-gray-300 text-gray-300'
        }
      />
    ))

  return (
    <section className="bg-[#f9fdfb] py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4">
            <Quote className="w-5 h-5 text-emerald-600 mr-2" />
            <span className="text-sm font-semibold text-emerald-600 uppercase">
              Internships
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Look out our internship programs
          </h2>
          <p className="mt-3 text-gray-700 max-w-3xl mx-auto">
            Trusted by enterprises for ERP implementation, integration, and ongoing support.
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          responsive={responsive}
          infinite
          autoPlay
          autoPlaySpeed={2500}
          arrows={false}
          renderButtonGroupOutside
          customButtonGroup={<CustomButtonGroup />}
          itemClass="px-4"
        >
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
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                program.level === "Beginner" ? "bg-green-100 text-green-800" :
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
            <button 
              onClick={() => navigate(`/internshipdetails/${program.id}`)}
              className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 px-4 rounded-xl font-medium hover:bg-yellow-600 hover:shadow-lg transition-all duration-300 group/btn"
            >
              <span>View Program Details</span>
              <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      ))}

        </Carousel>
      </div>
    </section>
  )
}

export default TestimonialsWithLogos
