import { Card, CardContent } from '../components/ui/card';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Card className="border-border/50 shadow-lg">
          <CardContent className="p-8 sm:p-12">
            <h1 className="text-4xl font-bold mb-8 text-center">Privacy Policy</h1>

            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-2">SmartEdge Web Solutions</h2>
              <p className="text-muted-foreground"><strong>Effective Date:</strong> April 16, 2026</p>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              At SmartEdge Web Solutions, we treat your information with the same level of care we would expect for our own. This policy explains what we collect, why we collect it, and how we handle it when you use our website or work with us.
            </p>

            <hr className="border-border my-12" />

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">1. Information We Collect</h2>
              <p className="text-muted-foreground mb-6">
                We only collect information that helps us communicate with you and deliver our services effectively.
              </p>

              <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
              <p className="text-muted-foreground mb-4">
                When you reach out to us or request a service, we may collect:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Your name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Business or project details</li>
              </ul>

              <h3 className="text-xl font-semibold mb-4">Technical Information</h3>
              <p className="text-muted-foreground mb-4">
                When you visit our website, some basic data may be collected automatically, such as:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>IP address</li>
                <li>Browser and device type</li>
                <li>Pages visited and time spent on the site</li>
              </ul>
              <p className="text-muted-foreground">
                This helps us understand how people use our site so we can keep improving it.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                Your information is used to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Respond to your messages or inquiries</li>
                <li>Deliver the services you requested</li>
                <li>Improve the performance and usability of our website</li>
                <li>Keep communication clear throughout your project</li>
              </ul>
              <p className="text-muted-foreground">
                We don't collect unnecessary data, and we don't use your information for anything unrelated to your interaction with us.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">3. How Your Information Is Shared</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell or trade your personal information—simple as that.
              </p>
              <p className="text-muted-foreground mb-4">
                In limited cases, your information may be shared with trusted third-party tools (such as hosting or communication platforms) strictly to help us run our services efficiently. These providers are expected to handle your data responsibly.
              </p>
              <p className="text-muted-foreground">
                We may also disclose information if required to do so by law.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">4. Data Protection</h2>
              <p className="text-muted-foreground">
                We take practical steps to protect your information from unauthorized access, loss, or misuse. While no system can guarantee absolute security, we use up-to-date tools and practices to keep your data safe.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">5. Cookies</h2>
              <p className="text-muted-foreground">
                Our website may use cookies to improve your browsing experience and understand how visitors interact with the site.
              </p>
              <p className="text-muted-foreground mt-4">
                If you prefer, you can adjust your browser settings to disable cookies.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">6. Your Control</h2>
              <p className="text-muted-foreground mb-4">
                You remain in control of your information. You can:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Request access to the data we hold about you</li>
                <li>Ask for corrections or deletion</li>
                <li>Withdraw consent at any time</li>
              </ul>
              <p className="text-muted-foreground">
                Just reach out, and we'll respond promptly.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">7. External Links</h2>
              <p className="text-muted-foreground">
                Our website may include links to third-party websites. Once you leave our site, we're not responsible for how those platforms manage your data.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">8. Updates to This Policy</h2>
              <p className="text-muted-foreground">
                From time to time, we may update this policy to reflect changes in our services or legal requirements. When we do, the updated date will be reflected at the top of this page.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">9. Contact</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions or concerns about this policy, you can reach us directly:
              </p>
              <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-semibold mb-2">SmartEdge Web Solutions</h3>
                <p className="text-muted-foreground mb-1">
                  Email: <a href="mailto:smartedgewebsolution@gmail.com" className="text-primary hover:underline">smartedgewebsolution@gmail.com</a>
                </p>
                <p className="text-muted-foreground">
                  Phone: +2348130574089
                </p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}