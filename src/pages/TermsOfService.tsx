import { Card, CardContent } from '../components/ui/card';

export function TermsOfService() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Card className="border-border/50 shadow-lg">
          <CardContent className="p-8 sm:p-12">
            <h1 className="text-4xl font-bold mb-8 text-center">Terms of Service</h1>

            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-2">SmartEdge Web Solutions</h2>
              <p className="text-muted-foreground"><strong>Effective Date:</strong> April 16, 2026</p>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              At SmartEdge Web Solutions, we don't just build websites — we partner with businesses to create functional, high-performing digital experiences. These Terms outline how we work together and what you can expect from us, and what we expect from you.
            </p>

            <p className="text-muted-foreground mb-8">
              <em>By engaging our services, you agree to these Terms.</em>
            </p>

            <hr className="border-border my-12" />

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">1. Scope of Work</h2>
              <p className="text-muted-foreground mb-4">
                Every project we take on is guided by a clearly defined scope. This includes the agreed deliverables, timelines, and pricing discussed before the project begins.
              </p>
              <p className="text-muted-foreground">
                Any requests outside the agreed scope — whether additional pages, features, or revisions — may require a revised timeline and additional cost. We always communicate this before proceeding.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">2. Getting Started</h2>
              <p className="text-muted-foreground mb-4">
                To begin a project, we typically require:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>A confirmed agreement on scope and pricing</li>
                <li>An initial deposit</li>
              </ul>
              <p className="text-muted-foreground">
                Work begins once both are in place. Project timelines are calculated from the point we receive all required materials from you.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">3. Your Role in the Process</h2>
              <p className="text-muted-foreground mb-4">
                Our best work happens when there's collaboration.
              </p>
              <p className="text-muted-foreground mb-4">
                As a client, you agree to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Provide content, feedback, and approvals in a timely manner</li>
                <li>Ensure that all materials shared (text, images, logos) are legally yours to use</li>
                <li>Communicate clearly and promptly during the project</li>
              </ul>
              <p className="text-muted-foreground">
                Delays in communication or content submission may affect delivery timelines.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">4. Payments</h2>
              <p className="text-muted-foreground mb-4">
                Our pricing reflects the time, expertise, and strategy invested into your project.
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>A deposit is required before work begins</li>
                <li>Remaining balance is due before final delivery or launch</li>
                <li>Payments made are generally non-refundable, as time and resources are allocated specifically to your project</li>
              </ul>
              <p className="text-muted-foreground">
                If a project is paused or abandoned, charges will apply for work completed up to that point.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">5. Revisions & Feedback</h2>
              <p className="text-muted-foreground mb-4">
                We build with intention — not endless trial and error.
              </p>
              <p className="text-muted-foreground mb-4">
                Each project includes a reasonable number of revisions to refine the outcome. Additional revisions beyond what was agreed may attract extra charges.
              </p>
              <p className="text-muted-foreground">
                Clear, consolidated feedback helps us deliver better results, faster.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">6. Ownership & Usage</h2>
              <p className="text-muted-foreground mb-4">
                Until full payment is made, all work remains the property of SmartEdge Web Solutions.
              </p>
              <p className="text-muted-foreground mb-4">
                Once payment is completed:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>You receive rights to the final approved deliverables</li>
                <li>We retain the right to showcase the work in our portfolio, unless otherwise agreed</li>
              </ul>
              <p className="text-muted-foreground">
                Any unused concepts or drafts remain our intellectual property.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">7. Third-Party Tools & Services</h2>
              <p className="text-muted-foreground mb-4">
                Modern websites rely on third-party tools — such as hosting providers, plugins, and integrations.
              </p>
              <p className="text-muted-foreground mb-4">
                While we carefully select reliable tools, we do not control these platforms. As such, we are not responsible for:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Downtime or service interruptions</li>
                <li>Changes in third-party pricing or policies</li>
                <li>Issues arising from external providers</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">8. Project Timelines</h2>
              <p className="text-muted-foreground mb-4">
                We take deadlines seriously, and we expect the same from our clients.
              </p>
              <p className="text-muted-foreground mb-4">
                Timelines provided are estimates based on:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Project scope</li>
                <li>Client responsiveness</li>
                <li>Availability of content</li>
              </ul>
              <p className="text-muted-foreground">
                Unexpected delays — especially from delayed feedback or content — may extend delivery dates.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">9. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-4">
                We are committed to delivering quality work. However, SmartEdge Web Solutions will not be held liable for:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Indirect or consequential losses</li>
                <li>Loss of revenue, data, or business opportunities</li>
                <li>Issues resulting from misuse of the final product</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">10. Termination</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to pause or terminate a project if:
              </p>
              <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-2">
                <li>Agreed terms are violated</li>
                <li>Payments are delayed</li>
                <li>Communication breaks down significantly</li>
              </ul>
              <p className="text-muted-foreground">
                Clients may also choose to terminate a project. In such cases, payment will be required for all work completed up to that point.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">11. Confidentiality</h2>
              <p className="text-muted-foreground">
                We treat your business information with respect and discretion. Any sensitive information shared with us will not be disclosed to third parties, except where required by law.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">12. Updates to These Terms</h2>
              <p className="text-muted-foreground">
                As our business evolves, these Terms may be updated to reflect how we work. The latest version will always be available on our platform.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">13. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms are governed by the laws of the Federal Republic of Nigeria.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">14. Contact</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions or need clarification, we're always open to a conversation:
              </p>
              <div className="bg-muted/50 p-6 rounded-lg">
                <p className="text-muted-foreground mb-1">
                  <strong>Email:</strong> <a href="mailto:smartedgewebsolutions@gmail.com" className="text-primary hover:underline">smartedgewebsolutions@gmail.com</a>
                </p>
                <p className="text-muted-foreground mb-1">
                  <strong>Phone:</strong> +2348130574089
                </p>
                <p className="text-muted-foreground">
                  <strong>Address:</strong> No 1, Wirthwoth Estate, Arab Road, Kubwa, Abuja, Nigeria
                </p>
              </div>
            </section>

            <div className="text-center mt-12 p-6 bg-primary/5 rounded-lg">
              <p className="text-lg font-medium text-primary">
                Working with SmartEdge Web Solutions means building with clarity, trust, and shared expectations.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}