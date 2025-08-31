import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  MessageSquare,
  Send,
  Star,
  AlertTriangle,
  ThumbsUp,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react"
import Link from "next/link"

export default function FeedbackPage() {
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
              <Link href="/locations" className="text-foreground hover:text-primary transition-colors">
                Locations
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link href="/feedback" className="text-primary font-medium">
                Feedback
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
              Your Voice Matters
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Feedback & <span className="text-primary">Complaints</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
              Help us improve our services by sharing your experience. Your feedback is valuable and helps us serve you
              better.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Feedback Types */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Feedback Types</h2>
                  <p className="text-muted-foreground">
                    Choose the type of feedback that best describes your experience with Vision Home.
                  </p>
                </div>

                <div className="space-y-4">
                  <Card className="border-accent/20">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                          <ThumbsUp className="h-5 w-5 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Positive Feedback</h3>
                          <p className="text-sm text-muted-foreground">Share your great experience</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-primary/20">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <MessageSquare className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Suggestions</h3>
                          <p className="text-sm text-muted-foreground">Help us improve our services</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-destructive/20">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="h-5 w-5 text-destructive" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Complaints</h3>
                          <p className="text-sm text-muted-foreground">Report issues or concerns</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Feedback Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <MessageSquare className="h-6 w-6 text-primary" />
                      Submit Your Feedback
                    </CardTitle>
                    <CardDescription>
                      We read every feedback and respond within 48 hours. Your input helps us improve our services.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" placeholder="Enter your full name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" placeholder="Enter your email" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number (Optional)</Label>
                        <Input id="phone" type="tel" placeholder="Enter your phone number" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="feedbackType">Feedback Type</Label>
                        <select
                          id="feedbackType"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select feedback type</option>
                          <option value="positive">Positive Feedback</option>
                          <option value="suggestion">Suggestion for Improvement</option>
                          <option value="complaint">Complaint</option>
                          <option value="general">General Inquiry</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Related Service</Label>
                        <select
                          id="service"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="">Select related service</option>
                          <option value="buying">Property Buying</option>
                          <option value="selling">Property Selling</option>
                          <option value="renovation">Home Renovation</option>
                          <option value="construction">New Construction</option>
                          <option value="customer-service">Customer Service</option>
                          <option value="website">Website Experience</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="rating">Overall Rating</Label>
                        <div className="flex items-center space-x-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              className="text-muted-foreground hover:text-accent transition-colors"
                            >
                              <Star className="h-6 w-6" />
                            </button>
                          ))}
                          <span className="text-sm text-muted-foreground ml-2">Click to rate</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Your Feedback</Label>
                        <Textarea
                          id="message"
                          placeholder="Please share your detailed feedback, suggestions, or concerns. Be as specific as possible to help us understand and address your input effectively."
                          className="min-h-[150px]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="improvements">Suggestions for Improvement (Optional)</Label>
                        <Textarea
                          id="improvements"
                          placeholder="What specific improvements would you like to see? How can we better serve you in the future?"
                          className="min-h-[100px]"
                        />
                      </div>

                      <Button type="submit" className="w-full" size="lg">
                        <Send className="mr-2 h-5 w-5" />
                        Submit Feedback
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Your Feedback Matters */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Your Feedback Matters</h2>
              <p className="text-lg text-muted-foreground">
                Your input directly influences how we improve our services and customer experience
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <ThumbsUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Service Enhancement</h3>
                <p className="text-muted-foreground">
                  Your feedback helps us identify areas for improvement and enhance our service quality.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <MessageSquare className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Direct Communication</h3>
                <p className="text-muted-foreground">
                  We respond to every feedback personally and work to address your concerns promptly.
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Continuous Improvement</h3>
                <p className="text-muted-foreground">
                  Your suggestions drive our innovation and help us stay ahead in the real estate market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with Social Media */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-primary">Vision Home</span>
              </div>
              <p className="text-muted-foreground mb-6">
                Your trusted partner for all real estate needs across Pakistan. From buying and selling to renovation
                and construction.
              </p>

              <div>
                <h3 className="font-semibold text-foreground mb-3">Follow Us</h3>
                <div className="flex items-center space-x-4">
                  <a
                    href="https://facebook.com/visionhomepk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <Facebook className="h-5 w-5 text-primary" />
                  </a>
                  <a
                    href="https://instagram.com/visionhomepk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <Instagram className="h-5 w-5 text-primary" />
                  </a>
                  <a
                    href="https://tiktok.com/@visionhomepk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <svg className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5.16 20.5a6.33 6.33 0 0 0 10.86-4.43V7.83a8.24 8.24 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.2-.26z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com/@visionhomepk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <Youtube className="h-5 w-5 text-primary" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-primary transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/locations" className="hover:text-primary transition-colors">
                    Locations
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/feedback" className="hover:text-primary transition-colors">
                    Feedback
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact Info</h3>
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
