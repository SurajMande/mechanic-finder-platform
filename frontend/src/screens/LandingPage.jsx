import { Link } from "react-router-dom"
import {
  FiTool,
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiStar,
  FiArrowRight,
  FiZap,
  FiShield,
  FiAward,
} from "react-icons/fi"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,107,53,0.1),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(0,188,212,0.1),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
              <FiZap className="text-primary" />
              <span className="text-sm font-semibold text-primary">Fast • Reliable • Professional</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
              Find Expert Mechanics{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                On-Demand
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-2xl">
              Connect with skilled automotive professionals instantly. Fast response times, transparent pricing, and
              reliable service wherever you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/signup"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:scale-105 text-white rounded-xl font-bold text-lg transition-all inline-flex items-center justify-center gap-2 group shadow-lg"
              >
                Get Started Free
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#how-it-works"
                className="px-8 py-4 bg-card hover:bg-card/80 border-2 border-border hover:border-primary text-foreground rounded-xl font-semibold text-lg transition-all inline-flex items-center justify-center"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-secondary/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-3xl"></div>
      </section>

      <section className="py-12 bg-gradient-to-r from-card via-background to-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                500+
              </div>
              <div className="text-muted-foreground text-sm font-medium">Certified Mechanics</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent mb-2">
                10k+
              </div>
              <div className="text-muted-foreground text-sm font-medium">Jobs Completed</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                5 min
              </div>
              <div className="text-muted-foreground text-sm font-medium">Avg Response Time</div>
            </div>
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                4.8/5
              </div>
              <div className="text-muted-foreground text-sm font-medium">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get help from expert mechanics in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 hover:border-primary rounded-2xl p-8 hover:shadow-xl transition-all group">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                1
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <FiMapPin className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Submit Request</h3>
              <p className="text-muted-foreground leading-relaxed">
                Describe your vehicle issue and share your location. Our system broadcasts your request to nearby
                mechanics instantly.
              </p>
            </div>

            <div className="relative bg-gradient-to-br from-secondary/5 to-secondary/10 border-2 border-secondary/20 hover:border-secondary rounded-2xl p-8 hover:shadow-xl transition-all group">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-bold text-lg shadow-lg">
                2
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <FiClock className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Get Matched</h3>
              <p className="text-muted-foreground leading-relaxed">
                Available mechanics review your request and respond within minutes. First to accept gets the job.
              </p>
            </div>

            <div className="relative bg-gradient-to-br from-accent/5 to-accent/10 border-2 border-accent/20 hover:border-accent rounded-2xl p-8 hover:shadow-xl transition-all group">
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                3
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <FiCheckCircle className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Track & Complete</h3>
              <p className="text-muted-foreground leading-relaxed">
                Track your mechanic in real-time as they head to your location. Get your vehicle fixed professionally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive automotive repair and maintenance services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Engine Diagnostics",
              "Brake Repair",
              "Oil Change",
              "Tire Service",
              "Battery Replacement",
              "AC Repair",
              "Transmission Service",
              "Electrical Systems",
              "Emergency Roadside",
            ].map((service, index) => (
              <div
                key={index}
                className="bg-background border border-border rounded-lg p-6 hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FiTool className="text-primary text-xl flex-shrink-0" />
                  <span className="text-foreground font-medium">{service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We're committed to providing the best automotive service experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:-translate-y-2 transition-transform">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-shadow">
                <FiShield className="text-white text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Certified Professionals</h3>
              <p className="text-muted-foreground text-sm">All mechanics are verified and certified</p>
            </div>

            <div className="text-center group hover:-translate-y-2 transition-transform">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-shadow">
                <FiZap className="text-white text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Fast Response</h3>
              <p className="text-muted-foreground text-sm">Average 5 minute response time</p>
            </div>

            <div className="text-center group hover:-translate-y-2 transition-transform">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-shadow">
                <FiMapPin className="text-white text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Real-Time Tracking</h3>
              <p className="text-muted-foreground text-sm">Track your mechanic's location live</p>
            </div>

            <div className="text-center group hover:-translate-y-2 transition-transform">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-2xl transition-shadow">
                <FiAward className="text-white text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Quality Guaranteed</h3>
              <p className="text-muted-foreground text-sm">Satisfaction guaranteed on all services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg">Real reviews from real customers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "John Smith",
                role: "Vehicle Owner",
                rating: 5,
                review: "Amazing service! Got help within minutes and the mechanic was professional and skilled.",
              },
              {
                name: "Sarah Johnson",
                role: "Vehicle Owner",
                rating: 5,
                review: "So convenient! No more waiting at repair shops. The mechanic came to me and fixed everything.",
              },
              {
                name: "Mike Williams",
                role: "Mechanic Partner",
                rating: 5,
                review: "Great platform for mechanics. Steady work and fair compensation. Highly recommend!",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-background border border-border rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="text-primary fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">"{testimonial.review}"</p>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 bg-gradient-to-r from-primary via-secondary to-accent overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/200153/defender-right-front-three-quarter.jpeg?isig=0&q=80')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 text-balance">Ready to Get Started?</h2>
          <p className="text-white/90 text-lg mb-8 text-pretty">
            Join thousands of satisfied customers and mechanics on our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup?role=user"
              className="px-8 py-4 bg-white hover:bg-white/90 text-foreground rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              I Need a Mechanic
            </Link>
            <Link
              to="/signup?role=mechanic"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/40 rounded-xl font-bold text-lg transition-all"
            >
              I Am a Mechanic
            </Link>
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </section>

      <Footer />
    </div>
  )
}

export default LandingPage
