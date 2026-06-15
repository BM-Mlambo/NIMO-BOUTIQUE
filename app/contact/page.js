"use client"
import { useState } from "react"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus("success")
        setForm({ name: "", email: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-pink-50 border-b border-pink-200 px-12 py-16">
        <p className="text-xs text-pink-700 uppercase tracking-widest font-medium mb-3">Get in touch</p>
        <h1 className="text-4xl font-bold text-pink-700 leading-tight mb-4">We'd love to hear from you</h1>
        <p className="text-gray-500 text-base max-w-xl leading-relaxed">
          Have a question about an order, a product, or just want to say hi? Reach out we're always happy to help.
        </p>
      </div>

      <div className="px-12 py-14 max-w-5xl">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">

          {/* Left — form */}
          <div>
            <h2 className="text-xl font-bold text-pink-700 mb-6">Send us a message</h2>

            {status === "success" && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3 mb-5">
                Message sent! We'll get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-5">
                Something went wrong. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-pink-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-pink-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="What's on your mind?"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-pink-400 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-pink-600 text-white font-semibold text-sm py-3 rounded-lg hover:bg-pink-700 transition disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>

          {/* Right — info */}
          <div className="space-y-6">

            {/* WhatsApp */}
            <div className="bg-white rounded-xl border border-pink-200 p-6">
              <h3 className="text-base font-bold text-pink-700 mb-4">Chat on WhatsApp</h3>
              <p className="text-sm text-gray-500 mb-4">Prefer a quick chat? Message us directly we typically reply within minutes.</p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => window.open("https://wa.me/254706839535", "_blank")}
                  className="bg-green-500 text-white text-sm font-semibold px-5 py-3 rounded-lg hover:bg-green-600 transition text-center w-full"
                >
                  💬 +254 706 839 535
                </button>
                <button
                  onClick={() => window.open("https://wa.me/254742643770", "_blank")}
                  className="bg-green-500 text-white text-sm font-semibold px-5 py-3 rounded-lg hover:bg-green-600 transition text-center w-full"
                >
                  💬 +254 742 643 770
                </button>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl border border-pink-200 p-6">
              <h3 className="text-base font-bold text-pink-700 mb-3">Our location</h3>
              <p className="text-sm text-gray-500 leading-relaxed">📍 Kilifi, Kenya</p>
              <p className="text-sm text-gray-400 mt-1">We also serve customers across Kenya with delivery.</p>
            </div>

            {/* Business hours */}
            <div className="bg-white rounded-xl border border-pink-200 p-6">
              <h3 className="text-base font-bold text-pink-700 mb-4">Business hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Monday – Friday</span>
                  <span className="font-medium text-gray-800">8:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Saturday</span>
                  <span className="font-medium text-gray-800">9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Sunday</span>
                  <span className="font-medium text-pink-500">Closed</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}