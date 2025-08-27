"use client"

import { useState } from "react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-light mb-4 text-balance">Get in touch</h1>
          <p className="text-gray-400 text-lg">Let's create something amazing together</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Email</h3>
              <a
                href="mailto:shahriarazamkhan@gmail.com"
                className="text-white hover:text-emerald-400 transition-colors duration-300"
              >
                shahriarazamkhan@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Location</h3>
              <p className="text-gray-300">Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Phone</h3>
              <a href="tel:+8801722382459" className="text-white hover:text-emerald-400 transition-colors duration-300">
                +880 1722382459
              </a>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Social</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Shahriarrrrr"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/shahriar-khan-822923222/"
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
                required
                className="w-full bg-transparent border-b border-gray-700 py-3 px-0 text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none transition-colors duration-300"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your email"
                required
                className="w-full bg-transparent border-b border-gray-700 py-3 px-0 text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none transition-colors duration-300"
              />
            </div>
          </div>

          <div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your message"
              rows={5}
              required
              className="w-full bg-transparent border-b border-gray-700 py-3 px-0 text-white placeholder-gray-500 focus:border-emerald-400 focus:outline-none transition-colors duration-300 resize-none"
            />
          </div>

          <div className="pt-8">
            <button
              type="submit"
              disabled={isSubmitted}
              className="group relative px-8 py-3 bg-transparent border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-gray-950 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">{isSubmitted ? "Message sent!" : "Send message"}</span>
              <div className="absolute inset-0 bg-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
          </div>
        </form>

        {isSubmitted && (
          <div className="mt-6 p-4 bg-emerald-400/10 border border-emerald-400/20 rounded text-emerald-400 text-center">
            Thank you! Your message has been sent successfully.
          </div>
        )}
      </div>
    </div>
  )
}

export default Contact
