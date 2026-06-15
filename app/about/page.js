"use client"
import { useState, useEffect } from "react"

export default function AboutPage() {
  const [stats, setStats] = useState({ products: 0, customers: 0, authentic: 0 })

  useEffect(() => {
    fetch("/api/about")
      .then((res) => res.json())
      .then((data) => setStats(data))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-pink-50 border-b border-pink-200 px-12 py-16">
        <p className="text-xs text-pink-700 uppercase tracking-widest font-medium mb-3">Who we are</p>
        <h1 className="text-4xl font-bold text-pink-700 leading-tight mb-4">
          Fashion is more than clothing.<br />It&apos;s confidence.
        </h1>
        <p className="text-gray-500 text-base max-w-xl leading-relaxed">
          Nimo Boutique was born from a love of style and a belief that every person deserves to feel extraordinary no matter the occasion.
        </p>
      </div>

      <div className="px-12 py-14 max-w-5xl">

        {/* Story + Mission */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          <div className="bg-white rounded-xl border border-pink-200 p-7">
            <div className="w-11 h-11 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-pink-700 text-xl">♥</span>
            </div>
            <h3 className="text-lg font-bold text-pink-700 mb-2">Our story</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Started as a small passion project in Pwani University, Nimo Boutique grew into a trusted destination for women and men who want style that speaks for itself. Every piece is carefully curated with you in mind.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-pink-200 p-7">
            <div className="w-11 h-11 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-pink-700 text-xl">✦</span>
            </div>
            <h3 className="text-lg font-bold text-pink-700 mb-2">Our mission</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              To make modern, quality fashion accessible to everyone. We stock carefully selected brands and styles from everyday essentials to statement pieces all at prices that make sense.
            </p>
          </div>
        </div>

        {/* What sets us apart */}
        <div className="bg-white rounded-xl border border-pink-200 p-8 mb-12">
          <h2 className="text-xl font-bold text-pink-700 mb-6">What sets us apart</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center px-2">
              <p className="text-3xl mb-2">👗</p>
              <p className="text-sm font-semibold text-gray-800 mb-1">Curated selection</p>
              <p className="text-xs text-gray-400 leading-relaxed">Every item is handpicked for quality, style, and value.</p>
            </div>
            <div className="text-center px-2">
              <p className="text-3xl mb-2">🚚</p>
              <p className="text-sm font-semibold text-gray-800 mb-1">Fast delivery</p>
              <p className="text-xs text-gray-400 leading-relaxed">We deliver to your door, quickly and reliably across Kenya.</p>
            </div>
            <div className="text-center px-2">
              <p className="text-3xl mb-2">💬</p>
              <p className="text-sm font-semibold text-gray-800 mb-1">Personal service</p>
              <p className="text-xs text-gray-400 leading-relaxed">Reach us directly on WhatsApp real people, real help.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-pink-100 rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-pink-700">{stats.products}+</p>
            <p className="text-xs text-pink-900 mt-1">Products available</p>
          </div>
          <div className="bg-pink-100 rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-pink-700">{(stats.customers / 1000).toFixed(0)}K+</p>
            <p className="text-xs text-pink-900 mt-1">Happy customers</p>
          </div>
          <div className="bg-pink-100 rounded-xl p-6 text-center">
            <p className="text-3xl font-bold text-pink-700">{stats.authentic}%</p>
            <p className="text-xs text-pink-900 mt-1">Authentic brands</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-pink-700 rounded-xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Ready to find your style?</h2>
          <p className="text-pink-200 text-sm mb-6">Browse our full collection and discover pieces made for you.</p>
          <a href="/shop" className="inline-block bg-white text-pink-700 font-semibold text-sm px-8 py-3 rounded-lg hover:bg-pink-50 transition">
            Shop now
          </a>
        </div>

      </div>
    </div>
  )
}