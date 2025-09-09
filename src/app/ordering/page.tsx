"use client";

import Image from "next/image";
import { useState } from "react";

export default function Ordering() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    orderDetails: "",
    pickupOption: "pickup",
    date: "",
    time: "",
    specialInstructions: "",
    dietaryRestrictions: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.orderDetails.trim()) {
      newErrors.orderDetails = "Please specify your order";
    }

    if (!formData.date) {
      newErrors.date = "Please select a date";
    }

    if (!formData.time) {
      newErrors.time = "Please select a pickup/delivery time";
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
    setShowSuccess(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      orderDetails: "",
      pickupOption: "pickup",
      date: "",
      time: "",
      specialInstructions: "",
      dietaryRestrictions: ""
    });

    // Hide success message after 5 seconds
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-24 -translate-x-24"></div>

        <div className="max-w-6xl mx-auto text-center relative">
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
            Fresh Baked Goods Online
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
            Order Online
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
            Place your order for fresh baked goods with convenient pickup or delivery options
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🥖</span>
              <span className="font-medium text-foreground">Artisan Breads</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🥐</span>
              <span className="font-medium text-foreground">Fresh Pastries</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🍰</span>
              <span className="font-medium text-foreground">Custom Cakes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Image Side */}
            <div className="relative group slide-in-left">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-large hover-lift">
                <Image
                  src="/images/website assets/Customer_using_a_smartphone_to_order_bakery_0.jpg"
                  alt="Customer using smartphone to place bakery order"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating elements */}
                <div className="absolute top-6 left-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl shadow-medium">
                  📱
                </div>
                <div className="absolute bottom-6 right-6 bg-primary text-white px-4 py-2 rounded-2xl shadow-medium">
                  <span className="font-bold text-sm">Easy Ordering</span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-medium">
                    <p className="text-foreground font-semibold">Order Fresh Today!</p>
                  </div>
                </div>
              </div>

              {/* Quick info cards */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white p-4 rounded-2xl shadow-medium text-center hover-lift">
                  <div className="text-2xl mb-2">🚚</div>
                  <p className="font-semibold text-sm text-primary">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">Over $25</p>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-medium text-center hover-lift">
                  <div className="text-2xl mb-2">⏰</div>
                  <p className="font-semibold text-sm text-primary">24hr Notice</p>
                  <p className="text-xs text-muted-foreground">For best selection</p>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="space-y-8 slide-in-right">
              <div className="bg-white p-8 rounded-3xl shadow-large hover-lift">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">Place Your Order</h2>
                  <p className="text-muted-foreground">Fill out the form below and we&apos;ll get back to you within 24 hours</p>
                </div>

                {/* Success Message */}
                {showSuccess && (
                  <div className="mb-8 p-6 bg-success/10 border-2 border-success rounded-2xl text-success font-semibold fade-in text-center">
                    <div className="text-4xl mb-3">✅</div>
                    <h3 className="text-xl font-bold mb-2">Order Submitted Successfully!</h3>
                    <p className="text-sm">We&apos;ll contact you within 24 hours to confirm your order details and pickup/delivery arrangements.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Information Section */}
                  <div className="space-y-6">
                    <div className="border-b border-secondary/30 pb-2">
                      <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                        <span className="text-2xl">👤</span>
                        Contact Information
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                          Full Name *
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

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-3">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${errors.phone ? 'border-error focus:border-error focus:ring-error/20' : 'border-secondary'}`}
                          placeholder="(555) 123-4567"
                        />
                        {errors.phone && <p className="mt-2 text-sm text-error font-medium">{errors.phone}</p>}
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
                  </div>

                  {/* Order Details */}
                  <div>
                    <label htmlFor="orderDetails" className="block text-sm font-semibold text-foreground mb-3">
                      What would you like to order? *
                    </label>
                    <textarea
                      id="orderDetails"
                      name="orderDetails"
                      value={formData.orderDetails}
                      onChange={handleInputChange}
                      rows={5}
                      className={`form-textarea ${errors.orderDetails ? 'border-error focus:border-error focus:ring-error/20' : ''}`}
                      placeholder="Please specify what you&apos;d like to order (e.g., 2 sourdough loaves, 6 croissants, chocolate cake for 8 people)"
                    />
                    {errors.orderDetails && <p className="mt-2 text-sm text-error font-medium">{errors.orderDetails}</p>}
                  </div>

                  {/* Dietary Restrictions */}
                  <div>
                    <label htmlFor="dietaryRestrictions" className="block text-sm font-semibold text-foreground mb-3">
                      Dietary Restrictions or Allergies
                    </label>
                    <input
                      type="text"
                      id="dietaryRestrictions"
                      name="dietaryRestrictions"
                      value={formData.dietaryRestrictions}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground border-secondary"
                      placeholder="e.g., gluten-free, nut allergy, dairy-free"
                    />
                  </div>

                  {/* Pickup/Delivery Section */}
                  <div className="space-y-6 pt-6">
                    <div className="border-b border-secondary/30 pb-2">
                      <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                        <span className="text-2xl">📅</span>
                        Pickup/Delivery Options
                      </h3>
                    </div>

                    {/* Pickup/Delivery Option */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-3">
                        How would you like to receive your order? *
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                          formData.pickupOption === 'pickup'
                            ? 'border-primary bg-primary/5 shadow-medium'
                            : 'border-secondary hover:border-primary/50'
                        }`} onClick={() => setFormData(prev => ({ ...prev, pickupOption: 'pickup' }))}>
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">🏪</div>
                            <div>
                              <h4 className="font-semibold text-foreground">In-store Pickup</h4>
                              <p className="text-sm text-muted-foreground">Free • Ready in 24hrs</p>
                            </div>
                          </div>
                        </div>
                        <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                          formData.pickupOption === 'delivery'
                            ? 'border-primary bg-primary/5 shadow-medium'
                            : 'border-secondary hover:border-primary/50'
                        }`} onClick={() => setFormData(prev => ({ ...prev, pickupOption: 'delivery' }))}>
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">🚚</div>
                            <div>
                              <h4 className="font-semibold text-foreground">Local Delivery</h4>
                              <p className="text-sm text-muted-foreground">$5 • Within 5 miles</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date */}
                      <div>
                        <label htmlFor="date" className="block text-sm font-semibold text-foreground mb-3">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${errors.date ? 'border-error focus:border-error focus:ring-error/20' : 'border-secondary'}`}
                        />
                        {errors.date && <p className="mt-2 text-sm text-error font-medium">{errors.date}</p>}
                      </div>

                      {/* Time */}
                      <div>
                        <label htmlFor="time" className="block text-sm font-semibold text-foreground mb-3">
                          Preferred Time *
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${errors.time ? 'border-error focus:border-error focus:ring-error/20' : 'border-secondary'}`}
                        >
                          <option value="">Select a time</option>
                          <option value="09:00">9:00 AM - 11:00 AM</option>
                          <option value="11:00">11:00 AM - 1:00 PM</option>
                          <option value="13:00">1:00 PM - 3:00 PM</option>
                          <option value="15:00">3:00 PM - 5:00 PM</option>
                          <option value="17:00">5:00 PM - 7:00 PM</option>
                        </select>
                        {errors.time && <p className="mt-2 text-sm text-error font-medium">{errors.time}</p>}
                      </div>
                    </div>

                    {/* Special Instructions */}
                    <div>
                      <label htmlFor="specialInstructions" className="block text-sm font-semibold text-foreground mb-3">
                        Special Instructions or Customizations
                      </label>
                      <textarea
                        id="specialInstructions"
                        name="specialInstructions"
                        value={formData.specialInstructions}
                        onChange={handleInputChange}
                        rows={4}
                        className="form-textarea"
                        placeholder="Any special requests, custom messages for cakes, or additional notes..."
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6">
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
                          <span>Processing Your Order...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-2xl">🍞</span>
                          <span>Place My Order</span>
                        </>
                      )}
                    </button>

                    <p className="text-sm text-muted-foreground mt-4 text-center">
                      * Required fields. We&apos;ll confirm your order within 24 hours via phone or email.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Important Information
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Ordering Information
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              Everything you need to know about placing your order
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-medium hover-lift fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                ⏰
              </div>
              <h3 className="text-2xl font-bold mb-6 text-center text-primary">Order Timing</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Standard orders:</span> 24 hours advance notice</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Same-day:</span> Accepted until 2 PM</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Weekends:</span> 48 hours advance notice</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Custom cakes:</span> 72 hours advance notice</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-medium hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🚚
              </div>
              <h3 className="text-2xl font-bold mb-6 text-center text-primary">Pickup & Delivery</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">In-store pickup:</span> Free at our bakery</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Local delivery:</span> $5 within 5 miles</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Pickup ready:</span> After 9 AM daily</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground"><span className="font-semibold text-foreground">Delivery hours:</span> 10 AM - 6 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16 bg-white p-8 rounded-3xl shadow-medium">
            <h3 className="text-2xl font-bold mb-6 text-center text-primary">💳 Payment & Policies</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl mb-3">💳</div>
                <h4 className="font-semibold mb-2">Payment Methods</h4>
                <p className="text-sm text-muted-foreground">Cash, credit card, or digital payment accepted</p>
              </div>
              <div>
                <div className="text-3xl mb-3">🔄</div>
                <h4 className="font-semibold mb-2">Cancellation Policy</h4>
                <p className="text-sm text-muted-foreground">Free cancellation up to 12 hours before pickup</p>
              </div>
              <div>
                <div className="text-3xl mb-3">📞</div>
                <h4 className="font-semibold mb-2">Contact Us</h4>
                <p className="text-sm text-muted-foreground">(555) 123-BAKE for any questions</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
