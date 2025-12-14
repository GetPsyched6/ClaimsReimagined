import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  ArrowRight, Zap, Shield, Users, Clock, BarChart3, 
  CheckCircle, Star, Package, RefreshCw, Layers, Target
} from 'lucide-react'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'

const features = [
  {
    icon: Users,
    title: 'Customer Experience',
    description: 'File claims in 2 clicks. Proactive alerts when we detect issues. Real-time status tracking with full transparency.'
  },
  {
    icon: Zap,
    title: 'Admin Automation',
    description: 'AI-powered triage, decision support, and investigation playbooks. Process claims 3x faster with smart workflows.'
  },
  {
    icon: RefreshCw,
    title: 'Evolution Engine',
    description: 'Turn every claim into operational improvement. Identify hotspots, track root causes, and measure impact.'
  }
]

const howItWorks = [
  { step: '01', title: 'Detect', description: 'System monitors shipments 24/7, flagging anomalies before customers even notice.' },
  { step: '02', title: 'Resolve', description: 'AI-assisted investigation with smart playbooks guides adjusters to fast, fair decisions.' },
  { step: '03', title: 'Learn', description: 'Root cause analysis feeds the Evolution Engine to prevent future issues.' },
  { step: '04', title: 'Improve', description: 'Track improvement actions from insight to impact with measurable outcomes.' },
]

const testimonials = [
  {
    quote: "ClaimsIQ reduced our average resolution time from 14 days to just 3. Our customers have never been happier.",
    author: "Sarah Chen",
    role: "VP Operations",
    company: "FastShip Logistics",
    avatar: "/mock-images/testimonials/testimonial-1.jpg"
  },
  {
    quote: "The Evolution Engine helped us identify a packaging issue that was costing us $2M annually. Fixed in 3 weeks.",
    author: "Marcus Johnson",
    role: "Head of Quality",
    company: "MegaFreight Inc",
    avatar: "/mock-images/testimonials/testimonial-2.jpg"
  },
  {
    quote: "Finally, a claims system that feels like it was built in 2025. Clean, fast, and actually useful.",
    author: "Emily Rodriguez",
    role: "Customer Success Lead",
    company: "ExpressDelivery Co",
    avatar: "/mock-images/testimonials/testimonial-3.jpg"
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$999',
    period: '/month',
    description: 'For growing logistics companies',
    features: ['Up to 10,000 shipments/mo', 'Customer portal', 'Basic analytics', 'Email support']
  },
  {
    name: 'Professional',
    price: '$2,499',
    period: '/month',
    description: 'For established operations',
    features: ['Up to 100,000 shipments/mo', 'All portals', 'Advanced analytics', 'Evolution Engine', 'Priority support'],
    featured: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For industry leaders',
    features: ['Unlimited shipments', 'Custom integrations', 'Dedicated success team', 'SLA guarantees', 'On-premise option']
  }
]

