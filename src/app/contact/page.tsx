import { ContactForm } from '@/components/forms/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Suspense } from 'react';

function ContactFormWrapper() {
  return (
    <Suspense fallback={<div>Loading form...</div>}>
      <ContactForm />
    </Suspense>
  )
}

export default function ContactPage() {
  return (
    <>
      <header className="bg-secondary/50 py-16">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Contact Us</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We're here to help. Reach out for sample requests, distributor inquiries, or any questions.
          </p>
        </div>
      </header>
      <main className="container py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold font-headline mb-6">Send us a message</h2>
            <ContactFormWrapper />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold font-headline">Contact Information</h2>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Our Office</h3>
                  <p>123 Hygiene Lane, Clean City, Mumbai, 400001, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Email Us</h3>
                  <p>contact@avershine.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <p>+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
