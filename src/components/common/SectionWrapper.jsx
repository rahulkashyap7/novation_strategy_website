/**
 * SectionWrapper Component
 * Wrapper component for consistent section spacing and layout
 */
const SectionWrapper = ({ 
  children, 
  className = '',
  bgColor = 'white',
  padding = 'default',
  maxWidth = '7xl'
}) => {
  const paddingStyles = {
    none: 'py-0',
    sm: 'py-12 sm:py-16',
    default: 'py-16 sm:py-20 lg:py-24',
    lg: 'py-20 sm:py-24 lg:py-32',
  }
  
  const bgColors = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-gray-900',
    primary: 'bg-primary-50',
  }
  
  const maxWidthStyles = {
    '7xl': 'max-w-7xl',
    '6xl': 'max-w-6xl',
    '5xl': 'max-w-5xl',
    '4xl': 'max-w-4xl',
    '3xl': 'max-w-3xl',
    '2xl': 'max-w-2xl',
    full: 'max-w-full',
  }
  
  return (
    <section className={`${bgColors[bgColor]} ${paddingStyles[padding]} ${className}`}>
      <div className={`mx-auto ${maxWidthStyles[maxWidth]} px-4 sm:px-6 lg:px-8`}>
        {children}
      </div>
    </section>
  )
}

export default SectionWrapper
