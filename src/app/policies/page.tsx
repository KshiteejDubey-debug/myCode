export default function PoliciesPage() {
  return (
    <>
      <header className="bg-secondary/50 py-16">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Privacy Policy</h1>
        </div>
      </header>
      <main className="container py-16">
        <div className="prose prose-lg max-w-4xl mx-auto text-foreground">
          <p className="text-muted-foreground">Last updated: July 29, 2024</p>

          <h2>Introduction</h2>
          <p>Avershine ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Avershine.</p>

          <h2>Information We Collect</h2>
          <p>We collect information you provide directly to us when you fill out a contact form, request a sample, or otherwise communicate with us. This information may include:</p>
          <ul>
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>City</li>
            <li>Company/Business name</li>
            <li>Any other information you choose to provide</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your comments, questions, and requests</li>
            <li>Provide customer service and support</li>
            <li>Communicate with you about products, services, and offers</li>
            <li>For internal marketing and demographic studies</li>
          </ul>

          <h2>Sharing of Information</h2>
          <p>We do not sell or rent your personal information to third parties. We may share your information with third-party vendors and service providers that perform services on our behalf, such as sending emails or analyzing data.</p>
          
          <h2>Your Consent</h2>
          <p>By using our site and submitting our forms, you consent to our Privacy Policy.</p>

          <h2>Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes.</p>

          <h2>Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please <a href="/contact">contact us</a>.</p>
        </div>
      </main>
    </>
  );
}
