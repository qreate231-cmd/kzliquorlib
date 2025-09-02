import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import KZLogo from "@/components/KZLogo";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import ContactSection from "@/components/ContactSection";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Business Info */}
      <Header />
      {/* Navigation */}
      <nav className="bg-black text-white py-4 px-4 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <KZLogo size="sm" />
            <span className="font-semibold text-lg">KZ Liquor Store</span>
          </div>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white hover:text-luxury-gold"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
          
          {/* Desktop menu */}
          <div className="hidden md:flex space-x-6">
            <button 
              onClick={() => scrollToSection("home")}
              className="hover:text-luxury-gold transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("menu")}
              className="hover:text-luxury-gold transition-colors"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="hover:text-luxury-gold transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 border-t border-gray-700 pt-4">
            <button 
              onClick={() => scrollToSection("home")}
              className="block py-2 hover:text-luxury-gold transition-colors w-full text-left"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection("menu")}
              className="block py-2 hover:text-luxury-gold transition-colors w-full text-left"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="block py-2 hover:text-luxury-gold transition-colors w-full text-left"
            >
              Contact
            </button>
          </div>
        )}
      </nav>
      {/* Hero Section */}
      <HeroSection />
      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Choose KZ Liquor Store?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">Premium Selection</h3>
                <p className="text-gray-600">Curated collection of the finest spirits, wines, and beverages from around the world.</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">Fast Ordering</h3>
                <p className="text-gray-600">Quick and easy ordering through WhatsApp with instant confirmation and tracking.</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4">Monrovia Delivery</h3>
                <p className="text-gray-600">Reliable delivery service throughout Monrovia or convenient pickup at our Russell Avenue location.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Menu Section */}
      <MenuSection />
      {/* Contact Section */}
      <ContactSection />
      {/* Footer */}
      <footer className="bg-dark-gray text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <KZLogo size="md" className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold">KZ Liquor Store</h3>
            <p className="text-gray-400">Your Premium Liquor Destination in Monrovia</p>
          </div>
          
          <div className="border-t border-gray-600 pt-6">
            <p className="text-gray-400">&copy; 2025 Qreate Playhaven Group of Companies. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2">1st Street Sinkor, Monrovia, Liberia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
