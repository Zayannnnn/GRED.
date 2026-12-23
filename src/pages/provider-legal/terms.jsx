import { createRoot } from 'react-dom/client'
import ProviderLegalPage from './ProviderLegalPage.jsx'
import policy from './terms.json'

createRoot(document.getElementById('root')).render(
  <ProviderLegalPage
    title="Provider Terms &amp;"
    highlight="Conditions"
    policy={policy}
    relatedHref="/provider-privacy-policy/"
    relatedLabel="Provider Privacy Policy"
  />,
)
