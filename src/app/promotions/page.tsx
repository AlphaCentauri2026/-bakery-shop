import Image from "next/image";
import Link from "next/link";

export default function Promotions() {
  const promotions = [
    {
      id: "fall",
      title: "🍂 Fall Harvest Special",
      image: "/images/website assets/Autumnthemed_bakery_display_with_pumpkin_pi_0.jpg",
      period: "September - November",
      bgColor: "from-amber-50 to-orange-100",
      accentColor: "from-amber-500 to-orange-500",
      textColor: "text-amber-800",
      description: "Celebrate the autumn season with our pumpkin spice treats and harvest-inspired baked goods.",
      offers: [
        { item: "Pumpkin Spice Loaf", original: "$8", discounted: "$6", badge: "25% OFF", emoji: "🥖" },
        { item: "Apple Cinnamon Danish", original: "$4", discounted: "$3", badge: "25% OFF", emoji: "🥐" },
        { item: "Harvest Fruit Tart", original: "$6", discounted: "$4.50", badge: "25% OFF", emoji: "🥧" },
        { item: "Maple Pecan Pie", original: "$24", discounted: "$18", badge: "25% OFF", emoji: "🫚" }
      ],
      specialOffer: "Buy 2 pastries, get 1 FREE!",
      theme: "fall"
    },
    {
      id: "winter",
      title: "❄️ Winter Wonderland",
      image: "/images/website assets/Holiday_bakery_table_with_Christmas_cookies_0.jpg",
      period: "December - February",
      bgColor: "from-blue-50 to-indigo-100",
      accentColor: "from-blue-500 to-indigo-500",
      textColor: "text-blue-800",
      description: "Warm up with our festive holiday treats and comforting winter favorites.",
      offers: [
        { item: "Gingerbread Cookies (dozen)", original: "$12", discounted: "$9", badge: "25% OFF", emoji: "🍪" },
        { item: "Hot Chocolate Croissant", original: "$5", discounted: "$3.50", badge: "30% OFF", emoji: "☕" },
        { item: "Cinnamon Roll", original: "$4", discounted: "$3", badge: "25% OFF", emoji: "🍥" },
        { item: "Holiday Fruit Cake", original: "$32", discounted: "$24", badge: "25% OFF", emoji: "🎂" }
      ],
      specialOffer: "Holiday Cake Pre-orders: 20% OFF!",
      theme: "winter"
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
            Limited Time Offers
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
            Seasonal Promotions
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
            Enjoy our limited-time seasonal specials and holiday treats crafted with love
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-6 fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🍂</span>
              <span className="font-medium text-foreground">Fall Harvest</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">❄️</span>
              <span className="font-medium text-foreground">Winter Wonderland</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full shadow-soft">
              <span className="text-2xl">🎉</span>
              <span className="font-medium text-foreground">Special Offers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Promotions */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-20">
          {promotions.map((promo, index) => (
            <div
              key={promo.id}
              className={`bg-gradient-to-br ${promo.bgColor} rounded-3xl overflow-hidden shadow-large fade-in-up relative`}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full"></div>
                <div className="absolute top-1/2 right-20 w-24 h-24 bg-accent rounded-full"></div>
                <div className="absolute bottom-10 left-1/3 w-20 h-20 bg-secondary rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 relative">
                {/* Image Side */}
                <div className="relative group">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={promo.image}
                      alt={`${promo.title} - ${promo.description}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  </div>

                  {/* Period Badge */}
                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-2xl font-semibold shadow-medium">
                    {promo.period}
                  </div>

                  {/* Theme indicator */}
                  <div className="absolute bottom-6 right-6 bg-primary text-white px-4 py-2 rounded-2xl shadow-medium">
                    <span className="font-bold text-sm">{promo.theme === 'fall' ? '🍂 Fall' : '❄️ Winter'}</span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-medium">
                      <p className="text-foreground font-semibold">Limited Time Offer!</p>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12 relative">
                  <div className="mb-6">
                    <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
                      <span className="text-primary font-medium text-sm">Seasonal Special</span>
                    </div>
                    <h2 className={`text-4xl lg:text-5xl font-bold ${promo.textColor} mb-6 leading-tight`}>
                      {promo.title}
                    </h2>
                    <p className={`text-lg ${promo.textColor}/80 leading-relaxed`}>
                      {promo.description}
                    </p>
                  </div>

                  {/* Special Offer Banner */}
                  <div className={`bg-gradient-to-r ${promo.accentColor} text-white p-6 rounded-2xl mb-8 shadow-medium`}>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                        🎉
                      </div>
                      <div>
                        <p className="font-bold text-lg">Special Offer</p>
                        <p className="text-white/90">{promo.specialOffer}</p>
                      </div>
                    </div>
                  </div>

                  {/* Offers Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {promo.offers.map((offer, offerIndex) => (
                      <div
                        key={offer.item}
                        className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-medium hover-lift transition-all duration-300"
                        style={{ animationDelay: `${0.1 * offerIndex}s` }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl">
                            {offer.emoji}
                          </div>
                          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            {offer.badge}
                          </div>
                        </div>
                        <h3 className="font-bold text-foreground mb-2 text-sm">{offer.item}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-primary font-bold text-lg">{offer.discounted}</span>
                          <span className="text-muted-foreground line-through text-sm">{offer.original}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Link
                    href="/ordering"
                    className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2 shadow-2xl hover:shadow-primary/25"
                  >
                    <span>Order Now</span>
                    <span className="text-2xl">🛒</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Year-Round Offers */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Ongoing Savings
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Year-Round Specials
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              Don&apos;t miss these ongoing promotions available every day at Sweet Delights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center p-8 hover-lift fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                👥
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Family Bundle Deal</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Buy any 3 items from our menu and get 20% off the cheapest one.
                Perfect for families and gatherings!
              </p>
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full inline-block font-bold">
                Save up to $8
              </div>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🎂
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Cake Loyalty Program</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Buy 5 cakes and get your 6th one completely FREE!
                Our way of saying thank you for your continued support.
              </p>
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full inline-block font-bold">
                Save $25+
              </div>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                ☕
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Coffee & Pastry Combo</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Add a freshly brewed coffee to any pastry purchase
                for just $1. The perfect morning or afternoon treat!
              </p>
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full inline-block font-bold">
                Save $2
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
          <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-18 h-18 bg-white rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="mb-8">
            <span className="inline-block px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium text-sm mb-6 scale-in">
              Stay Updated
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 fade-in-up leading-tight">
            Never Miss a<br />
            <span className="text-background drop-shadow-lg">Special Offer!</span>
          </h2>

          <p className="text-xl sm:text-2xl text-background/90 mb-12 fade-in-up max-w-3xl mx-auto leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Sign up for our newsletter to get exclusive deals, early access to seasonal specials,
            and be the first to know about our limited-time promotions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/newsletter"
              className="bg-background hover:bg-background/90 text-primary px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-primary/25 flex items-center gap-3"
            >
              <span>Subscribe to Newsletter</span>
              <span className="text-2xl">📧</span>
            </Link>
            <div className="text-background/80 text-center">
              <p className="text-sm font-medium">Join 5,000+ happy subscribers</p>
              <p className="text-xs">Unsubscribe anytime • No spam, ever</p>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-background/80 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🎉
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">Exclusive Deals</p>
                <p className="text-sm">Members-only offers</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🕒
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">Early Access</p>
                <p className="text-sm">Be first for new promotions</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🎂
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">Birthday Perks</p>
                <p className="text-sm">Special birthday treats</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
