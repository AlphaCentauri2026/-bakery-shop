import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Our Heritage & Passion
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-8 fade-in-up">
              Our Story
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed fade-in-up" style={{ animationDelay: '0.2s' }}>
              A passion for baking that started over two decades ago, crafting memories one loaf at a time
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image Side */}
            <div className="relative group slide-in-left">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-large hover-lift">
                <Image
                  src="/images/website assets/Baker_smiling_while_holding_a_tray_of_fresh_0.jpg"
                  alt="Our master baker smiling while holding a tray of fresh baked goods"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                {/* Decorative elements */}
                <div className="absolute top-6 right-6 w-12 h-12 bg-primary/20 rounded-full backdrop-blur-sm flex items-center justify-center text-2xl">
                  👩‍🍳
                </div>
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-medium">
                  <p className="text-foreground font-semibold text-sm">20+ Years Experience</p>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="space-y-8 slide-in-right">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                  <span className="text-primary font-medium text-sm">🏆 Award-Winning Bakery</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  A Family Tradition<br />
                  <span className="text-primary">Since 2004</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Sweet Delights Bakery was founded by Maria Rodriguez, a passionate baker who learned
                  the art of bread-making from her grandmother in a small village in Italy. What started
                  as a small family business has grown into Sweet Town&apos;s beloved bakery, known for our
                  authentic European-style breads and pastries.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Today, we continue to honor those traditions while embracing modern techniques,
                  ensuring every loaf, pastry, and cake that leaves our ovens carries the same love
                  and craftsmanship that started it all.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground">
                  Our Core Values
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl shadow-medium hover-lift">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      ✨
                    </div>
                    <h4 className="font-bold text-foreground mb-2">Quality First</h4>
                    <p className="text-muted-foreground text-sm">We never compromise on ingredients or techniques</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-medium hover-lift" style={{ animationDelay: '0.1s' }}>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      🌱
                    </div>
                    <h4 className="font-bold text-foreground mb-2">Sustainability</h4>
                    <p className="text-muted-foreground text-sm">Supporting local farmers and sustainable practices</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-medium hover-lift" style={{ animationDelay: '0.2s' }}>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      👨‍👩‍👧‍👦
                    </div>
                    <h4 className="font-bold text-foreground mb-2">Community</h4>
                    <p className="text-muted-foreground text-sm">Building connections through our daily fresh breads</p>
                  </div>

                  <div className="bg-white p-6 rounded-2xl shadow-medium hover-lift" style={{ animationDelay: '0.3s' }}>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-2xl">
                      🎨
                    </div>
                    <h4 className="font-bold text-foreground mb-2">Craftsmanship</h4>
                    <p className="text-muted-foreground text-sm">Honoring traditional baking methods</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary/20 to-primary/5 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-32 translate-y-32"></div>

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              Our Evolution
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up" style={{ animationDelay: '0.2s' }}>
              From humble beginnings to becoming Sweet Town&apos;s beloved bakery
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden md:block"></div>

            <div className="space-y-12">
              <div className="flex items-start space-x-8 fade-in-up">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-large hover-lift">
                  2004
                </div>
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-medium hover-lift">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                      🌟
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">The Beginning</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Maria opens her first small bakery in downtown Sweet Town with just a few ovens and a dream.
                    What started as a passion project quickly became a community favorite.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-large hover-lift">
                  2010
                </div>
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-medium hover-lift">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                      🏆
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Growth & Recognition</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We expand our location and introduce our signature sourdough bread, winning our first local baking award.
                    This marked the beginning of our reputation for exceptional quality.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-8 fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-large hover-lift">
                  2018
                </div>
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-medium hover-lift">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                      💻
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Digital Transformation</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Launch of our online ordering system, making our artisanal goods accessible to more customers.
                    We embraced technology while maintaining our commitment to fresh, handmade products.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-8 fade-in-up" style={{ animationDelay: '0.6s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold shadow-large hover-lift">
                  2024
                </div>
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-medium hover-lift">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                      ❤️
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Today & Tomorrow</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    A beloved community institution, still baking fresh every morning with the same passion and care.
                    We&apos;re excited to continue serving Sweet Town with the finest baked goods for generations to come.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-medium text-sm mb-6 scale-in">
              The Heart of Our Bakery
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 fade-in-up">
              Meet Our Artisan Team
            </h2>
            <p className="text-xl text-muted-foreground fade-in-up max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
              The talented individuals who pour their passion into every loaf, pastry, and cake
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-3xl shadow-medium hover-lift fade-in-up">
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                  👩‍🍳
                </div>
                <h3 className="text-2xl font-bold mb-2 text-primary">Maria Rodriguez</h3>
                <p className="text-foreground font-semibold mb-4">Founder & Master Baker</p>
                <p className="text-muted-foreground leading-relaxed">
                  With over 30 years of baking experience, Maria oversees all our artisanal breads.
                  Her traditional techniques ensure every loaf meets our exacting standards.
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium">
                    30+ Years Experience
                  </div>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-3xl shadow-medium hover-lift fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                  👨‍🍳
                </div>
                <h3 className="text-2xl font-bold mb-2 text-primary">Carlos Mendez</h3>
                <p className="text-foreground font-semibold mb-4">Pastry Chef</p>
                <p className="text-muted-foreground leading-relaxed">
                  Specializes in French pastries and wedding cakes with artistic precision.
                  His creations have won numerous regional baking competitions.
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium">
                    Award-Winning Pastry Chef
                  </div>
                </div>
              </div>
            </div>

            <div className="group">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-8 rounded-3xl shadow-medium hover-lift fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                  👩‍💼
                </div>
                <h3 className="text-2xl font-bold mb-2 text-primary">Elena Thompson</h3>
                <p className="text-foreground font-semibold mb-4">Operations Manager</p>
                <p className="text-muted-foreground leading-relaxed">
                  Ensures smooth operations and maintains our commitment to quality service.
                  Elena&apos;s attention to detail keeps everything running seamlessly.
                </p>
                <div className="mt-6 flex justify-center">
                  <div className="px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium">
                    Operations Excellence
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
