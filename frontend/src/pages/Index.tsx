import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, TrendingUp, Shield, Heart, IndianRupee, CheckCircle } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Savings",
      description: "Join with other women to build a strong savings community and achieve financial goals together."
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Smart Investment Plans",
      description: "Access carefully curated savings schemes with attractive returns and government backing."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure & Transparent",
      description: "All transactions are tracked transparently with complete security and member accountability."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Women Empowerment",
      description: "Built specifically for women's financial empowerment with culturally appropriate features."
    }
  ];

  const benefits = [
    "Zero account maintenance charges",
    "Flexible contribution amounts",
    "Emergency fund access",
    "Financial literacy programs",
    "Government scheme integration",
    "Community support network"
  ];

  return (
    <div className="min-h-screen bg-gradient-trust">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4 bg-warm-gold/10 text-warm-gold-foreground border-warm-gold/20">
              Empowering Women Through Financial Inclusion
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-prosperity mb-6">
              Sushirmala Mahila Bachat Gat
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Join thousands of women in building financial security through community savings, 
              government schemes, and modern digital tools designed for women's empowerment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {user ? (
              <Link to="/dashboard">
                <Button variant="prosperity" size="lg" className="min-w-[200px]">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/register">
                  <Button variant="prosperity" size="lg" className="min-w-[200px]">
                    Join Our Community
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="prosperity-outline" size="lg" className="min-w-[200px]">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-prosperity">100+</div>
              <div className="text-muted-foreground">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-prosperity flex items-center justify-center">
                <IndianRupee className="h-6 w-6" />5L+
              </div>
              <div className="text-muted-foreground">Total Savings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-prosperity">3+</div>
              <div className="text-muted-foreground">Active Groups</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-prosperity mb-4">Why Choose Our Platform?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide modern tools and community support to help you achieve your financial goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-soft border-0 text-center hover:shadow-prosperity transition-all duration-300">
                <CardHeader>
                  <div className="text-prosperity mb-4 flex justify-center">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-prosperity">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-trust/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-prosperity mb-6">
                Comprehensive Benefits for Every Member
              </h2>
              <p className="text-muted-foreground mb-8">
                Our platform is designed to provide maximum value to every woman who joins our community. 
                From zero fees to emergency support, we've got you covered.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="shadow-prosperity border-0">
              <CardHeader>
                <CardTitle className="text-prosperity">Ready to Get Started?</CardTitle>
                <CardDescription>
                  Join our community today and start your journey towards financial empowerment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-prosperity/20 rounded-full flex items-center justify-center">
                      <span className="text-prosperity font-bold text-sm">1</span>
                    </div>
                    <span className="text-sm">Create your free account</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-prosperity/20 rounded-full flex items-center justify-center">
                      <span className="text-prosperity font-bold text-sm">2</span>
                    </div>
                    <span className="text-sm">Join or create a savings group</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-prosperity/20 rounded-full flex items-center justify-center">
                      <span className="text-prosperity font-bold text-sm">3</span>
                    </div>
                    <span className="text-sm">Start saving and investing</span>
                  </div>
                </div>

                {!user && (
                  <Link to="/register" className="block">
                    <Button variant="prosperity" className="w-full">
                      Start Your Journey
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-prosperity">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-prosperity-foreground mb-4">
            Explore Government Schemes
          </h2>
          <p className="text-prosperity-foreground/90 mb-8 max-w-2xl mx-auto">
            Discover various government initiatives designed specifically for women's financial empowerment 
            and social security benefits.
          </p>
          
          <Link to="/schemes">
            <Button variant="trust" size="lg">
              View All Schemes
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
