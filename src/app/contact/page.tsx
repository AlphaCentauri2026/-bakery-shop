"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setShowToast(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      inquiryType: "general"
    });

    // Hide toast after 5 seconds
    setTimeout(() => setShowToast(false), 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "Address",
      details: ["123 Bakery Street", "Sweet Town, ST 12345"],
      link: "https://maps.google.com/?q=123+Bakery+Street+Sweet+Town"
    },
    {
      icon: "📞",
      title: "Phone",
      details: ["(555) 123-BAKE"],
      link: "tel:+15551237225"
    },
    {
      icon: "📧",
      title: "Email",
      details: ["hello@sweetdelights.com"],
      link: "mailto:hello@sweetdelights.com"
    },
    {
      icon: "🕒",
      title: "Hours",
      details: ["Mon-Fri: 7AM - 6PM", "Sat-Sun: 8AM - 5PM"],
      link: null
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 animate-bounce">
          <div className="bg-success text-white px-6 py-4 rounded-2xl shadow-large flex items-center gap-3">
            <div className="text-2xl">✅</div>
            <div>
              <p className="font-bold">Message Sent!</p>
              <p className="text-sm opacity-90">We&apos;ll respond within 24 hours</p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-24 -translate-x-24"></div>

        <div className="max-w-6xl mx-auto text-center relative">
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
            Get In Touch
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
            Visit Our Bakery
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
            Come experience the warmth of our bakery and taste our freshly baked goods
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🏪</span>
              <span className="font-medium text-foreground">Store Location</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">📞</span>
              <span className="font-medium text-foreground">Call Us</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">💬</span>
              <span className="font-medium text-foreground">Send Message</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Multiple Ways to Connect
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Get In Touch
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              We&apos;d love to hear from you! Visit us, call us, or send us a message anytime
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={info.title}
                className="group text-center bg-gradient-to-br from-white to-secondary/20 p-8 rounded-3xl shadow-medium hover-lift transition-all duration-300 fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl group-hover:scale-110 transition-transform duration-300">
                  {info.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-muted-foreground leading-relaxed">
                      {info.link ? (
                        <a
                          href={info.link}
                          className="hover:text-primary transition-colors duration-300 font-medium"
                          target={info.link.startsWith('http') ? '_blank' : undefined}
                          rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {detail}
                        </a>
                      ) : (
                        detail
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-3xl shadow-large hover-lift slide-in-left">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                  💬
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Send Us a Message</h2>
                <p className="text-muted-foreground">We&apos;ll get back to you within 24 hours</p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12 fade-in">
                  <div className="w-20 h-20 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-5xl">✅</span>
                  </div>
                  <h3 className="text-3xl font-bold text-primary mb-4">Message Sent Successfully!</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Thank you for contacting us. We&apos;ve received your message and will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn-secondary text-lg px-6 py-3"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Inquiry Type */}
                  <div>
                    <label htmlFor="inquiryType" className="block text-sm font-semibold text-foreground mb-3">
                      How can we help you? *
                    </label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground border-secondary"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="order">Custom Order</option>
                      <option value="catering">Catering Request</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${errors.name ? 'border-error focus:border-error focus:ring-error/20' : 'border-secondary'}`}
                        placeholder="Enter your full name"
                      />
                      {errors.name && <p className="mt-2 text-sm text-error font-medium">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground border-secondary"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${errors.email ? 'border-error focus:border-error focus:ring-error/20' : 'border-secondary'}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="mt-2 text-sm text-error font-medium">{errors.email}</p>}
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-3">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground border-secondary"
                      placeholder="Brief description of your inquiry"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-3">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className={`form-textarea ${errors.message ? 'border-error focus:border-error focus:ring-error/20' : ''}`}
                      placeholder="Tell us how we can help you..."
                    />
                    {errors.message && <p className="mt-2 text-sm text-error font-medium">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary text-xl py-5 px-8 shadow-2xl hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Sending Your Message...</span>
                      </>
                    ) : (
                      <>
                        <span className="text-2xl">📤</span>
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Location & Map */}
            <div className="space-y-8 slide-in-right">
              {/* Location Card */}
              <div className="bg-white p-8 rounded-3xl shadow-large hover-lift">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                    📍
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">Visit Our Bakery</h3>
                  <p className="text-muted-foreground">Come experience our warm atmosphere and fresh baked goods</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 bg-secondary/20 rounded-2xl">
                    <div className="text-2xl mt-1">🏪</div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">
                        123 Bakery Street<br />
                        Sweet Town, ST 12345
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-secondary/20 rounded-2xl">
                    <div className="text-2xl mt-1">🕒</div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Hours</h4>
                      <div className="text-muted-foreground space-y-1">
                        <p><span className="font-medium">Mon-Fri:</span> 7AM - 6PM</p>
                        <p><span className="font-medium">Saturday:</span> 8AM - 5PM</p>
                        <p><span className="font-medium">Sunday:</span> 8AM - 5PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-secondary/20 rounded-2xl">
                    <div className="text-2xl mt-1">🚗</div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Parking</h4>
                      <p className="text-muted-foreground">Free parking available on-site. Wheelchair accessible entrance.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="https://maps.google.com/?q=123+Bakery+Street+Sweet+Town"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-lg px-8 py-4 w-full flex items-center justify-center gap-3"
                  >
                    <span>🗺️</span>
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-6 rounded-3xl">
                <h4 className="font-bold text-foreground mb-4 text-center">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="tel:+15551237225"
                    className="flex flex-col items-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl hover:bg-white/70 transition-colors"
                  >
                    <span className="text-2xl mb-2">📞</span>
                    <span className="font-semibold text-sm">Call Now</span>
                  </a>
                  <a
                    href="/ordering"
                    className="flex flex-col items-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl hover:bg-white/70 transition-colors"
                  >
                    <span className="text-2xl mb-2">🛒</span>
                    <span className="font-semibold text-sm">Order Online</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit Us */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Experience the Difference
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Why Visit Our Bakery?
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              More than just baked goods - an experience that brings people together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center p-8 hover-lift fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                ☕
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Fresh Coffee Experience</h3>
              <p className="text-muted-foreground leading-relaxed">
                Enjoy our freshly brewed coffee while you browse our selection of baked goods.
                Pair your favorite pastry with a perfect cup of coffee.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                👨‍👩‍👧‍👦
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Family Friendly Atmosphere</h3>
              <p className="text-muted-foreground leading-relaxed">
                A warm, welcoming atmosphere perfect for families and friends to gather.
                Create memories over fresh baked goods and great conversation.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🎨
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Custom Creations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Special occasion cakes and custom baked goods made just for you.
                From birthdays to weddings, we make your celebrations special.
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-white p-8 rounded-3xl shadow-large max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Visit?</h3>
              <p className="text-muted-foreground mb-6">Come experience the warmth and deliciousness of Sweet Delights Bakery</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://maps.google.com/?q=123+Bakery+Street+Sweet+Town"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-3"
                >
                  <span>🗺️</span>
                  <span>Get Directions</span>
                </a>
                <a
                  href="tel:+15551237225"
                  className="btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-3"
                >
                  <span>📞</span>
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
