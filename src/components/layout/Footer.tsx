import { Link } from "react-router-dom";
import { Heart, Shield, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="container-healthcare section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="relative">
                <Heart className="h-8 w-8 text-primary" />
                <Shield className="h-4 w-4 text-secondary absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold text-foreground">KinePharma</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Integración de fisioterapia, orientación farmacéutica y herramientas de seguimiento digital para atención integral de rehabilitación.
            </p>
            <div className="flex space-x-4">
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Enlaces Rápidos</h3>
            <div className="space-y-3">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Nosotros
              </Link>
              <Link to="/plans" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Planes de Rehabilitación
              </Link>
              <Link to="/pharmacy" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Asesoramiento Farmacéutico
              </Link>
              <Link to="/blog" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Blog
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Servicios</h3>
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Recuperación de Lesiones Deportivas</p>
              <p className="text-sm text-muted-foreground">Rehabilitación Neurológica</p>
              <p className="text-sm text-muted-foreground">Terapia Respiratoria</p>
              <p className="text-sm text-muted-foreground">Recuperación Postparto</p>
              <p className="text-sm text-muted-foreground">Cuidado del Adulto Mayor</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">info@kinepharma.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">+54 11 1234-5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">Av. Salud 123, Distrito Médico, CABA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Rehab+Care. Todos los derechos reservados.
          </p>
          <div className="mt-4 sm:mt-0 flex space-x-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Política de Privacidad
            </Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;