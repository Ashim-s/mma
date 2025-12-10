"use client"

import { Star } from "lucide-react"

const instructors = [
  {
    name: 'Vardan Prasad Pradhan',
    specialty: "Kickboxing & MMA & Wrestling",
    experience: "15 years",
    rating: 4.9,
    image: "/vardhan.webp",
  },
  {
    name: "Kyokushin Pradhan",
    specialty: "Kickboxing Karate & MMA & Wrestling",
    experience: "12 years",
    rating: 4.95,
    image: "/kyoshin.webp",
  },
  // {
  //   name: "Chen Wei",
  //   specialty: "Kickboxing & Flexibility",
  //   experience: "10 years",
  //   rating: 4.85,
  //   image: "/professional-kickboxing-instructor-muay-thai-train.jpg",
  // },
  // {
  //   name: 'James "The Lion" Rhodes',
  //   specialty: "MMA & Conditioning",
  //   experience: "18 years",
  //   rating: 4.92,
  //   image: "/professional-mma-fighter-coach-conditioning.jpg",
  // },
]

export default function Instructors() {
  return (
    <section id="instructors" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            World-Class <span className="text-primary">Instructors</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn from champions and experienced trainers who have competed at the highest levels
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((instructor, index) => (
            <div
              key={instructor.name}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Image */}
              <div className="relative h-auto overflow-hidden bg-muted">
                <img
                  src={instructor.image || "/placeholder.svg"}
                  alt={instructor.name}
                  className="w-full h-full object-cover group-hover:scale-90 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-lg">{instructor.name}</h3>
                  <p className="text-sm text-primary font-semibold">{instructor.specialty}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{instructor.experience}</span>
                  <div className="flex items-center gap-1">
                    <Star size={16} className="fill-primary text-primary" />
                    <span className="text-sm font-semibold">{instructor.rating}</span>
                  </div>
                </div>

                <button className="cursor-pointer w-full py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors font-medium">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
