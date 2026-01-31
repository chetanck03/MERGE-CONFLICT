import React from 'react'
import { Mail, MessageSquare, X } from 'lucide-react'

// Contact component that shows only contact methods (no form)
function ContactForm() {
  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      description: "Get in touch via email",
      contact: "info@cktechhub.dev",
      action: "mailto:info@cktechhub.dev"
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: "Telegram",
      description: "Join our community",
      contact: "Join Community",
      action: "https://t.me/cktechhub"
    },
    {
      icon: <X className="h-6 w-6" />,
      title: "X (Twitter)",
      description: "Follow us on X",
      contact: "@chetanck03",
      action: "https://x.com/chetanck03"
    }
  ]

  return (
    <section className="relative py-20 bg-neutral-950">
      <div className="absolute top-0 z-[0] h-full w-full bg-neutral-900/10 bg-[radial-gradient(ellipse_20%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-geist mx-auto bg-[linear-gradient(180deg,_#FFF_0%,_rgba(255,_255,_255,_0.00)_202.08%)] bg-clip-text text-3xl md:text-4xl lg:text-5xl tracking-tighter text-transparent leading-tight mb-4">
            Get in{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have questions or feedback? We'd love to hear from you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {contactMethods.map((method, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <a
                href={method.action}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex flex-col items-center text-center p-8 bg-black/40 backdrop-blur-sm border border-neutral-800/50 rounded-2xl hover:border-neutral-700/50 transition-all duration-300 h-full group-hover:bg-black/60"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl border border-neutral-700/30 group-hover:border-neutral-600/50 transition-all duration-300 mb-6">
                  <div className="text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                    {method.icon}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-white font-semibold mb-3 text-xl font-geist group-hover:text-purple-100 transition-colors duration-300">
                    {method.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 font-geist group-hover:text-gray-300 transition-colors duration-300">
                    {method.description}
                  </p>
                  <p className="text-purple-400 font-medium text-base font-geist group-hover:text-purple-300 transition-colors duration-300">
                    {method.contact}
                  </p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContactForm