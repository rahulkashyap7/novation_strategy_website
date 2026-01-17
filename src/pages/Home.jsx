import { Link } from 'react-router-dom'

/**
 * Home Page
 * Main landing page with hero and mission sections
 */
const Home = () => {
  return (
    <div>
      {/* Hero Section with Sidebar */}
      <section className="relative w-full h-screen min-h-[800px] flex items-center overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 z-0" style={{
          background: 'linear-gradient(to bottom, #000000 0%, #1a0a00 25%, #2d1400 40%, #4a1a00 55%, #6b2a00 70%, #8b3a00 82%, #b84a00 90%, #ff6b35 100%)',
        }}>
          {/* City Skyline Silhouette Effect */}
          <div className="absolute inset-0 opacity-40" style={{
            background: `
              linear-gradient(to top, 
                rgba(0,0,0,0.9) 0%,
                rgba(0,0,0,0.8) 30%,
                rgba(0,0,0,0.6) 50%,
                rgba(0,0,0,0.4) 65%,
                transparent 80%
              )
            `,
            clipPath: 'polygon(0 65%, 5% 60%, 10% 70%, 15% 55%, 20% 65%, 25% 50%, 30% 60%, 35% 55%, 40% 65%, 45% 50%, 50% 60%, 55% 55%, 60% 65%, 65% 50%, 70% 60%, 75% 55%, 80% 65%, 85% 60%, 90% 70%, 95% 65%, 100% 70%, 100% 100%, 0% 100%)'
          }}></div>
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          
          {/* Sun/Lens Flare Effect */}
          <div className="absolute bottom-[30%] left-[20%] w-[500px] h-[500px] bg-yellow-300 rounded-full opacity-25 blur-[100px]"></div>
          <div className="absolute bottom-[30%] left-[20%] w-[350px] h-[350px] bg-orange-400 rounded-full opacity-35 blur-[80px]"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-[120rem] mx-auto px-6 lg:px-12 h-full flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full h-full items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 pt-20 lg:pt-24 xl:pt-32">
              {/* Pre-headline with line */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-white"></div>
                <span className="text-white/90 uppercase tracking-[0.2em] text-xs font-medium">
                  Transforming Vision Into Reality
                </span>
              </div>
              
              {/* Main Headline */}
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8 tracking-tight">
                Guiding Ideas From <br />
                <span className="text-white italic">Concept</span> to <span className="text-white">Capital</span>
              </h1>
              
              {/* Description */}
              <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed mb-10 border-l-2 border-white/50 pl-6">
                Novation Strategy is a global strategy firm helping businesses turn ideas into lasting impact. We work at the intersection of law, capital, and innovation.
              </p>
              
              {/* CTA Button */}
              <Link to="/services">
                <button className="group inline-flex items-center justify-center gap-1 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 shadow hover:shadow-lg h-10 bg-white text-black hover:bg-white/90 rounded-none px-8 py-7 text-lg font-medium tracking-wide transition-all duration-300">
                  Explore Our Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </button>
              </Link>
            </div>

            {/* Right Spacer */}
            <div className="lg:col-span-5 h-full relative hidden lg:block">
              <div className="absolute right-12 top-0 bottom-0 w-px bg-white/10"></div>
            </div>
          </div>
        </div>

        {/* Right Sidebar CTA - Lower Right */}
        <div className="absolute bottom-0 right-0 z-20 w-full md:w-[500px] lg:w-[600px] bg-white p-10 md:p-16 shadow-2xl">
          <div className="flex flex-col gap-6">
            <h2 className="font-serif text-3xl md:text-4xl text-black leading-tight">
              Start Your Journey Today
            </h2>
            <p className="text-black/80 text-lg leading-relaxed">
              Connect with our team to explore how we can transform your vision into lasting impact.
            </p>
            <div className="pt-4">
              <Link to="/contact" className="inline-flex items-center text-black font-semibold tracking-wide border-b border-black/30 pb-1 hover:border-black transition-colors group">
                Get In Touch
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are / Our Mission Section */}
      <section className="w-full bg-black py-32 relative">
        <div className="max-w-[120rem] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left Column */}
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <span className="text-white font-bold tracking-widest uppercase text-sm mb-4 block">
                  Who We Are
                </span>
                <h2 className="font-heading text-5xl lg:text-6xl text-white mb-8 leading-tight">
                  Our Mission
                </h2>
                <div className="w-20 h-1 bg-white mb-8"></div>
                <div className="hidden lg:block relative aspect-[4/5] w-full overflow-hidden rounded-sm mt-12">
                  <span className="inline-block relative w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700">
                    <img 
                      className="w-full h-full inset-0 absolute object-cover" 
                      alt="Mission visualization" 
                      src="https://static.wixstatic.com/media/db2e2f_92808043b0b44ec59f62ebfce292bc4e~mv2.png/v1/fill/w_852,h_1066,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/db2e2f_92808043b0b44ec59f62ebfce292bc4e~mv2.png" 
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:w-2/3 flex flex-col gap-16 lg:pt-20">
              {/* Mission Statement */}
              <p className="font-heading text-3xl lg:text-4xl text-white/90 leading-snug">
                "At Novation Strategy, we believe that transformative ideas deserve strategic guidance that bridges vision and execution. Our mission is to empower businesses with the strategic clarity needed to navigate complex landscapes."
              </p>

              {/* Description and List */}
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <p className="font-paragraph text-lg text-white/70 leading-relaxed mb-6">
                    We combine deep expertise in legal frameworks, capital markets, and innovation ecosystems to deliver comprehensive solutions that drive sustainable growth and lasting impact.
                  </p>
                  <ul className="space-y-4 mt-8">
                    <li className="flex items-center gap-3 text-white font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="m9 12 2 2 4-4"></path>
                      </svg>
                      Global Perspective
                    </li>
                    <li className="flex items-center gap-3 text-white font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="m9 12 2 2 4-4"></path>
                      </svg>
                      Strategic Clarity
                    </li>
                    <li className="flex items-center gap-3 text-white font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-white">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="m9 12 2 2 4-4"></path>
                      </svg>
                      Sustainable Growth
                    </li>
                  </ul>
                </div>

                {/* Global Reach Box */}
                <div className="bg-secondary p-8 border border-white/10">
                  <h3 className="font-heading text-2xl mb-4 text-white">Global Reach</h3>
                  <p className="text-white/70 mb-6">
                    Our strategies are not bound by borders. We operate with a global mindset to unlock opportunities everywhere.
                  </p>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-white/20">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
              </div>

              {/* Mobile Image */}
              <div className="lg:hidden relative aspect-video w-full overflow-hidden rounded-sm">
                <span className="inline-block relative w-full h-full object-cover">
                  <img 
                    className="w-full h-full inset-0 absolute object-cover" 
                    alt="Mission visualization" 
                    src="https://static.wixstatic.com/media/db2e2f_93b1104c064d4df892dd2d60d953db27~mv2.png/v1/fill/w_48,h_58,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_auto/db2e2f_93b1104c064d4df892dd2d60d953db27~mv2.png" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%' }}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home