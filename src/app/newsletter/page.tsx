"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [preferences, setPreferences] = useState({
    promotions: true,
    newProducts: true,
    recipes: false,
    events: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubscribed(true);
    setEmail("");
    setName("");
  };

  const handlePreferenceChange = (preference: string) => {
    setPreferences(prev => ({
      ...prev,
      [preference]: !prev[preference as keyof typeof prev]
    }));
  };

  const benefits = [
    {
      icon: "🥖",
      title: "Exclusive Deals",
      description: "Get access to limited-time offers and seasonal promotions before anyone else",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: "🎂",
      title: "New Product Alerts",
      description: "Be the first to know about our newest baked goods and special menu items",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: "📅",
      title: "Event Invitations",
      description: "Receive invitations to exclusive bakery events and tasting sessions",
      color: "from-purple-500 to-indigo-500"
    },
    {
      icon: "🍪",
      title: "Recipe Tips",
      description: "Learn baking tips and get inspired with our favorite recipes",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-24 -translate-x-24"></div>

        <div className="max-w-6xl mx-auto text-center relative">
          <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
            Stay Connected
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
            Stay Sweet
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
            Join our newsletter for exclusive deals, new product alerts, and baking inspiration
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">📧</span>
              <span className="font-medium text-foreground">Weekly Updates</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🎉</span>
              <span className="font-medium text-foreground">Exclusive Offers</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">👨‍🍳</span>
              <span className="font-medium text-foreground">Baking Tips</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Benefits */}
            <div className="space-y-8 slide-in-left">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Why Subscribe?
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join thousands of fellow baking enthusiasts who get exclusive access to our
                  freshest offers, behind-the-scenes content, and expert baking tips.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={benefit.title}
                    className="group bg-gradient-to-br from-white to-secondary/20 p-6 rounded-2xl shadow-medium hover-lift transition-all duration-300"
                    style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 rounded-2xl">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">5K+</div>
                    <div className="text-sm text-muted-foreground">Happy Subscribers</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">50+</div>
                    <div className="text-sm text-muted-foreground">Exclusive Deals</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">4.9★</div>
                    <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Subscription Form */}
            <div className="slide-in-right">
              <div className="bg-white p-8 rounded-3xl shadow-large hover-lift">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                    📧
                  </div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Join Our Sweet Community
                  </h2>
                  <p className="text-muted-foreground">
                    Get weekly updates and exclusive offers delivered to your inbox
                  </p>
                </div>

                {!isSubscribed ? (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-3">
                        Your Name (Optional)
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground border-secondary"
                        placeholder="Enter your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl border-2 bg-white/50 backdrop-blur-sm focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all duration-300 placeholder:text-muted-foreground ${!email.trim() || !/\S+@\S+\.\S+/.test(email) ? 'border-secondary' : 'border-secondary'}`}
                        placeholder="your@email.com"
                        required
                      />
                      {email && !/\S+@\S+\.\S+/.test(email) && (
                        <p className="mt-2 text-sm text-error font-medium">Please enter a valid email address</p>
                      )}
                    </div>

                    {/* Preferences */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-3">
                        What interests you? (Optional)
                      </label>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.promotions}
                            onChange={() => handlePreferenceChange('promotions')}
                            className="w-4 h-4 text-primary border-secondary rounded focus:ring-primary"
                          />
                          <span className="text-sm text-muted-foreground">Exclusive promotions and deals</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.newProducts}
                            onChange={() => handlePreferenceChange('newProducts')}
                            className="w-4 h-4 text-primary border-secondary rounded focus:ring-primary"
                          />
                          <span className="text-sm text-muted-foreground">New product announcements</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.recipes}
                            onChange={() => handlePreferenceChange('recipes')}
                            className="w-4 h-4 text-primary border-secondary rounded focus:ring-primary"
                          />
                          <span className="text-sm text-muted-foreground">Weekly recipes and baking tips</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={preferences.events}
                            onChange={() => handlePreferenceChange('events')}
                            className="w-4 h-4 text-primary border-secondary rounded focus:ring-primary"
                          />
                          <span className="text-sm text-muted-foreground">Bakery events and tastings</span>
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting || !email.trim() || !/\S+@\S+\.\S+/.test(email)}
                      className="w-full btn-primary text-xl py-5 px-8 shadow-2xl hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Subscribing...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-2xl">🍞</span>
                          <span>Subscribe Now</span>
                        </>
                      )}
                    </button>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">
                        We respect your privacy. Unsubscribe at any time. |
                        <a href="#" className="text-primary hover:text-primary-dark ml-1">Privacy Policy</a>
                      </p>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-12 fade-in">
                    <div className="w-20 h-20 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <span className="text-5xl">🎉</span>
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-4">Welcome to the Family!</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Thank you for subscribing! Check your email for a special welcome offer
                      and start enjoying exclusive access to our freshest deals.
                    </p>
                    <div className="space-y-3">
                      <div className="text-sm text-muted-foreground">
                        What happens next:
                      </div>
                      <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <span className="text-primary">📧</span>
                          <span>Confirmation email</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-primary">🎁</span>
                          <span>Welcome discount</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsSubscribed(false)}
                      className="mt-6 text-primary hover:text-primary-dark font-medium transition-colors"
                    >
                      ← Subscribe another email
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Benefits Showcase */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              More Than Just Emails
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              What You&apos;ll Receive
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              More than just promotions - real value and inspiration for our baking community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center p-8 hover-lift fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                📧
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Weekly Updates</h3>
              <p className="text-muted-foreground leading-relaxed">
                Fresh content every Wednesday with the latest from our bakery,
                seasonal specials, and community highlights.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Exclusive Offers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Special discounts and early access to limited-time promotions
                available only to our newsletter subscribers.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                👨‍🍳
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Behind the Scenes</h3>
              <p className="text-muted-foreground leading-relaxed">
                Exclusive photos, stories, and insights from our bakery kitchen.
                See how we craft your favorite treats.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🥧
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Recipe of the Week</h3>
              <p className="text-muted-foreground leading-relaxed">
                Learn to bake like a pro with our easy-to-follow recipes,
                tips, and techniques from our master bakers.
              </p>
            </div>
          </div>

          {/* Sample Newsletter Preview */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-foreground mb-4">Sample Newsletter</h3>
              <p className="text-muted-foreground">See what you can expect in your inbox</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-large max-w-4xl mx-auto">
              <div className="border-b border-secondary/30 pb-6 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white font-bold">
                      🍞
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">Sweet Delights Bakery</h4>
                      <p className="text-sm text-muted-foreground">Weekly Newsletter</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">Issue #47</p>
                    <p className="text-xs text-muted-foreground">October 18, 2024</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-6 rounded-2xl">
                  <h4 className="font-bold text-lg mb-2">🍂 Fall Harvest Special!</h4>
                  <p className="text-muted-foreground text-sm">25% off all pumpkin spice treats this week only. Limited time offer!</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-secondary/20 p-4 rounded-xl">
                    <h5 className="font-semibold mb-2">🥖 Fresh This Week</h5>
                    <p className="text-sm text-muted-foreground">Sourdough baguettes, cranberry walnut bread, cinnamon rolls</p>
                  </div>
                  <div className="bg-secondary/20 p-4 rounded-xl">
                    <h5 className="font-semibold mb-2">👨‍🍳 Recipe Spotlight</h5>
                    <p className="text-sm text-muted-foreground">Homemade croissants: Step-by-step guide from our pastry chef</p>
                  </div>
                  <div className="bg-secondary/20 p-4 rounded-xl">
                    <h5 className="font-semibold mb-2">📸 Behind the Scenes</h5>
                    <p className="text-sm text-muted-foreground">Watch Maria decorate this week&apos;s wedding cake</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
