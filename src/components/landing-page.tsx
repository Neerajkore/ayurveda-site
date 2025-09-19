import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Leaf, Heart, Users, Star, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onSignIn: (email: string, password: string) => Promise<void>;
  onRegisterClick: () => void;
}

export function LandingPage({ onSignIn, onRegisterClick }: LandingPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await onSignIn(email, password);
    } catch (err) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background font-inter">
      {/* Header */}
      <header className="bg-forest text-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Leaf className="h-8 w-8 text-turmeric" />
            <span className="text-xl font-poppins font-semibold">AyurVeda Care</span>
          </div>
          <nav className="hidden md:flex space-x-6">
            <a href="#features" className="hover:text-turmeric transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-turmeric transition-colors">Testimonials</a>
            <a href="#about" className="hover:text-turmeric transition-colors">About</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 mandala-bg">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-poppins font-bold text-forest leading-tight">
                Holistic Nutrition
                <span className="text-sage block">Through Ayurveda</span>
              </h1>
              <p className="text-xl text-clay leading-relaxed">
                Personalized diet plans based on your unique constitution, created by certified Ayurvedic dietitians for optimal health and wellness.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-terracotta" />
                  <span>Dosha-based nutrition</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-terracotta" />
                  <span>Expert guidance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-terracotta" />
                  <span>Natural healing</span>
                </div>
              </div>
              <div className="ayurvedic-text text-lg italic text-sage font-crimson">
                "When diet is wrong, medicine is of no use. When diet is correct, medicine is of no need." - Ayurvedic Proverb
              </div>
            </div>

            {/* Right side - Login Card */}
            <div className="flex justify-center lg:justify-end">
              <Card className="w-full max-w-md shadow-lg border-sage/20">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-poppins text-forest">Welcome Back</CardTitle>
                  <CardDescription>Sign in to access your personalized dashboard</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                    {error && (
                      <div className="text-sm text-destructive">{error}</div>
                    )}
                    <Button type="submit" className="w-full bg-forest hover:bg-sage" disabled={loading}>
                      {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                  </form>
                  <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      Don't have an account?{' '}
                      <button
                        onClick={onRegisterClick}
                        className="text-sage hover:text-forest font-medium underline"
                      >
                        Create one here
                      </button>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-light-gray">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-forest mb-4">
              Comprehensive Ayurvedic Care
            </h2>
            <p className="text-xl text-clay max-w-3xl mx-auto">
              Experience the power of personalized nutrition with our advanced practice management platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Dosha Assessment",
                description: "Discover your unique Vata, Pitta, and Kapha constitution through comprehensive evaluation",
                gradient: "bg-dosha-vata",
                icon: "🔮"
              },
              {
                title: "Personalized Diet Plans",
                description: "Custom meal plans designed specifically for your dosha type and health goals",
                gradient: "bg-dosha-pitta",
                icon: "🍽️"
              },
              {
                title: "Progress Tracking",
                description: "Monitor your health journey with detailed analytics and progress reports",
                gradient: "bg-dosha-kapha",
                icon: "📊"
              },
              {
                title: "Expert Consultation",
                description: "Connect with certified Ayurvedic dietitians for personalized guidance",
                gradient: "bg-dosha-vata",
                icon: "👨‍⚕️"
              },
              {
                title: "Seasonal Recommendations",
                description: "Adapt your nutrition to seasonal changes for optimal health balance",
                gradient: "bg-dosha-pitta",
                icon: "🌿"
              },
              {
                title: "Holistic Wellness",
                description: "Integrate diet, lifestyle, and mindfulness for complete well-being",
                gradient: "bg-dosha-kapha",
                icon: "🧘‍♀️"
              }
            ].map((feature, index) => (
              <Card key={index} className="overflow-hidden border-sage/20 hover:shadow-lg transition-shadow">
                <div className={`${feature.gradient} h-2`}></div>
                <CardContent className="p-6">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-poppins font-semibold text-forest mb-3">{feature.title}</h3>
                  <p className="text-clay">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-poppins font-bold text-forest mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-clay">
              Discover how Ayurvedic nutrition has transformed lives
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "Wellness Enthusiast",
                content: "The personalized dosha-based diet plan completely transformed my energy levels and digestion. I feel more balanced than ever before.",
                rating: 5
              },
              {
                name: "Dr. Rajesh Kumar",
                role: "Healthcare Professional",
                content: "As a doctor, I appreciate the scientific approach combined with traditional wisdom. This platform has helped me integrate Ayurveda into my practice.",
                rating: 5
              },
              {
                name: "Maya Patel",
                role: "Working Professional",
                content: "Managing my health was challenging with a busy schedule. The app's meal planning and progress tracking made it so much easier.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 border-sage/20">
                <CardContent className="space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-saffron text-saffron" />
                    ))}
                  </div>
                  <p className="text-clay italic font-crimson">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-forest">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-sage text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-poppins font-bold mb-6">
            Begin Your Ayurvedic Journey Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands who have discovered the power of personalized Ayurvedic nutrition
          </p>
          <Button 
            onClick={onRegisterClick}
            className="bg-turmeric text-forest hover:bg-saffron text-lg px-8 py-3 rounded-lg font-semibold"
          >
            Start Your Journey
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-forest text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6 text-turmeric" />
                <span className="text-lg font-poppins font-semibold">AyurVeda Care</span>
              </div>
              <p className="text-sm opacity-80">
                Transforming health through ancient wisdom and modern technology.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Dosha Assessment</li>
                <li>Diet Planning</li>
                <li>Progress Tracking</li>
                <li>Expert Consultation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Community</li>
                <li>Newsletter</li>
                <li>Social Media</li>
                <li>Blog</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sage/30 mt-8 pt-8 text-center text-sm opacity-60">
            <p>© 2024 AyurVeda Care. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}