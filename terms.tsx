import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sections = [
  {
    title: "Acceptance of Terms",
    content: [
      "By accessing and using Saim AI services, you agree to be bound by these Terms of Service",
      "If you do not agree to these terms, please do not use our services",
      "These terms apply to all users, including businesses, individuals, and organizations",
      "We reserve the right to modify these terms at any time with notice",
    ],
  },
  {
    title: "Service Description",
    content: [
      "Saim AI provides AI-powered business analysis and planning tools",
      "Our services include business plan generation, market analysis, and strategic insights",
      "We offer both free and premium subscription tiers",
      "Service availability may vary by region and is subject to technical limitations",
    ],
  },
  {
    title: "User Responsibilities",
    content: [
      "Provide accurate and truthful information when using our services",
      "Maintain the security of your account credentials",
      "Use our services in compliance with applicable laws and regulations",
      "Respect intellectual property rights and avoid unauthorized use",
    ],
  },
  {
    title: "Intellectual Property",
    content: [
      "Saim AI retains ownership of all platform technology and algorithms",
      "Users retain ownership of their input data and generated business plans",
      "Our AI models and training data are proprietary and protected",
      "Users grant us license to use their data to improve our services",
    ],
  },
  {
    title: "Limitation of Liability",
    content: [
      "Saim AI provides services 'as is' without warranties of any kind",
      "We are not liable for business decisions made based on our AI recommendations",
      "Our liability is limited to the amount paid for our services",
      "Users are responsible for validating AI-generated content and recommendations",
    ],
  },
  {
    title: "Termination",
    content: [
      "Either party may terminate the service agreement at any time",
      "We reserve the right to suspend accounts for violations of these terms",
      "Upon termination, users may export their data within 30 days",
      "Certain provisions of these terms survive termination",
    ],
  },
]

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">Terms of Service</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed mb-8">
              These Terms of Service govern your use of Saim AI's platform and services. Please read them carefully as
              they contain important information about your rights and obligations.
            </p>
            <div className="text-sm text-muted-foreground">Last updated: December 2024</div>
          </div>
        </section>

        {/* Terms Sections */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            {sections.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">Questions About These Terms?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you have any questions about these Terms of Service or need clarification on any provisions, please
                  contact our legal team:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Email: legal@saim.ai</p>
                  <p>Address: Saim AI Legal Department</p>
                  <p>
                    Website:{" "}
                    <a href="https://saim.ai" className="text-primary hover:underline">
                      https://saim.ai
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Governing Law */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">Governing Law</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service are governed by and construed in accordance with applicable laws. Any disputes
                  arising from these terms or your use of our services will be resolved through binding arbitration or
                  in the appropriate courts. By using our services, you consent to the jurisdiction and venue of such
                  proceedings.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
