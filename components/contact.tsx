"use client"
import { useState } from "react";

import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });


  const openLink = (type:string) => {
    let url;

    switch (type) {
      case 'map':
        url = "https://share.google/nveksDnv6cgTtTbrC";
        break;
      case 'phone':

        url = `tel:${9843460533}`;
        break;
      case 'email':
        url = `mailto:asim.karki.ak8@gmail.com`;
        break;
      case 'youtube':
        url = `https://www.youtube.com/@vardanpdpradhan6974`;
        break;
      case 'instagram':
        url = `https://www.instagram.com/kyokushinpradhan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==`;
        break;
      default:
        console.error("Unknown link type provided.");
        return;
    }

    // Open the URL in a new tab securely
    window.open(url, "_blank", "noopener noreferrer");
  };


  const handleSubmit = (e:any) => {
    e.preventDefault();

    const phone = "9779843460533"; // Your WhatsApp number
    const text = encodeURIComponent(`Name: ${form?.firstName} ${form?.lastName}\nEmail: ${form.email}\nMessage: ${form?.message}`);

    const url = `https://wa.me/${phone}?text=${text}`;
    window.open(url, "_blank");
  };
  const handleChange = (e:any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-balance">
                Get in <span className="text-primary">Touch</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Have questions? Our team is ready to help you start your fighting journey.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-muted-foreground cursor-pointer"   onClick={() =>openLink('phone')}>+977 9843543996</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">contact@elitecombat.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-muted-foreground cursor-pointer"   onClick={() =>openLink('map')}>
                    Patan
                    <br />
                    Hardik Fitness Club
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-card border border-border rounded-xl p-8 space-y-6">
            <h3 className="text-2xl font-bold">Send us a Message</h3>

            <form className="space-y-4"  onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={handleChange}
                  className="px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={handleChange}
                  className="px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
              />

              <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors"
              />

              <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                placeholder="Message"
                rows={5}
                className="w-full px-4 py-3 bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none transition-colors resize-none"
              />

              <button
                type="submit"
                className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
