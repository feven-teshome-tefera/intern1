'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'

const services = [
  {
    icon: Shield,
    title: 'Regulatory Representation',
    description:
      'Expert representation before government agencies and regulatory bodies to ensure compliance and smooth operations.',
    accent: 'Agency coordination',
  },
  {
    icon: Briefcase,
    title: 'Registration Management',
    description:
      'Comprehensive support for business registration and documentation with local authorities.',
    accent: 'Documentation flow',
  },
  {
    icon: Users,
    title: 'Company Establishment Support',
    description:
      'End-to-end guidance for establishing new companies and navigating the formation process.',
    accent: 'Launch support',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance Support',
    description: 'Ongoing compliance management and assistance with regulatory requirements.',
    accent: 'Risk reduction',
  },
  {
    icon: TrendingUp,
    title: 'Marketing Support',
    description: 'Strategic marketing guidance to help your business reach target audiences effectively.',
    accent: 'Market reach',
  },
  {
    icon: BarChart3,
    title: 'Sales Channel Tracking',
    description: 'Analysis and monitoring of your sales channels for optimized market performance.',
    accent: 'Performance visibility',
  },
  {
    icon: Lightbulb,
    title: 'Business Advisory Support',
    description: 'Professional consulting and strategic guidance for business growth and decision-making.',
    accent: 'Strategic planning',
  },
]

const reasons = [
  {
    title: 'Local Market Knowledge',
    description: 'Deep understanding of Ethiopian business environment and regulatory landscape.',
  },
  {
    title: 'Professional Business Support',
    description: 'Experienced team providing reliable and expert business consultation services.',
  },
  {
    title: 'Reliable Communication',
    description: 'Responsive and transparent communication throughout every engagement.',
  },
  {
    title: 'End-to-End Guidance',
    description: 'Complete support from initial consultation through implementation and beyond.',
  },
]

const quickStats = [
  { label: 'Regulatory support', value: '7 core services' },
  { label: 'Location', value: 'Addis Ababa, Ethiopia' },
  { label: 'Client style', value: 'Local + international' },
]

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Us' },
]

