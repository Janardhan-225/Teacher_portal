import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Menu, User, BookOpen, Users, BrainCircuit, Bell } from "lucide-react";
import { useState } from "react";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isSignedIn } = useUser();

  const isAdmin = isSignedIn && user?.publicMetadata?.role === 'admin'; // Assuming 'admin' role is stored in publicMetadata

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">TeachHub</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/browse-teachers" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-1">
              <BookOpen className="w-4 h-4" />
              <span>Browse Teachers</span>
            </Link>
            <Link to="/jobs" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>Job Board</span>
            </Link>
            <Link to="/institute" className="text-muted-foreground hover:text-primary transition-colors">
              Institute Hub
            </Link>
            <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
              Help
            </Link>
            {isAdmin && (
              <Link to="/admin" className="text-muted-foreground hover:text-primary transition-colors flex items-center space-x-1">
                <Badge variant="destructive" className="text-xs">Admin</Badge>
                <span className="ml-1">Panel</span>
              </Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                  Sign In
                </Button>
              </SignInButton>
              <SignInButton mode="modal">
                <Button className="btn-hero px-6">
                  Sign Up
                </Button>
              </SignInButton>
            </SignedOut>
            <SignedIn>
              <Button variant="ghost" size="icon" asChild>
                <Link to="/notifications" className="relative">
                  <Bell className="h-5 w-5" />
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                    3
                  </Badge>
                </Link>
              </Button>
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10"
                  }
                }}
                userProfileMode="navigation"
                userProfileUrl="/profile"
              />
            </SignedIn>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 glass-card border-t border-border">
            <div className="px-4 py-4 space-y-4">
              <Link to="/" className="block text-foreground hover:text-primary">
                Home
              </Link>
              <Link to="/browse-teachers" className="block text-muted-foreground hover:text-primary">
                Browse Teachers
              </Link>
              <Link to="/jobs" className="block text-muted-foreground hover:text-primary">
                Job Board
              </Link>
              <Link to="/institute" className="block text-muted-foreground hover:text-primary">
                Institute Hub
              </Link>
              <Link to="/student-dashboard" className="block text-muted-foreground hover:text-primary">
                Student Hub
              </Link>
              <Link to="/notifications" className="block text-muted-foreground hover:text-primary">
                Notifications
              </Link>
              <Link to="/profile" className="block text-muted-foreground hover:text-primary">
                Profile
              </Link>
              {isAdmin && (
                <Link to="/admin" className="block text-muted-foreground hover:text-primary flex items-center space-x-1">
                  <Badge variant="destructive" className="text-xs">Admin</Badge>
                  <span className="ml-1">Panel</span>
                </Link>
              )}
              <Link to="#" className="block text-muted-foreground hover:text-primary">
                Help
              </Link>
              <div className="pt-4 border-t border-border space-y-2">
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button variant="ghost" className="w-full justify-start">
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignInButton mode="modal">
                    <Button className="btn-hero w-full">
                      Sign Up
                    </Button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <div className="flex items-center justify-center pt-2">
                    <UserButton 
                      appearance={{
                        elements: {
                          avatarBox: "w-10 h-10"
                        }
                      }}
                    />
                  </div>
                </SignedIn>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;