export function HomePage() {
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -right-1/4 h-[800px] w-[800px] rounded-full bg-gradient-to-br from-primary-400/20 to-primary-600/10 blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-1/2 -left-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-accent-400/20 to-accent-600/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/4 left-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-r from-purple-400/10 to-pink-400/10 blur-3xl animate-float" />
        </div>

        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/50 px-4 py-2 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-300 mb-8 backdrop-blur-sm">
            <Zap className="h-4 w-4" />
            Reimagined for the modern logistics stack
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-surface-900 dark:text-white sm:text-7xl lg:text-8xl">
            Reimagined Claims.
            <br />
            <span className="text-gradient">As a Platform.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-surface-600 dark:text-surface-400 sm:text-xl">
            The end-to-end claims platform that turns every dispute into an opportunity for operational excellence. 
            Built for couriers who move fast.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/login">
              <Button size="xl" className="gap-2 group">
                View Demo
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button size="xl" variant="outline" onClick={() => setContactOpen(true)}>
              Contact Sales
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { value: '3x', label: 'Faster resolution' },
              { value: '47%', label: 'Cost reduction' },
              { value: '99.2%', label: 'Customer satisfaction' },
              { value: '< 1hr', label: 'Proactive detection' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-gradient sm:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-14 w-8 rounded-full border-2 border-surface-300 dark:border-surface-600 flex justify-center pt-2">
            <div className="h-3 w-1.5 rounded-full bg-surface-400 dark:bg-surface-500" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">
              Three pillars of modern claims
            </h2>
            <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">
              Everything you need to transform claims from cost center to competitive advantage
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={feature.title} className="group relative overflow-hidden border-2 hover:border-primary-500/50 transition-all duration-300">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-500/5 transition-transform duration-500 group-hover:scale-150" />
                <CardContent className="relative p-8">
                  <div className="mb-6 inline-flex rounded-xl bg-primary-500/10 p-3">
                    <feature.icon className="h-6 w-6 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-surface-600 dark:text-surface-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-surface-50 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">
              From detection to prevention in one seamless flow
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">
            {howItWorks.map((step, index) => (
              <div key={step.step} className="relative">
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent" />
                )}
                <div className="text-6xl font-bold text-primary-500/20 dark:text-primary-500/10">
                  {step.step}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-surface-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-surface-600 dark:text-surface-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-24 bg-surface-900 dark:bg-surface-800">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-400 mb-6">
                <Shield className="h-4 w-4" />
                Enterprise-grade security
              </div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Built for compliance. Designed for trust.
              </h2>
              <p className="mt-4 text-lg text-surface-300">
                Your data security is our top priority. ClaimsIQ is built on a foundation of industry-leading security practices.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'SOC 2 Type II certified',
                  'GDPR & CCPA compliant',
                  'End-to-end encryption',
                  '99.99% uptime SLA',
                  'Role-based access control'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-surface-200">
                    <CheckCircle className="h-5 w-5 text-success-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 p-1">
                <div className="h-full w-full rounded-3xl bg-surface-800 flex items-center justify-center">
                  <Shield className="h-32 w-32 text-primary-500/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">
              Start small, scale infinitely. No hidden fees.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card 
                key={plan.name} 
                className={`relative overflow-hidden ${plan.featured ? 'border-2 border-primary-500 scale-105 shadow-xl' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-medium px-3 py-1 rounded-bl-lg">
                    Most Popular
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-surface-500">{plan.description}</p>
                  <div className="mt-6">
                    <span className="text-4xl font-bold text-surface-900 dark:text-white">{plan.price}</span>
                    <span className="text-surface-500">{plan.period}</span>
                  </div>
                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-sm text-surface-600 dark:text-surface-400">
                        <CheckCircle className="h-4 w-4 text-success-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="mt-8 w-full" 
                    variant={plan.featured ? 'default' : 'outline'}
                    onClick={() => setContactOpen(true)}
                  >
                    Get started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface-50 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">
              Loved by logistics leaders
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="bg-white dark:bg-surface-900">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-warning-400 text-warning-400" />
                    ))}
                  </div>
                  <p className="text-surface-600 dark:text-surface-400 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-12 w-12 overflow-hidden rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-semibold">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.author}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                        }}
                      />
                      <span className="absolute">{testimonial.author.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-surface-900 dark:text-white">{testimonial.author}</p>
                      <p className="text-sm text-surface-500">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to reimagine claims?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Join the logistics companies already transforming their operations with ClaimsIQ
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/login">
              <Button size="xl" variant="secondary" className="gap-2 group">
                Start Demo
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => setContactOpen(true)}>
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-900 py-12 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <img src="/mock-images/logos/logo-icon.svg" alt="ClaimsIQ" className="h-8 w-8" />
              <span className="text-lg font-bold text-white">ClaimsIQ</span>
            </div>
            <p className="text-sm text-surface-400">
              © 2025 ClaimsIQ. All rights reserved. This is a demo application.
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Sales Modal */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Contact Sales</DialogTitle>
            <DialogDescription>
              This is a demo application. In a real product, this would open a contact form or scheduling widget.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 p-4 rounded-lg bg-surface-100 dark:bg-surface-800">
            <p className="text-sm text-surface-600 dark:text-surface-400">
              📧 sales@claimsiq.demo
              <br />
              📞 1-800-CLAIMS-IQ
            </p>
          </div>
          <Button className="mt-4 w-full" onClick={() => setContactOpen(false)}>
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}

