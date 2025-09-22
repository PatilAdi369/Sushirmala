import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-gradient-prosperity shadow-soft sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-prosperity-foreground rounded-full flex items-center justify-center">
              <span className="text-prosperity font-bold text-sm">MBG</span>
            </div>
            <span className="text-prosperity-foreground font-bold text-lg hidden sm:block">
              Sushirmala Mahila Bachat Gat
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-prosperity-foreground hover:text-prosperity-light transition-colors font-medium"
            >
              Home
            </Link>
            
            {user && (
              <>
                <Link 
                  to="/dashboard" 
                  className="text-prosperity-foreground hover:text-prosperity-light transition-colors font-medium"
                >
                  Dashboard
                </Link>
                
                {user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="text-prosperity-foreground hover:text-prosperity-light transition-colors font-medium"
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
            
            <Link 
              to="/schemes" 
              className="text-prosperity-foreground hover:text-prosperity-light transition-colors font-medium"
            >
              Schemes
            </Link>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2">
              {user ? (
                <>
                  <span className="text-prosperity-foreground text-sm">
                    Welcome, {user.name}
                  </span>
                  <Button 
                    variant="prosperity-outline" 
                    size="sm" 
                    onClick={handleLogout}
                    className="bg-prosperity-foreground/10"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button variant="prosperity-outline" size="sm" className="bg-prosperity-foreground/10">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="trust" size="sm">
                      Register
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMobileMenu}
              className="text-prosperity-foreground hover:bg-prosperity-foreground/10"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-prosperity-light rounded-lg mb-4">
              <Link 
                to="/" 
                className="block px-3 py-2 text-prosperity-foreground hover:bg-prosperity-foreground/10 rounded-md font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              {user && (
                <>
                  <Link 
                    to="/dashboard" 
                    className="block px-3 py-2 text-prosperity-foreground hover:bg-prosperity-foreground/10 rounded-md font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  
                  {user.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      className="block px-3 py-2 text-prosperity-foreground hover:bg-prosperity-foreground/10 rounded-md font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Admin
                    </Link>
                  )}
                </>
              )}
              
              <Link 
                to="/schemes" 
                className="block px-3 py-2 text-prosperity-foreground hover:bg-prosperity-foreground/10 rounded-md font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Schemes
              </Link>

              <div className="pt-4 border-t border-prosperity-foreground/20">
                {user ? (
                  <div className="space-y-2">
                    <p className="px-3 text-prosperity-foreground text-sm">
                      Welcome, {user.name}
                    </p>
                    <Button 
                      variant="prosperity-outline" 
                      size="sm" 
                      onClick={handleLogout}
                      className="mx-3 bg-prosperity-foreground/10"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2 px-3">
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="prosperity-outline" size="sm" className="w-full bg-prosperity-foreground/10">
                        Login
                      </Button>
                    </Link>
                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="trust" size="sm" className="w-full">
                        Register
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;