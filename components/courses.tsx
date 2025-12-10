"use client"

import { Clock, Users, Trophy } from "lucide-react"

const courses = [
  {
    title: "Kick Boxing",
    image: "/kickboxing.webp",
    level: "Beginner",
    duration: "8 weeks",
    students: "10",
    description: "Learn proper stance, footwork, and striking techniques from basics to advanced combinations.",
  },
  {
    title: "MMA",
    image: "/mma.webp",
    level: "Beginner",
    duration: "12 weeks",
    students: "10",
    description: "Master essential grappling techniques, submissions, and positional control.",
  },
  {
    title: "Wrestling",
    image: "/wrestling2.webp",
    level: "Intermediate",
    duration: "10 weeks",
    students: "4",
    description: "Combine punching and kicking techniques with high-intensity cardio conditioning.",
  },
  {
    title: "MMA Competition Prep",
    image: "/mma-fight-camp-training-mixed-martial-arts.jpg",
    level: "Advanced",
    duration: "16 weeks",
    students: "10",
    description: "Comprehensive training for aspiring fighters including wrestling, striking, and fight strategy.",
  },
  {
    title: "Fitness & Conditioning",
    image: "/fitness.webp",
    level: "All Levels",
    duration: "6 weeks",
    students: "10",
    description: "Build strength, endurance, and athleticism with MMA-specific conditioning routines.",
  },
  {
    title: "Kids MMA Program",
    image: "/kids.webp",
    level: "Kids (6-12)",
    duration: "Ongoing",
    students: "5",
    description: "Fun and safe introduction to martial arts for children with focus on discipline and confidence.",
  },
];

const handleSubmit = (e:any,title:string) => {
  e.preventDefault();

  const phone = "9779843460533"; // Your WhatsApp number
  const text = encodeURIComponent(`Enquiry on ${title} enrollment `);

  const url = `https://wa.me/${phone}?text=${text}`;
  window.open(url, "_blank");
};

export default function Courses() {
  return (
    <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Featured <span className="text-primary">Courses</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our comprehensive programs designed for every skill level
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-2"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Course Image */}
              <div className="relative h-70 overflow-hidden bg-muted">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-90 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary px-3 py-1 rounded-full text-xs font-semibold">
                  {course.level}
                </div>
              </div>

              {/* Course Info */}
              <div className="p-6 space-y-4">
                <h3 className="font-bold text-lg">{course.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{course.description}</p>

                {/* Meta Info */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock size={16} className="text-primary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Users size={16} className="text-primary" />
                    <span>{course.students} Students</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Trophy size={16} className="text-primary" />
                    <span>Certificate</span>
                  </div>
                </div>

                <button onClick={(event)=>{handleSubmit(event,course.title)}} className="cursor-pointer w-full py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
