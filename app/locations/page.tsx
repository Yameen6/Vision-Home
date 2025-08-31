import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Phone, Users, TrendingUp, Home, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function LocationsPage() {
  const locations = [
    {
      city: "Lahore",
      province: "Punjab",
      description: "Pakistan's cultural capital with thriving residential and commercial markets",
      highlights: ["DHA Lahore", "Gulberg", "Model Town", "Johar Town"],
      properties: "2,500+",
      growth: "+15%",
      featured: true,
      image: "/lahore-city-skyline-with-modern-buildings.png",
    },
    {
      city: "Islamabad",
      province: "Federal Capital",
      description: "The planned capital city with premium residential sectors and government housing",
      highlights: ["F-Series Sectors", "G-Series Sectors", "DHA Islamabad", "Bahria Town"],
      properties: "1,800+",
      growth: "+18%",
      featured: true,
      image: "/islamabad-modern-architecture-and-green-spaces.png",
    },
    {
      city: "Gujranwala",
      province: "Punjab",
      description: "Industrial hub with growing residential developments and investment opportunities",
      highlights: ["Model Town", "Satellite Town", "Civil Lines", "Peoples Colony"],
      properties: "900+",
      growth: "+12%",
      featured: false,
      image: "/gujranwala-residential-area-with-modern-homes.png",
    },
    {
      city: "Faisalabad",
      province: "Punjab",
      description: "Major textile center with expanding residential and commercial sectors",
      highlights: ["Peoples Colony", "Gulberg", "Samanabad", "Millat Town"],
      properties: "1,200+",
      growth: "+10%",
      featured: false,
      image: "/faisalabad-urban-development-and-residential-areas.png",
    },
    {
      city: "Multan",
      province: "Punjab",
      description: "Historic city with modern developments and growing real estate market",
      highlights: ["Cantt Area", "Gulgasht Colony", "New Multan", "Shah Rukn-e-Alam Colony"],
      properties: "800+",
      growth: "+8%",
      featured: false,
      image: "/multan-historic-and-modern-architecture-blend.png",
    },
    {
      city: "Sialkot",
      province: "Punjab",
      description: "Export-oriented industrial city with quality residential developments",
      highlights: ["Cantt Area", "Model Town", "Allama Iqbal Town", "Paris Road"],
      properties: "600+",
      growth: "+9%",
      featured: false,
      image: "/sialkot-residential-neighborhoods-and-modern-homes.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-primary">Vision Home</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="/locations" className="text-primary font-medium">
                Locations
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Button variant="default" size="sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              Serving Major Pakistani Cities
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Our <span className="text-primary">Locations</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Vision Home operates across Pakistan's major metropolitan areas, providing local expertise and
              comprehensive real estate services in each market.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Locations */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Markets</h2>
              <p className="text-lg text-muted-foreground">
                Our primary markets with the highest activity and growth potential
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {locations
                .filter((location) => location.featured)
                .map((location, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={location.image || "/placeholder.svg"}
                        alt={`${location.city} real estate market`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary">Featured Market</Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-2xl flex items-center gap-2">
                            <MapPin className="h-5 w-5 text-primary" />
                            {location.city}
                          </CardTitle>
                          <CardDescription className="text-base mt-1">{location.province}</CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Market Growth</div>
                          <div className="text-lg font-semibold text-accent">{location.growth}</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{location.description}</p>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <Home className="h-4 w-4 text-primary" />
                          <div>
                            <div className="text-sm text-muted-foreground">Properties</div>
                            <div className="font-semibold">{location.properties}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-accent" />
                          <div>
                            <div className="text-sm text-muted-foreground">Growth Rate</div>
                            <div className="font-semibold text-accent">{location.growth}</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-2">Popular Areas:</h4>
                        <div className="flex flex-wrap gap-2">
                          {location.highlights.map((area, areaIndex) => (
                            <Badge key={areaIndex} variant="outline" className="text-xs">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full group-hover:bg-primary/90 transition-colors">
                        Explore {location.city} Properties
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Locations Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">All Service Areas</h2>
              <p className="text-lg text-muted-foreground">
                Complete coverage across Pakistan's major cities with local expertise
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((location, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        {location.city}
                      </CardTitle>
                      {location.featured && <Star className="h-4 w-4 fill-accent text-accent" />}
                    </div>
                    <CardDescription className="text-sm">{location.province}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <Home className="h-3 w-3 text-primary" />
                        <span className="text-muted-foreground">Properties:</span>
                        <span className="font-medium">{location.properties}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-3 w-3 text-accent" />
                        <span className="text-muted-foreground">Growth:</span>
                        <span className="font-medium text-accent">{location.growth}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {location.highlights.slice(0, 2).map((area, areaIndex) => (
                        <Badge key={areaIndex} variant="outline" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                      {location.highlights.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{location.highlights.length - 2} more
                        </Badge>
                      )}
                    </div>

                    <Button variant="outline" size="sm" className="w-full bg-transparent">
                      View {location.city} Listings
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local Expertise Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Local Market Expertise</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our deep understanding of each market ensures you get the best opportunities and pricing
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Local Teams</h3>
                <p className="text-muted-foreground">
                  Dedicated agents in each city with intimate knowledge of neighborhoods, pricing, and market trends.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Market Analysis</h3>
                <p className="text-muted-foreground">
                  Real-time market data and analysis to help you make informed decisions about buying, selling, or
                  investing.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Area Specialization</h3>
                <p className="text-muted-foreground">
                  Specialized knowledge of premium developments, upcoming projects, and investment hotspots in each
                  location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Properties in Your City</h2>
            <p className="text-xl mb-8 opacity-90">
              Connect with our local experts to discover the best real estate opportunities in your preferred location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="text-lg px-8">
                <Phone className="mr-2 h-5 w-5" />
                Call +92 (300) 3750142
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                asChild
              >
                <Link href="/contact">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-primary">Vision Home</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Your trusted partner for all real estate needs across Pakistan. From buying and selling to renovation
                and construction.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Locations</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Lahore</li>
                <li>Islamabad</li>
                <li>Gujranwala</li>
                <li>Faisalabad</li>
                <li>Multan</li>
                <li>Sialkot</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>+92 (300) 3750142</li>
                <li>homevision@gmail.com</li>
                <li>Gold Palace Plaza, Floor 2</li>
                <li>DHA Walton Road, Lahore</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Vision Home. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
