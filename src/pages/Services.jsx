import ServicesFlipStack from '../components/sections/ServicesFlipStack.jsx'
import { serviceStack } from '../utils/constants.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function Services() {
  useDocumentTitle('Services')
  return <ServicesFlipStack items={serviceStack} />
}

export default Services
