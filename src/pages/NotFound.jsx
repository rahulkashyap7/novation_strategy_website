import { Link } from 'react-router-dom'
import SectionWrapper from '../components/common/SectionWrapper'
import Button from '../components/common/Button'

/**
 * NotFound Page (404)
 * Page shown when route is not found
 */
const NotFound = () => {
  return (
    <div className="pt-16 lg:pt-20 min-h-screen flex items-center">
      <SectionWrapper bgColor="white" padding="default">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-9xl font-extrabold text-primary-600 mb-4">404</h1>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or the URL might be incorrect.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/">
              <Button variant="primary" size="lg">
                Go to Homepage
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </SectionWrapper>
    </div>
  )
}

export default NotFound
