import { MapPin, Menu, User, LogOut, Building, Heart, Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useState, useRef, useEffect } from "react";

interface HeaderProps {
  onNavigate?: (page: 'home' | 'dashboard' | 'saved' | 'map') => void;
  onShowAuth?: () => void;
}

export function Header({ onNavigate, onShowAuth }: HeaderProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    try {
      await logout();
      onShowAuth?.(); // Redirect to login page
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.('home')}
          className="flex items-center gap-2 hover-scale-custom cursor-nav-custom transition-all duration-300 hover:opacity-90"
        >
          <div className="bg-primary text-primary-foreground rounded-lg p-2 hover-glow-custom">
            <MapPin className="w-5 h-5" />
          </div>
          <span className="font-semibold hover:text-primary transition-colors">Nestify</span>
        </button>
        
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate?.('home')}
            className="hover:text-primary transition-all duration-300 cursor-nav-custom hover-slide-custom px-2 py-1 rounded-md"
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate?.('map')}
            className="hover:text-primary transition-all duration-300 cursor-nav-custom hover-slide-custom px-2 py-1 rounded-md"
          >
            Map View
          </button>
          {user && user.role === 'user' && (
            <button 
              onClick={() => onNavigate?.('saved')}
              className="hover:text-primary transition-all duration-300 cursor-nav-custom hover-slide-custom px-2 py-1 rounded-md"
            >
              Saved
            </button>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="hover:bg-accent transition-all duration-300 cursor-click-custom hover-scale-custom hover-glow-custom"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </Button>
          
          {user ? (
            <>
              {user.role === 'owner' && (
                <Button onClick={() => onNavigate?.('dashboard')} className="btn-hover-custom cursor-click-custom">
                  <Building className="w-4 h-4 mr-2" />
                  My Properties
                </Button>
              )}
              
              {/* Direct Logout Button */}
              <Button variant="outline" onClick={handleLogout} className="hidden sm:flex btn-hover-custom cursor-click-custom">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              
              {/* Mobile Logout Button */}
              <Button variant="outline" size="icon" onClick={handleLogout} className="sm:hidden btn-hover-custom cursor-click-custom">
                <LogOut className="w-4 h-4" />
              </Button>
              
              {/* User Profile Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative hover-pulse-custom cursor-pointer-custom" 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <User className="w-5 h-5" />
                </Button>
                
                {/* Custom Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-popover rounded-md shadow-lg border border-border z-50 
                                  max-w-[calc(100vw-1rem)] sm:max-w-56 
                                  transform -translate-x-2 sm:translate-x-0">
                    <div className="p-3 border-b border-border">
                      <div className="font-medium text-popover-foreground truncate">{user.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                    </div>
                    
                    <div className="py-1">
                      {user.role === 'user' && (
                        <button
                          onClick={() => {
                            onNavigate?.('saved');
                            setIsDropdownOpen(false);
                          }}
                          className="flex items-center w-full px-3 py-2 text-sm text-popover-foreground hover:bg-accent text-left transition-all duration-200 cursor-nav-custom hover-slide-custom rounded-sm"
                        >
                          <Heart className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="truncate">Saved Properties</span>
                        </button>
                      )}
                      
                      {user.role === 'owner' && (
                        <button
                          onClick={() => {
                            onNavigate?.('dashboard');
                            setIsDropdownOpen(false);
                          }}
                          className="flex items-center w-full px-3 py-2 text-sm text-popover-foreground hover:bg-accent text-left transition-all duration-200 cursor-nav-custom hover-slide-custom rounded-sm"
                        >
                          <Building className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="truncate">My Properties</span>
                        </button>
                      )}
                      
                      <hr className="my-1 border-border" />
                      
                      <button
                        onClick={() => {
                          handleLogout();
                          setIsDropdownOpen(false);
                        }}
                        className="flex items-center w-full px-3 py-2 text-sm text-destructive hover:bg-destructive/10 text-left transition-all duration-200 cursor-click-custom hover-slide-custom rounded-sm"
                      >
                        <LogOut className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="truncate">Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Button onClick={onShowAuth} className="btn-hover-custom cursor-click-custom">Sign In</Button>
          )}
          <Button variant="ghost" size="icon" className="md:hidden hover-rotate-custom cursor-grab-custom">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
