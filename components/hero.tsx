"use client"

interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 to-background" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fadeInUp">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold">
                🥊 ELITE TRAINING
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
                Become a Combat <span className="text-primary">Champion</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Train with world-class instructors and transform your body and mind. Master MMA, boxing, kickboxing, and
                Brazilian Jiu-Jitsu.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveSection("courses")}
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-all transform hover:scale-105 active:scale-95"
              >
                Explore Courses
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Active Members</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Expert Coaches</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Disciplines</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 lg:h-full min-h-96 animate-slideInRight">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl overflow-hidden">
              <img
                src="/mma-fighter-in-action-aggressive-stance.jpg"
                alt="MMA Fighter Training"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            {/* Glowing accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/30 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
