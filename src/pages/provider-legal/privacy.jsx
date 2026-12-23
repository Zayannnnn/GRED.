import { createRoot } from 'react-dom/client'
import ProviderLegalPage from './ProviderLegalPage.jsx'
import policy from './privacy.json'

createRoot(document.getElementById('root')).render(
  <ProviderLegalPage
    title="Provider Privacy"
    highlight="Policy"
    policy={policy}
    relatedHref="/provider-terms-of-service/"
    relatedLabel="Provider Terms &amp; Conditions"
  />,
)
