import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Lungi</title>
        <meta name="description" content="Privacy Policy for Lungi - Learn how we handle your data." />
        <link rel="canonical" href="https://lungi.com/privacy" />
      </Helmet>
      
      <div className="min-h-screen bg-cream">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <h1 className="text-4xl md:text-5xl font-display text-indigo font-light mb-12">
            Privacy Policy
          </h1>

          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-display text-indigo mb-4">
                What Data We Collect
              </h2>
              <p className="text-text-black leading-relaxed">
                We collect only your email address when you sign up for updates through our form. 
                That&apos;s it. No browsing history, no tracking cookies, no sneaky analytics. 
                We believe in keeping things minimal—just like a good lungi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-indigo mb-4">
                How We Use Your Data
              </h2>
              <p className="text-text-black leading-relaxed">
                Your email goes straight to our mailing list for updates about lungis—new collections, 
                cultural stories, and the occasional heritage insight. We won&apos;t spam you, sell your 
                email, or use it for anything else. Unsubscribe anytime and we&apos;ll miss you, 
                but we respect your choice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-indigo mb-4">
                Data Storage
              </h2>
              <p className="text-text-black leading-relaxed">
                Your email is stored securely through EmailJS, a trusted third-party service. 
                We don&apos;t run our own servers or databases—keeping your data in fewer places 
                means fewer things can go wrong. EmailJS handles the heavy lifting while we 
                focus on bringing you comfortable, heritage-inspired fashion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-indigo mb-4">
                Contact Us
              </h2>
              <p className="text-text-black leading-relaxed">
                Questions about your data? Concerns about privacy? Just want to chat about lungis? 
                Reach out at{' '}
                <a 
                  href="mailto:hello@lungi.co" 
                  className="text-indigo hover:text-indigo-light underline underline-offset-2"
                >
                  hello@lungi.co
                </a>
                . We read every email and respond as quickly as we can.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-display text-indigo mb-4">
                Updates to This Policy
              </h2>
              <p className="text-text-black leading-relaxed">
                We may update this privacy policy occasionally. When we do, we&apos;ll post the 
                new version here with an updated date. By continuing to use our site, you agree 
                to the latest version. If significant changes happen, we&apos;ll notify you via email.
              </p>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-indigo border-opacity-20">
            <p className="text-text-muted text-sm">
              Last updated: {currentDate}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
