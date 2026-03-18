import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-indigo text-cream py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-light tracking-wide mb-3">
              Lungi
            </h3>
            <p className="text-black text-sm leading-relaxed font-light">
              Comfort woven into tradition. Heritage refined for today.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium mb-4 text-cream">Explore</h4>
            <ul className="text-sm space-y-2 flex flex-col items-start">
              <li>
                <a
                  href="#what-is-lungi-section"
                  className="text-cream/80 hover:text-gold transition text-left"
                >
                  What is a Lungi?
                </a>
              </li>
              <li>
                <a
                  href="#brand-story-section"
                  className="text-cream/80 hover:text-gold transition text-left"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#products-section"
                  className="text-cream/80 hover:text-gold transition text-left"
                >
                  Collections
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4 text-cream">Connect</h4>
            <ul className="text-sm space-y-2">
              <li>
                <a
                  href="mailto:hello@lungi.co"
                  className="text-[#e8e4dd] hover:text-gold transition"
                >
                  hello@lungi.co
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/lungi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#e8e4dd] hover:text-gold transition"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/lungi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#e8e4dd] hover:text-gold transition"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#e8e4dd]/20 pt-8 text-center text-[#c9c5bc] text-sm">
          <p>&copy; {currentYear} Lungi. All rights reserved.</p>
          <p className="mt-3">
            <Link
              to="/privacy"
              className="text-[#c9c5bc] hover:text-gold transition"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
