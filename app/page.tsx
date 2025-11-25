'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      
      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair">Using Gmail Makes You Look Unprofessional</h2>
            <p className="text-xl text-gray-600">
              Customers judge your business in seconds. johnsmith123@gmail.com doesn&apos;t inspire confidence. 
              Neither do forgotten passwords, missing social profiles, or cobbled-together tech.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8">
              <div className="text-4xl mb-4">😬</div>
              <h3 className="text-xl font-bold mb-3 text-red-900">Before</h3>
              <ul className="space-y-2 text-gray-700">
                {['Personal email addresses', 'Passwords on sticky notes', "Can't be found on Google", '10+ hours of confusion'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500 mt-1">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-teal-700 to-teal-600 rounded-2xl p-8 text-white transform scale-105">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-3">The Fix</h3>
              <ul className="space-y-2">
                {['Professional email setup', 'Password manager configured', 'Social profiles optimized', 'Done in 1 week, $597'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-8">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-3 text-green-900">After</h3>
              <ul className="space-y-2 text-gray-700">
                {['Look 100% professional', 'Secure & organized', 'Customers find you easily', 'Focus on growing business'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="checkmark mt-1">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 hero-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">Everything You Need to Look Legitimate</h2>
            <p className="text-xl text-gray-600">No tech skills required. We handle everything while you focus on customers.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">One flat rate. No hidden fees. No hourly billing surprises.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <PricingCard key={i} {...plan} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg">Plus monthly costs: Domain ($1/mo) + Email service ($6-7/user/mo) + Password manager ($3-8/user/mo)</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 hero-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">How It Works</h2>
            <p className="text-xl text-gray-600">From signup to professional business in one week.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center">
                <div className="bg-teal-700 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-lg max-w-4xl mx-auto border border-gray-100">
            <h3 className="text-3xl font-bold font-playfair mb-6 text-center">Timeline: 7 Days</h3>
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="bg-teal-100 text-teal-700 px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap">
                    {item.day}
                  </div>
                  <p className="text-gray-700">{item.tasks}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">Common Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-gray-50 rounded-2xl p-6 cursor-pointer">
                <summary className="font-bold text-xl mb-2 cursor-pointer">{faq.question}</summary>
                <p className="text-gray-600 pl-6">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-700 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold font-playfair mb-6">Ready to Look Professional?</h2>
          <p className="text-xl mb-8 opacity-90">Join businesses who stopped wasting time on tech and started growing.</p>
          
          <div className="bg-white rounded-3xl p-8 md:p-12 text-left max-w-2xl mx-auto">
            <a
              href="https://calendly.com/kev-cadogan300/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full btn-primary text-white py-4 rounded-full font-bold text-lg text-center hover:opacity-90 transition"
            >
              Schedule Your Free Consultation
            </a>
            <p className="text-sm text-gray-600 text-center mt-4">
              Book a 30-minute call to discuss your needs and get started.
            </p>
          </div>

          <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-8 text-sm opacity-75">
            {guarantees.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircleIcon />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <span className="text-3xl font-bold font-playfair gradient-text">BizSetup</span>
          </div>
          <p className="text-sm mb-6">Professional business setup for companies that want to look legitimate.</p>
          <div className="flex justify-center gap-8 text-sm">
            {['Services', 'Pricing', 'How It Works', 'Contact'].map((item, i) => (
              <a key={i} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-white transition">
                {item}
              </a>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-xs">
            <p>&copy; 2024 BizSetup. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

// Components
function ServiceCard({ icon, title, description, features }: any) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-gray-100">
      <div className="feature-icon rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold font-playfair mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <ul className="space-y-2 text-sm text-gray-600">
        {features.map((feature: string, i: number) => (
          <li key={i} className="flex items-start gap-2">
            <span className="checkmark">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PricingCard({ name, description, price, features, popular, badge }: any) {
  const isPopular = popular === true
  return (
    <div className={`pricing-card bg-white rounded-3xl p-8 shadow-lg card-hover ${
      isPopular ? 'border-4 border-teal-600 transform scale-105' : 'border-2 border-gray-200'
    }`}>
      {badge && (
        <div className="popular-badge text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
          {badge}
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-2xl font-bold font-playfair mb-2">{name}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
      <div className="mb-6">
        <span className={`text-5xl font-bold ${isPopular ? 'gradient-text' : ''}`}>${price}</span>
        <span className="text-gray-600 text-lg">/one-time</span>
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature: any, i: number) => (
          <li key={i} className="flex items-start gap-3">
            <span className={`${feature.included ? 'checkmark' : 'text-gray-300'} text-xl`}>
              {feature.included ? '✓' : '✗'}
            </span>
            <span className={feature.included ? '' : 'text-gray-400'}>{feature.text}</span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`block w-full text-center py-3 rounded-full font-medium transition ${
          isPopular
            ? 'btn-primary text-white'
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`}
      >
        {isPopular ? 'Get Started Now' : 'Get Started'}
      </a>
    </div>
  )
}


function CheckCircleIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
    </svg>
  )
}

// Data
const services = [
  {
    icon: <EmailSVG />,
    title: 'Professional Email',
    description: 'Custom email with your domain name. Set up on all devices. Email signatures included.',
    features: ['Domain registration', 'Google Workspace or Microsoft 365', 'Branded email signatures', 'Setup on all your devices']
  },
  {
    icon: <LockSVG />,
    title: 'Password Manager',
    description: 'Never forget another password. Share team passwords securely. No more sticky notes.',
    features: ['1Password or Bitwarden setup', 'Import existing passwords', 'Team vault structure', 'Training for your team']
  },
  {
    icon: <UsersSVG />,
    title: 'Social Media Setup',
    description: 'Professional presence on all major platforms with consistent branding.',
    features: ['Facebook Business Page', 'Instagram Business Account', 'LinkedIn Company Page', 'Branded profile images']
  },
  {
    icon: <MapSVG />,
    title: 'Google Business Profile',
    description: 'Show up when customers search for you. Get reviews. Appear on Google Maps.',
    features: ['Profile creation & verification', 'Business photos & details', 'Hours & contact info', 'Review system setup']
  },
  {
    icon: <DocumentSVG />,
    title: 'Complete Documentation',
    description: 'Everything organized and documented so you always know what\'s what.',
    features: ['All login credentials', 'Quick reference guides', 'Links to all profiles', 'Support instructions']
  },
  {
    icon: <BookSVG />,
    title: 'Training Session',
    description: 'One-on-one training so you and your team know how to use everything.',
    features: ['60-minute training call', 'Email best practices', 'Password manager basics', 'Ongoing email support']
  }
]

const pricingPlans = [
  {
    name: 'Basic Setup',
    description: 'Perfect for solopreneurs',
    price: 297,
    features: [
      { text: 'Professional email setup (up to 3 users)', included: true },
      { text: 'Domain registration', included: true },
      { text: 'Branded email signatures', included: true },
      { text: 'Device configuration', included: true },
      { text: 'Password manager', included: false },
      { text: 'Social media setup', included: false }
    ]
  },
  {
    name: 'Professional',
    description: 'Complete business setup',
    price: 597,
    popular: true,
    badge: 'MOST POPULAR',
    features: [
      { text: 'Everything in Basic', included: true },
      { text: 'Password manager setup', included: true },
      { text: 'Google Business Profile', included: true },
      { text: 'Training session (60 min)', included: true },
      { text: 'Complete documentation', included: true },
      { text: 'Social media profiles', included: false }
    ]
  },
  {
    name: 'Complete',
    description: 'Full online presence',
    price: 897,
    features: [
      { text: 'Everything in Professional', included: true },
      { text: 'Social media setup (all platforms)', included: true },
      { text: 'Branded social graphics', included: true },
      { text: 'Priority support (30 days)', included: true },
      { text: 'Extended training (90 min)', included: true },
      { text: 'Social media starter guide', included: true }
    ]
  }
]

const steps = [
  { title: 'Sign Up', description: 'Fill out a simple form with your business info. Takes 5 minutes.' },
  { title: 'We Set Up Everything', description: 'We handle all the technical work. You get daily updates via email.' },
  { title: 'Training Call', description: '60-minute session where we show you how everything works.' },
  { title: 'You\'re Live', description: 'Professional business setup complete. Focus on getting customers.' }
]

const timeline = [
  { day: 'Day 1-2', tasks: 'Domain registration, email setup, initial configuration' },
  { day: 'Day 3-4', tasks: 'Password manager setup, device configuration, email signatures' },
  { day: 'Day 5-6', tasks: 'Social media profiles, Google Business setup, final testing' },
  { day: 'Day 7', tasks: 'Training call, documentation delivery, handoff complete' }
]

const faqs = [
  {
    question: 'Can\'t I just do this myself?',
    answer: 'Yes, but it\'ll take 10+ hours of watching tutorials, reading confusing documentation, and troubleshooting errors. We do it in one week while you focus on customers. Most business owners say their time is worth way more than $60/hour.'
  },
  {
    question: 'What if I already have a Gmail account?',
    answer: 'Perfect! We\'ll upgrade you to a professional email address (yourname@yourbusiness.com) and can migrate your existing emails if needed. Your Gmail stays as a backup.'
  },
  {
    question: 'What are the ongoing monthly costs?',
    answer: 'Domain: ~$1/month, Email service: $6-7/user/month, Password manager: $3-8/user/month. For one person, expect $10-16/month total. These are standard industry costs from Google/Microsoft.'
  },
  {
    question: 'Do you offer ongoing support?',
    answer: 'Yes! Add monthly support ($99/month) for ongoing help, adding new users, and tech questions. All packages include 30 days of email support included.'
  },
  {
    question: 'What if I need a website too?',
    answer: 'We offer professional website design starting at $1,200. Get your email and online presence first, then we\'ll build your website next. Or bundle both for a discount.'
  },
  {
    question: 'What happens if I don\'t renew my domain or email?',
    answer: 'Your email stops working and your website goes offline. We\'ll send you reminders, or add our renewal management service ($25/year) and we\'ll handle it for you.'
  },
  {
    question: 'Can you help multiple team members?',
    answer: 'Absolutely! Our pricing includes up to 3 users. Each additional user adds $50 to the setup fee. We\'ll configure email and passwords for everyone.'
  }
]

const guarantees = ['7-day setup guarantee', 'No hidden fees', '30 days support included']

// SVG Icons
function EmailSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  )
}

function LockSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
    </svg>
  )
}

function UsersSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
    </svg>
  )
}

function MapSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  )
}

function DocumentSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
    </svg>
  )
}

function BookSVG() {
  return (
    <svg className="w-8 h-8 text-teal-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
    </svg>
  )
}
