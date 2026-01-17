import SectionWrapper from '../components/common/SectionWrapper'
import Button from '../components/common/Button'
import { Link } from 'react-router-dom'

/**
 * About Page
 * Information about the company, team, and values
 */
const About = () => {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              About Novation Strategy
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed">
              We're dedicated to helping businesses achieve their full potential through innovative strategies and expert guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <SectionWrapper bgColor="white" padding="default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-base font-semibold text-primary-600 uppercase tracking-wide mb-4">
              Our Mission
            </h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Empowering Businesses Through Innovation
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Novation Strategy, we believe that every business has the potential to achieve extraordinary success. Our mission is to provide strategic guidance, innovative solutions, and expert support that transforms challenges into opportunities.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We combine deep industry expertise with cutting-edge methodologies to deliver results that drive sustainable growth and long-term value for our clients.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-2xl"></div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values Section */}
      <SectionWrapper bgColor="gray" padding="default">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-base font-semibold text-primary-600 uppercase tracking-wide mb-4">
            Our Values
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            What Drives Us
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: 'Innovation',
              description: 'We embrace new ideas and technologies to stay ahead of the curve and deliver cutting-edge solutions.',
            },
            {
              title: 'Integrity',
              description: 'We conduct business with honesty, transparency, and ethical practices in everything we do.',
            },
            {
              title: 'Excellence',
              description: 'We strive for the highest standards in our work, ensuring quality and precision in every project.',
            },
            {
              title: 'Partnership',
              description: 'We build lasting relationships with our clients, working collaboratively to achieve shared success.',
            },
          ].map((value, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper bgColor="white" padding="default">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-base font-semibold text-primary-600 uppercase tracking-wide mb-4">
            Our Team
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet the Experts
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our diverse team of professionals brings together years of experience and expertise to deliver exceptional results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {[
            {
              name: 'John Smith',
              role: 'CEO & Founder',
              bio: 'With over 20 years of experience in strategic consulting, John leads our team with vision and expertise.',
            },
            {
              name: 'Maria Garcia',
              role: 'Chief Strategy Officer',
              bio: 'Maria specializes in digital transformation and has helped hundreds of companies modernize their operations.',
            },
            {
              name: 'David Kim',
              role: 'Head of Innovation',
              bio: 'David brings cutting-edge thinking and innovative solutions to every project, driving breakthrough results.',
            },
          ].map((member, index) => (
            <div
              key={index}
              className="text-center"
            >
              <div className="aspect-square w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg"></div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
              <p className="text-primary-600 font-medium mb-4">{member.role}</p>
              <p className="text-gray-600 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Stats Section */}
      <SectionWrapper bgColor="primary" padding="default">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center">
          {[
            { number: '500+', label: 'Projects Completed' },
            { number: '200+', label: 'Happy Clients' },
            { number: '15+', label: 'Years Experience' },
            { number: '98%', label: 'Client Satisfaction' },
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-primary-100">{stat.label}</div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper bgColor="white" padding="default">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's discuss how we can help transform your business and achieve your goals.
          </p>
          <Link to="/contact">
            <Button variant="primary" size="lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </SectionWrapper>
    </div>
  )
}

export default About
