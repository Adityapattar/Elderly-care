import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import { Activity, Bell, Brain, Heart, Shield, Smartphone } from "lucide-react";
import heroImage from "@/assets/hero-care.jpg";
import sensorsIcon from "@/assets/sensors-icon.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <Badge className="mb-4 bg-wellness/10 text-wellness border-wellness/20">
                AI-Powered Care
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Advanced Care for Your{" "}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  Loved Ones
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Comprehensive AI-powered monitoring platform that combines IoT sensors, 
                wearable devices, and predictive analytics to ensure the safety and wellbeing 
                of seniors, both at home and beyond.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="xl">
                  Start Free Trial
                </Button>
                <Button variant="outline" size="xl">
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="absolute inset-0 bg-gradient-hero opacity-20 blur-3xl rounded-full"></div>
              <img
                src={heroImage}
                alt="Care Daily Platform"
                className="relative rounded-2xl shadow-glow w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Comprehensive Solution
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Multi-Layer Protection System
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our platform combines multiple data sources and AI analysis to provide 
              complete peace of mind for caregivers and families.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Smartphone className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>IoT Sensor Network</CardTitle>
                <CardDescription>
                  Discreet ambient sensors monitor living space usage without invasive tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Motion and contact sensors</li>
                  <li>• Environmental monitoring</li>
                  <li>• Privacy-first design</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-wellness/10 rounded-lg flex items-center justify-center mb-4">
                  <Activity className="h-6 w-6 text-wellness" />
                </div>
                <CardTitle>Wearable Monitoring</CardTitle>
                <CardDescription>
                  Advanced wearables track health metrics and location in real-time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Automatic fall detection</li>
                  <li>• GPS location tracking</li>
                  <li>• Vital signs monitoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>AI Analysis</CardTitle>
                <CardDescription>
                  Predictive algorithms detect deviations and prevent emergencies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Baseline modeling</li>
                  <li>• Anomaly detection</li>
                  <li>• Risk prioritization</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mb-4">
                  <Bell className="h-6 w-6 text-warning" />
                </div>
                <CardTitle>Proactive Alerts</CardTitle>
                <CardDescription>
                  Intelligent notifications prioritized by severity and urgency
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Real-time notifications</li>
                  <li>• Unified risk indicators</li>
                  <li>• Actionable insights</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Wellness Tracking</CardTitle>
                <CardDescription>
                  Continuous monitoring of daily activities and lifestyle patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Activity patterns</li>
                  <li>• Sleep quality analysis</li>
                  <li>• Wellness scoring</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-medium hover:shadow-glow transition-smooth border-border/50">
              <CardHeader>
                <div className="w-12 h-12 bg-wellness/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-wellness" />
                </div>
                <CardTitle>Professional Support</CardTitle>
                <CardDescription>
                  Designed for professional caregivers with enterprise features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Multi-client management</li>
                  <li>• Caregiver dashboard</li>
                  <li>• Report generation</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Technology Showcase */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mt-20">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                Technology
              </Badge>
              <h3 className="text-3xl font-bold mb-6">
                Cutting-Edge Sensor Technology
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our platform integrates with a wide range of IoT devices and wearables, 
                creating a comprehensive monitoring ecosystem that respects privacy while 
                ensuring safety.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Ambient Lifestyle Sensors</h4>
                    <p className="text-muted-foreground">
                      Non-intrusive monitoring of living space usage patterns
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-wellness/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-wellness font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Wearable Devices</h4>
                    <p className="text-muted-foreground">
                      GPS tracking, fall detection, and vital sign monitoring
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-accent font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Third-Party Integration</h4>
                    <p className="text-muted-foreground">
                      Compatible with existing smart home and health devices
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-wellness opacity-20 blur-3xl rounded-full"></div>
              <img
                src={sensorsIcon}
                alt="IoT Sensors"
                className="relative rounded-2xl shadow-medium w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              Caregiver Dashboard
            </Badge>
            <h2 className="text-4xl font-bold mb-4">
              Professional Monitoring Interface
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-time insights and alerts designed for professional caregivers 
              managing multiple clients with ease.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <img
              src={dashboardPreview}
              alt="Dashboard Preview"
              className="rounded-2xl shadow-glow w-full h-auto border border-border/50"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="bg-gradient-hero rounded-3xl p-12 md:p-16 text-center shadow-glow">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Transform Elder Care?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of professional caregivers who trust Care Daily 
              to keep their clients safe and healthy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="xl" className="shadow-medium">
                Schedule Demo
              </Button>
              <Button 
                variant="outline" 
                size="xl" 
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-hero p-2 rounded-lg">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
                Care Daily
              </span>
            </div>
            <p className="text-muted-foreground text-center">
              © 2025 Care Daily AI. Transforming elder care with technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
