"use client"

import { Facebook, Instagram,Youtube } from "lucide-react"

export default function Footer() {

  const openLink = (type:string) => {
    let url;

    switch (type) {
      case 'map':
        url = "https://maps.app.goo.gl/ub6mtSHrvNBwKkFv9";
        break;
      case 'phone':

        url = `tel:${9843543996}`;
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

  return (
    <footer className="bg-secondary/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">EC</span>
              </div>
              <span className="font-bold text-lg">ELITE COMBAT</span>
            </div>
            <p className="text-sm text-muted-foreground">Transform your body and mind with world-class MMA training.</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold">Follow Us</h4>
            <div className="flex gap-4">
              <button
                  onClick={() =>openLink('instagram')}
                className=" cursor-pointer w-10 h-10 bg-card rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook size={20} />
              </button>
              <button
                  onClick={() =>openLink('instagram')}
                className=" cursor-pointer w-10 h-10 bg-card rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram size={20} />
              </button>
              <button
                  aria-label="Send an Youtube to https://https://www.youtube.com/@vardanpdpradhan6974"
                  role="link"
                  onClick={() =>openLink('youtube')}

                  className="cursor-pointer w-10 h-10 bg-card rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2025 Elite Combat. All rights reserved.</p>
          <p>Built with passion for MMA warriors 🥊</p>
        </div>
      </div>
    </footer>
  )
}
