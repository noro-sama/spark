import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span>Spark</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#discover"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Discover
            </a>
            <a
              href="#pricing"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Pricing
            </a>
          </div>

          <div className="flex gap-2 px-4 pt-4">
            <Button
              onClick={() => navigate("/signin")}
              className="rounded-full w-full"
            >
              Log In
            </Button>
            <Button className="rounded-full w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Sign Up
            </Button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors duration-200"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden py-4 border-t border-border">
          <div className="flex flex-col gap-4">
            <a
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 px-4 py-2"
            >
              Features
            </a>
            <a
              href="#discover"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 px-4 py-2"
            >
              Discover
            </a>
            <a
              href="#pricing"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 px-4 py-2"
            >
              Pricing
            </a>
            <div className="flex flex-col gap-2 px-4 pt-4 border-t border-border">
              <Button
                variant="ghost"
                className="rounded-full w-full"
                onClick={() => {
                  navigate("/signin");
                }}
              >
                Log In
              </Button>
              <Button className="rounded-full w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
