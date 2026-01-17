import SectionWrapper from '../components/common/SectionWrapper'
import Button from '../components/common/Button'
import { Link } from 'react-router-dom'

/**
 * Services Page
 * Services and offerings page
 */
const Services = () => {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white mb-6">
              Our Services
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
              Comprehensive solutions to transform your business and drive lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Services Content */}
      <SectionWrapper bgColor="white" padding="default">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-base font-semibold text-primary-600 uppercase tracking-wide mb-4">
            What We Offer
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gray-900">
            Comprehensive Business Solutions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {[
            {
              name: 'Strategic Planning',
              description: 'Comprehensive strategic planning to align your business goals with actionable roadmaps that drive measurable results.',
            },
            {
              name: 'Innovation Consulting',
              description: 'Expert guidance to help you innovate and stay ahead of the competition with cutting-edge strategies and technologies.',
            },
            {
              name: 'Growth Solutions',
              description: 'Data-driven solutions to accelerate your business growth and maximize ROI through proven methodologies and analytics.',
            },
            {
              name: 'Digital Transformation',
              description: 'Modernize your business processes with digital solutions that enhance efficiency and customer experience.',
            },
            {
              name: 'Market Analysis',
              description: 'Deep insights into market trends and competitive landscapes to inform strategic decision-making.',
            },
            {
              name: 'Performance Optimization',
              description: 'Streamline operations and improve efficiency with targeted optimization strategies and best practices.',
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h4>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper bgColor="primary" padding="default">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-8">
            Let's discuss how we can help you achieve your goals.
          </p>
          <Link to="/contact">
            <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
              Contact Us
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </div>
  )
}

export default Services