export function InteractiveHome() {
  const [activeService, setActiveService] = useState(0)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const featuredService = services[activeService]
  const FeaturedIcon = featuredService.icon

  return (
    <div className="min-h-screen bg-background selection:bg-primary/15 selection:text-foreground">
      <header className="sticky top-0 z-50 border-b border-white/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary/70">Agrocore</p>
              <span className="text-lg font-bold text-foreground">Solutions PLC</span>
            </div>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </nav>
            <Button size="sm" className="rounded-full px-5 shadow-lg shadow-primary/20" asChild>
              <a href="#contact">Contact</a>
            </Button>
          </div>
          <button
            type="button"
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((open) => !open)}
            className="mobile-nav-toggle md:hidden"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <div className={`mobile-nav-shell md:hidden ${mobileNavOpen ? 'mobile-nav-shell-open' : ''}`}>
          <nav className="mobile-nav-panel">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileNavOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-3 h-11 rounded-full shadow-lg shadow-primary/20" asChild>
              <a href="#contact" onClick={() => setMobileNavOpen(false)}>
                Contact Us
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <section className="hero-surface relative overflow-hidden py-20 sm:py-28">
        <div className="hero-grid" />
        <div className="hero-spotlight" />
        <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="relative z-10 flex flex-col justify-center">
            <div className="fade-up delay-1 mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-sm font-medium text-foreground shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-primary" />
              Fast-moving business support with local expertise
            </div>
            <h1 className="fade-up delay-2 max-w-3xl text-5xl font-black leading-[0.95] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
              Business support that feels clear, calm, and in motion.
            </h1>
            <p className="fade-up delay-3 mt-6 max-w-2xl text-lg leading-8 text-foreground/72 sm:text-xl">
              Agrocore Solutions PLC helps companies move through registration, compliance, representation, and market
              support with fewer blockers and better visibility.
            </p>
            <div className="fade-up delay-4 mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="group h-12 rounded-full px-7 shadow-lg shadow-primary/20" asChild>
                <a href="#contact">
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-primary/25 bg-white/60 px-7 text-primary hover:bg-white hover:text-primary"
                asChild
              >
                <a href="#services">Explore Services</a>
              </Button>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {quickStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`fade-up glass-panel delay-${index + 4} rounded-2xl px-4 py-4 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">{stat.label}</p>
                  <p className="mt-2 text-sm font-semibold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="float-slow rounded-[2rem] border border-white/60 bg-white/80 p-4 shadow-2xl shadow-primary/10 backdrop-blur-xl">
              <div className="rounded-[1.6rem] bg-gradient-to-br from-primary/[0.08] via-white to-secondary/[0.16] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary/70">Service Pulse</p>
                    <h2 className="mt-2 text-2xl font-bold text-foreground">Interactive spotlight</h2>
                  </div>
                  <div className="signal-pill">
                    <span className="signal-dot" />
                    Active
                  </div>
                </div>

                <div className="rounded-[1.5rem] bg-foreground px-6 py-6 text-white">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
                        Current focus
                      </p>
                      <h3 className="mt-3 text-2xl font-bold">{featuredService.title}</h3>
                    </div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                      <FeaturedIcon className="h-7 w-7 text-secondary" />
                    </div>
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">{featuredService.description}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                      {featuredService.accent}
                    </span>
                    <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                      Guided process
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {services.slice(0, 4).map((service, index) => {
                    const Icon = service.icon
                    const isActive = activeService === index

                    return (
                      <button
                        key={service.title}
                        type="button"
                        onMouseEnter={() => setActiveService(index)}
                        onFocus={() => setActiveService(index)}
                        onClick={() => setActiveService(index)}
                        className={`service-chip ${isActive ? 'service-chip-active' : ''}`}
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-semibold text-foreground">{service.title}</p>
                          <p className="mt-1 text-xs text-foreground/60">{service.accent}</p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="relative py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <div className="fade-up">
            <p className="section-kicker">About Us</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              Structured guidance for businesses that need momentum.
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground/72">
              Agrocore Solutions PLC is based in Addis Ababa and supports local and international businesses with
              regulatory representation, registration management, company establishment guidance, and market entry
              support.
            </p>
            <p className="mt-5 text-lg leading-8 text-foreground/72">
              The goal is simple: make complex business processes feel more legible, faster to act on, and easier to
              manage confidently.
            </p>
          </div>
          <div className="fade-up delay-2 relative">
            <div className="absolute inset-0 -rotate-3 rounded-[2rem] bg-gradient-to-br from-primary/10 to-secondary/25 blur-xl" />
            <div className="relative rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-2xl shadow-primary/10 backdrop-blur">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="section-kicker">Trusted Partner</p>
                  <h3 className="mt-2 text-2xl font-bold text-foreground">Support that stays responsive</h3>
                </div>
                <div className="pulse-ring">
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {reasons.slice(0, 4).map((reason, index) => (
                  <div key={reason.title} className={`mini-panel delay-${index + 1}`}>
                    <p className="text-sm font-semibold text-foreground">{reason.title}</p>
                    <p className="mt-2 text-sm leading-6 text-foreground/68">{reason.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-secondary/10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center">
            <p className="section-kicker justify-center">Our Services</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              Hover, tap, and explore what Agrocore can handle.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-foreground/72">
              The cards react on hover, and the spotlight above lets visitors browse service categories without leaving
              the page.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon
              const isActive = activeService === index

              return (
                <Card
                  key={service.title}
                  className={`reveal-card group rounded-[1.5rem] border-white/60 bg-white/80 backdrop-blur ${
                    isActive ? 'ring-2 ring-primary/20' : ''
                  }`}
                >
                  <CardHeader>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="icon-plate">
                        <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                      </div>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveService(index)}
                        onFocus={() => setActiveService(index)}
                        onClick={() => setActiveService(index)}
                        className="rounded-full border border-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary transition hover:border-primary/40 hover:bg-primary/5"
                      >
                        Spotlight
                      </button>
                    </div>
                    <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-foreground/72">{service.description}</p>
                    <div className="mt-6 flex items-center justify-between">
                      <span className="text-sm font-semibold text-primary/80">{service.accent}</span>
                      <ArrowRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section id="why-us" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="fade-up text-center">
            <p className="section-kicker justify-center">Why Us</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              Motion in the interface, discipline in the work.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <div key={reason.title} className={`reveal-card rounded-[1.7rem] border border-border/70 bg-card/80 p-8`}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{reason.title}</h3>
                <p className="mt-4 leading-7 text-foreground/72">{reason.description}</p>
                <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-primary/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                    style={{ width: `${72 + index * 7}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(57,140,92,0.14),_transparent_32%),linear-gradient(180deg,rgba(248,251,249,1),rgba(237,247,241,1))] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div className="fade-up">
            <p className="section-kicker">Get In Touch</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
              Ready to move a project forward?
            </h2>
            <div className="mt-10 space-y-7">
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">Company</h3>
                <p className="text-lg font-semibold text-primary">Agrocore Solutions PLC</p>
              </div>
              <div>
                <h3 className="mb-3 flex items-center gap-3 text-lg font-bold text-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  Address
                </h3>
                <p className="leading-7 text-foreground/72">
                  Ledeta Subcity W.05, Hayacti Commercial Center
                  <br />
                  Addis Ababa, Ethiopia
                </p>
              </div>
              <div>
                <h3 className="mb-3 flex items-center gap-3 text-lg font-bold text-foreground">
                  <Users className="h-5 w-5 text-primary" />
                  Contact Person
                </h3>
                <p className="text-foreground/72">
                  <span className="font-semibold text-foreground">Hailu Meka</span>
                  <br />
                  General Manager
                </p>
              </div>
            </div>
          </div>

          <div className="fade-up delay-2 rounded-[2rem] border border-white/70 bg-white/88 p-8 shadow-2xl shadow-primary/10 backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">
              <a href="tel:+251911095672" className="contact-card">
                <Phone className="h-5 w-5 text-primary" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Phone</p>
                <p className="mt-2 text-xl font-bold text-foreground">+251 911 095 672</p>
              </a>
              <a
                href="https://wa.me/251911095672"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <MessageCircle className="h-5 w-5 text-primary" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Chat</p>
                <p className="mt-2 text-xl font-bold text-foreground">WhatsApp / Telegram</p>
              </a>
              <a href="mailto:hailat1999b@gmail.com" className="contact-card sm:col-span-2">
                <Mail className="h-5 w-5 text-primary" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary/70">Email</p>
                <p className="mt-2 text-lg font-bold text-foreground break-all">hailat1999b@gmail.com</p>
              </a>
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="h-12 flex-1 rounded-full shadow-lg shadow-primary/20" asChild>
                <a href="tel:+251911095672">Call Now</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 flex-1 rounded-full border-primary/25 bg-white text-primary hover:bg-primary/5"
                asChild
              >
                <a href="mailto:hailat1999b@gmail.com">Send Email</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-card/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h3 className="text-lg font-bold text-foreground">Agrocore Solutions PLC</h3>
            <p className="mt-3 text-foreground/68">Professional business and regulatory support services in Ethiopia.</p>
          </div>
          <div>
            <p className="font-semibold text-foreground">Addis Ababa, Ethiopia</p>
            <p className="mt-3 text-sm text-foreground/68">Ledeta Subcity W.05, Hayacti Commercial Center</p>
          </div>
          <div>
            <a href="tel:+251911095672" className="block font-semibold text-primary hover:underline">
              +251 911 095 672
            </a>
            <a href="mailto:hailat1999b@gmail.com" className="mt-3 block text-primary hover:underline">
              hailat1999b@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
