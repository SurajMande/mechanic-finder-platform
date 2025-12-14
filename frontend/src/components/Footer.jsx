import { FiTool, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi"

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <FiTool className="text-primary text-2xl" />
              <span className="text-xl font-bold text-foreground">MechanicFinder</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Connecting vehicle owners with skilled mechanics on-demand. Fast, reliable, and professional automotive
              services at your fingertips.
            </p>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-foreground font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary flex items-center justify-center text-foreground hover:text-primary-foreground transition-all"
              >
                <FiFacebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary flex items-center justify-center text-foreground hover:text-primary-foreground transition-all"
              >
                <FiTwitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary flex items-center justify-center text-foreground hover:text-primary-foreground transition-all"
              >
                <FiInstagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-muted hover:bg-primary flex items-center justify-center text-foreground hover:text-primary-foreground transition-all"
              >
                <FiLinkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} MechanicFinder. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
