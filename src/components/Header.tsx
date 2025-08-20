import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Globe, Menu, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSearch = () => {
    if (location) {
      navigate(`/locations?location=${encodeURIComponent(location)}&checkin=${checkIn}&checkout=${checkOut}&guests=${guests}`);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out successfully",
      description: "You have been signed out of your account.",
    });
    navigate('/');
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src="/uploads/airbnb-logo.png"
              alt="Airbnb"
              className="h-10 w-auto"
            />
          </Link>
 
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/locations" className="text-foreground hover:text-primary transition-colors">
              Places to stay
            </Link>
            <Link to="/experiences" className="text-foreground hover:text-primary transition-colors">
              Experiences
            </Link>
            <Link to="/online-experiences" className="text-foreground hover:text-primary transition-colors">
              Online Experiences
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex search-filter">
            <div className="search-filter-item">
              <span className="text-xs font-medium text-foreground">Where</span>
              <Input
                placeholder="Search destinations"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border-0 p-0 h-auto font-normal placeholder:text-muted-foreground"
              />
            </div>
            <div className="search-filter-divider" />
            <div className="search-filter-item">
              <span className="text-xs font-medium text-foreground">Check in</span>
              <Input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="border-0 p-0 h-auto font-normal"
              />
            </div>
            <div className="search-filter-divider" />
            <div className="search-filter-item">
              <span className="text-xs font-medium text-foreground">Check out</span>
              <Input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="border-0 p-0 h-auto font-normal"
              />
            </div>
            <div className="search-filter-divider" />
            <div className="search-filter-item">
              <span className="text-xs font-medium text-foreground">Who</span>
              <Input
                type="number"
                min="1"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="border-0 p-0 h-auto font-normal w-16"
              />
            </div>
            <Button
              onClick={handleSearch}
              size="icon"
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground ml-2"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user?.user_type === 'host' && (
              <Link to="/host" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Airbnb your home
              </Link>
            )}
            
            <Button variant="ghost" size="icon">
              <Globe className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-full p-2 h-auto">
                  <Menu className="h-4 w-4 mr-2" />
                  <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                    <User className="h-3 w-3" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {user ? (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/reservations')}>
                      Your reservations
                    </DropdownMenuItem>
                     {user.user_type === 'host' && (
                      <>
                        <DropdownMenuItem onClick={() => navigate('/host/listings')}>
                          Your listings
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate('/host/reservations')}>
                          Host reservations
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuItem onClick={handleSignOut}>
                      Sign out
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => navigate('/auth')}>
                      Sign up
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/auth?mode=signin')}>
                      Log in
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/auth?mode=host')}>
                      Become a host
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
