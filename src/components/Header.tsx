import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, Menu, Activity, Bell, Settings, Bot } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-hero p-2 rounded-lg shadow-medium group-hover:shadow-glow transition-smooth">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              ElderAI Care
            </span>
          </Link>

          {isAuthenticated ? (
            <nav className="hidden md:flex items-center gap-4">
              <Button 
                variant={location.pathname === '/dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </Button>
              <Button 
                variant={location.pathname.startsWith('/alerts') ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigate('/alerts')}
              >
                <Bell className="h-4 w-4 mr-2" />
                Alerts
              </Button>
              <Button 
                variant={location.pathname === '/activity' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigate('/activity')}
              >
                <Activity className="h-4 w-4 mr-2" />
                Trends
              </Button>
              <Button 
                variant={location.pathname === '/assistant' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigate('/assistant')}
              >
                <Bot className="h-4 w-4 mr-2" />
                AI Assistant
              </Button>
              <Button 
                variant={location.pathname === '/settings' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => navigate('/settings')}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-foreground hover:text-primary transition-smooth font-medium">
                Home
              </Link>
              <a href="/#features" className="text-foreground hover:text-primary transition-smooth font-medium">
                Features
              </a>
            </nav>
          )}

          {!isAuthenticated && (
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" onClick={() => navigate('/login')}>Sign In</Button>
              <Button variant="hero" onClick={() => navigate('/login')}>Get Started</Button>
            </div>
          )}

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              {isAuthenticated ? (
                <>
                  <Button 
                    variant={location.pathname === '/dashboard' ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => { navigate('/dashboard'); setMobileMenuOpen(false); }}
                  >
                    Dashboard
                  </Button>
                  <Button 
                    variant={location.pathname.startsWith('/alerts') ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => { navigate('/alerts'); setMobileMenuOpen(false); }}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Alerts
                  </Button>
                  <Button 
                    variant={location.pathname === '/activity' ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => { navigate('/activity'); setMobileMenuOpen(false); }}
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    Trends
                  </Button>
                  <Button 
                    variant={location.pathname === '/assistant' ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => { navigate('/assistant'); setMobileMenuOpen(false); }}
                  >
                    <Bot className="h-4 w-4 mr-2" />
                    AI Assistant
                  </Button>
                  <Button 
                    variant={location.pathname === '/settings' ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    onClick={() => { navigate('/settings'); setMobileMenuOpen(false); }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/" className="text-foreground hover:text-primary transition-smooth font-medium">
                    Home
                  </Link>
                  <a href="/#features" className="text-foreground hover:text-primary transition-smooth font-medium">
                    Features
                  </a>
                  <div className="flex flex-col gap-2 pt-2">
                    <Button variant="ghost" className="w-full" onClick={() => navigate('/login')}>Sign In</Button>
                    <Button variant="hero" className="w-full" onClick={() => navigate('/login')}>Get Started</Button>
                  </div>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
