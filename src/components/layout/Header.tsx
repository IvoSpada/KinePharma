import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart, Shield, Users } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Inicio", href: "/", current: location.pathname === "/" },
    { name: "Nosotros", href: "/about", current: location.pathname === "/about" },
    { name: "Planes de Rehabilitación", href: "/plans", current: location.pathname === "/plans" },
    { name: "Asesoramiento Farmacéutico", href: "/pharmacy", current: location.pathname === "/pharmacy" },
    { name: "Blog", href: "/blog", current: location.pathname === "/blog" },
    { name: "Contacto", href: "/contact", current: location.pathname === "/contact" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <nav className="container-healthcare section-padding py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <Heart className="h-8 w-8 text-primary" />
              <Shield className="h-4 w-4 text-secondary absolute -top-1 -right-1" />
            </div>
            <span className="text-xl font-bold text-foreground">KinePharma</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  item.current ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          {/* <div className="hidden lg:flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link to="/login">Ingresar</Link>
            </Button>
            <Button className="btn-primary" asChild>
              <Link to="/register">Comenzar</Link>
            </Button>
          </div> */}

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border">
            <div className="pt-4 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block text-sm font-medium transition-colors hover:text-primary ${
                    item.current ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3 border-t border-border">
                <Button variant="outline" asChild className="w-full">
                  <Link to="/login">Ingresar</Link>
                </Button>
                <Button className="btn-primary w-full" asChild>
                  <Link to="/register">Comenzar</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;