'use client'

import Link from 'next/link'

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="hero-pattern pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium border border-teal-200">
                ⚡ Setup Complete in 1 Week
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold font-playfair leading-tight">
              Stop Looking Like a
              <span className="gradient-text"> Hobby</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Get professional email, secure passwords, and complete online presence setup in one week. 
              <strong> $597 flat rate.</strong> Everything handled for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="btn-primary text-white px-8 py-4 rounded-full font-medium text-lg text-center"
              >
                Get Your Setup Now
              </a>
              <a
                href="#pricing"
                onClick={(e) => scrollToSection(e, '#pricing')}
                className="bg-white text-teal-700 px-8 py-4 rounded-full font-medium text-lg border-2 border-teal-700 hover:bg-teal-50 transition text-center"
              >
                View Packages
              </a>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-teal-700">5-7 hrs</p>
                <p className="text-sm text-gray-600">Saved vs DIY</p>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-teal-700">1 Week</p>
                <p className="text-sm text-gray-600">Complete Setup</p>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div>
                <p className="text-3xl font-bold text-teal-700">100%</p>
                <p className="text-sm text-gray-600">Professional</p>
              </div>
            </div>
          </div>
          <div className="animate-fade-in delay-200">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="space-y-6">
                <FeatureItem
                  icon={<EmailIcon />}
                  title="Professional Email"
                  description="yourname@yourbusiness.com"
                />
                <FeatureItem
                  icon={<LockIcon />}
                  title="Secure Password System"
                  description="No more sticky notes"
                />
                <FeatureItem
                  icon={<GlobeIcon />}
                  title="Online Presence"
                  description="Social media + Google Business"
                />
                <FeatureItem
                  icon={<CheckIcon />}
                  title="Done in 1 Week"
                  description="While you focus on customers"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="feature-icon rounded-xl p-3">
        {icon}
      </div>
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  )
}

// Icon Components
function EmailIcon() {
  return (
    <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  )
}

function LockIcon() {
  return (
    <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-6 h-6 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  )
}
