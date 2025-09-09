import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/website assets/Bright_and_inviting_artisan_bakery_interior_0.jpg"
            alt="Bright and inviting artisan bakery interior showcasing our fresh baked goods"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          {/* Enhanced Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/30 to-primary/20"></div>
          {/* Decorative elements */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-32 right-16 w-24 h-24 bg-accent/20 rounded-full blur-lg"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full text-primary font-medium text-sm mb-6 fade-in-up">
              🏆 Award-Winning Artisanal Bakery
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold mb-8 fade-in-up leading-tight">
            Freshly Baked,<br />
            <span className="text-primary drop-shadow-lg">Every Day</span>
          </h1>

          <p className="text-xl sm:text-2xl lg:text-3xl mb-12 text-secondary/90 fade-in-up max-w-3xl mx-auto leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Artisanal breads, pastries, and cakes crafted with traditional methods and the finest ingredients
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link
              href="/products"
              className="btn-primary text-lg px-10 py-5 shadow-2xl hover:shadow-primary/25"
            >
              🍞 Explore Our Products
            </Link>

            <Link
              href="/ordering"
              className="btn-secondary text-lg px-10 py-5 shadow-2xl"
            >
              🛒 Order Online Now
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-secondary/80 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="font-medium">4.9/5 Customer Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🥖</span>
              <span className="font-medium">Baked Fresh Daily</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <span className="font-medium">Award-Winning Quality</span>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="w-8 h-12 border-3 border-white/70 rounded-full flex justify-center hover:border-primary transition-colors duration-300 cursor-pointer group">
            <div className="w-1.5 h-4 bg-white/70 rounded-full mt-3 animate-bounce group-hover:bg-primary transition-colors duration-300"></div>
          </div>
          <p className="text-white/60 text-sm mt-3 font-medium">Scroll to explore</p>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-secondary/20 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-24 -translate-x-24"></div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Welcome to Our Bakery Family
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 fade-in-up">
              Sweet Delights Bakery
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
              For over 20 years, we&apos;ve been crafting the finest baked goods using traditional methods
              and the highest quality ingredients. Every item is baked fresh daily in our artisanal bakery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center p-8 hover-lift scale-in">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                🌾
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Premium Ingredients</h3>
              <p className="text-muted-foreground leading-relaxed">
                We source the finest flours, organic eggs, and natural sweeteners for authentic flavor
                that brings back memories of traditional baking.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                👨‍🍳
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Master Bakers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our experienced bakers bring decades of expertise to every loaf and pastry,
                honoring time-honored techniques passed down through generations.
              </p>
            </div>

            <div className="card text-center p-8 hover-lift scale-in" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                🕒
              </div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Baked Fresh Daily</h3>
              <p className="text-muted-foreground leading-relaxed">
                Everything is prepared fresh each morning, ensuring peak freshness and flavor.
                What you buy today was baked today - that&apos;s our promise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Today&apos;s Fresh Selection
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up" style={{ animationDelay: '0.2s' }}>
              Handcrafted with love, available for pickup or delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-large hover-lift mb-6">
                <Image
                  src="/images/website assets/Closeup_of_artisanal_bread_loaves_stacked_o_0.jpg"
                  alt="Fresh artisan bread loaves stacked beautifully"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-bold">Artisan Breads</h3>
                  <p className="text-sm">Fresh sourdough & baguettes</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">🥖 Artisan Breads</h3>
              <p className="text-muted-foreground">Fresh sourdough, baguettes, and specialty breads baked daily</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-large hover-lift mb-6">
                <Image
                  src="/images/website assets/Assortment_of_fresh_pastries_like_croissant_0.jpg"
                  alt="Beautiful assortment of fresh pastries and croissants"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-bold">Pastries</h3>
                  <p className="text-sm">Buttery croissants & danishes</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">🥐 Fresh Pastries</h3>
              <p className="text-muted-foreground">Buttery croissants, danishes, and morning pastries</p>
            </div>

            <div className="group cursor-pointer">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-large hover-lift mb-6">
                <Image
                  src="/images/website assets/Beautifully_decorated_cakes_displayed_in_a_0.jpg"
                  alt="Beautifully decorated celebration cakes on display"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-bold">Celebration Cakes</h3>
                  <p className="text-sm">Custom cakes for every occasion</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">🍰 Celebration Cakes</h3>
              <p className="text-muted-foreground">Custom cakes for birthdays, weddings, and special occasions</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary text-lg px-8 py-4">
              View All Products →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
