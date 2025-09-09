import Image from "next/image";
import Link from "next/link";

export default function Products() {
  const productCategories = [
    {
      id: "bread",
      title: "Artisan Breads",
      image: "/images/website assets/Closeup_of_artisanal_bread_loaves_stacked_o_0.jpg",
      description: "Freshly baked sourdough, baguettes, and specialty breads using traditional methods and premium ingredients.",
      items: ["Sourdough Loaf", "French Baguette", "Whole Wheat Bread", "Rye Bread", "Ciabatta"],
      icon: "🥖",
      features: ["Hand-kneaded daily", "Slow-fermented", "No preservatives", "Locally sourced flour"],
      price: "Starting at $6.99"
    },
    {
      id: "pastries",
      title: "Delicious Pastries",
      image: "/images/website assets/Assortment_of_fresh_pastries_like_croissant_0.jpg",
      description: "Buttery croissants, danishes, and morning pastries baked fresh every morning with imported European butter.",
      items: ["Butter Croissant", "Chocolate Croissant", "Almond Danish", "Blueberry Danish", "Pain au Chocolat"],
      icon: "🥐",
      features: ["European butter", "Fresh daily", "Artisan techniques", "Hand-laminated"],
      price: "Starting at $4.50"
    },
    {
      id: "cakes",
      title: "Celebration Cakes",
      image: "/images/website assets/Beautifully_decorated_cakes_displayed_in_a_0.jpg",
      description: "Custom cakes for every occasion, from birthdays to weddings and special events, made with love and care.",
      items: ["Vanilla Butter Cake", "Chocolate Cake", "Red Velvet Cake", "Lemon Cake", "Wedding Cakes"],
      icon: "🍰",
      features: ["Custom designs", "Fresh ingredients", "Same-day pickup", "Allergen-friendly options"],
      price: "Starting at $35.00"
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
            Freshly Baked Every Day
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
            Our Products
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover our range of freshly baked goods, crafted with care and the finest ingredients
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
              <span className="font-medium text-foreground">Celebration Cakes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Gallery */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-24">
            {productCategories.map((category, index) => (
              <div
                key={category.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? 'lg:grid-cols-2' : ''
                }`}
              >
                {/* Image Side */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''} fade-in-up`}>
                  <div className="relative group">
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-large hover-lift">
                      <Image
                        src={category.image}
                        alt={`${category.title} - ${category.description}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                      {/* Floating elements */}
                      <div className="absolute top-6 left-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl shadow-medium">
                        {category.icon}
                      </div>
                      <div className="absolute bottom-6 right-6 bg-primary text-white px-4 py-2 rounded-2xl shadow-medium">
                        <span className="font-bold text-sm">{category.price}</span>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-medium">
                          <p className="text-foreground font-semibold">View Details</p>
                        </div>
                      </div>
                    </div>

                    {/* Features badges */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {category.features.slice(0, 3).map((feature, featureIndex) => (
                        <span
                          key={feature}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                          style={{ animationDelay: `${featureIndex * 0.1}s` }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} space-y-8 fade-in-up`} style={{ animationDelay: '0.2s' }}>
                  <div className="space-y-4">
                    <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                      <span className="text-primary font-medium text-sm">Premium Quality</span>
                    </div>
                    <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                      {category.title}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Product List */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-semibold text-foreground">Popular Items:</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {category.items.map((item, itemIndex) => (
                        <div
                          key={item}
                          className="flex items-center p-3 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors duration-300 group cursor-pointer"
                          style={{ animationDelay: `${0.1 * itemIndex}s` }}
                        >
                          <span className="text-primary mr-3 text-lg group-hover:scale-110 transition-transform duration-300">•</span>
                          <span className="text-foreground font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/ordering"
                      className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2"
                    >
                      <span>Order Now</span>
                      <span>🛒</span>
                    </Link>
                    <button className="btn-secondary text-lg px-8 py-4">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Why Choose Sweet Delights
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              What Makes Us Special
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              Every item is prepared with attention to detail and quality that sets us apart
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="card text-center p-8 hover-lift fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🌅
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Baked Fresh Daily</h3>
              <p className="text-muted-foreground leading-relaxed">
                Everything prepared fresh each morning, ensuring peak freshness and flavor in every bite
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🌾
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Premium Ingredients</h3>
              <p className="text-muted-foreground leading-relaxed">
                Only the finest flours, organic eggs, and natural sweeteners for authentic, unforgettable taste
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                👨‍🍳
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Expert Bakers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Decades of experience in traditional baking techniques, passed down through generations
              </p>
            </div>

            <div className="card text-center p-8 hover-lift fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                🎨
              </div>
              <h3 className="text-xl font-bold mb-4 text-primary">Artisan Quality</h3>
              <p className="text-muted-foreground leading-relaxed">
                Handcrafted with traditional methods and attention to detail in every single item
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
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
              Ready to Experience the Difference?
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 fade-in-up leading-tight">
            Ready to Try Our<br />
            <span className="text-background drop-shadow-lg">Fresh Bakes?</span>
          </h2>

          <p className="text-xl sm:text-2xl text-background/90 mb-12 fade-in-up max-w-3xl mx-auto leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Visit us today or place your order online for pickup and delivery.
            Taste the difference that tradition and quality make.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/ordering"
              className="bg-background hover:bg-background/90 text-primary px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-primary/25 flex items-center gap-3"
            >
              <span>Order Online Now</span>
              <span className="text-2xl">🛒</span>
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center gap-3"
            >
              <span>Find Our Location</span>
              <span className="text-2xl">📍</span>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-background/80 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                ⭐
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">4.9/5</p>
                <p className="text-sm">Customer Rating</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🥖
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">20+</p>
                <p className="text-sm">Years Experience</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                🏆
              </div>
              <div className="text-center">
                <p className="font-bold text-lg">50+</p>
                <p className="text-sm">Awards Won</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
