export default function FooterLegalLinks() {
  return (
    <nav className="footer-bottom-links" aria-label="Legal" style={{ flexWrap: 'wrap' }}>
      <a href="/terms-of-service/" id="footer-link-tos">Terms of Service</a>
      <a href="/privacy-policy/" id="footer-link-privacy">Privacy Policy</a>
      <a href="/provider-terms-of-service/">Provider Terms &amp; Conditions</a>
      <a href="/provider-privacy-policy/">Provider Privacy Policy</a>
      <a href="/delete-data/" id="footer-link-delete-data">Delete Account Data</a>
    </nav>
  )
}
