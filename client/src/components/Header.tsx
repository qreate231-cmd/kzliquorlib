import KZLogo from "./KZLogo";
import { Phone, MessageCircle } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";
import { Button } from "@/components/ui/button";

export default function Header() {
  const handleCallNow = () => {
    window.location.href = "tel:0881444450";
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/231775592316", "_blank");
  };

  const handleSocialClick = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <header className="bg-black text-white py-4 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto">
        {/* Main Header Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and Business Info */}
          <div className="flex items-center gap-4">
            <KZLogo size="md" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-luxury-gold">KZ Liquor Store</h1>
              <p className="text-sm text-gray-300">12th Street Sinkor, Monrovia, Liberia</p>
            </div>
          </div>

          {/* Contact Info and Social Media */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* Contact Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleCallNow}
                size="sm"
                className="bg-luxury-gold hover:bg-accent-gold text-black font-semibold"
              >
                <Phone className="mr-1 h-4 w-4" />
                0881444450
              </Button>
              <Button
                onClick={handleWhatsApp}
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                <MessageCircle className="mr-1 h-4 w-4" />
                WhatsApp
              </Button>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleSocialClick("https://www.instagram.com/kzliquorstore?igsh=MWc3Ync2MWs1eTYybw==")}
                className="text-luxury-gold hover:text-accent-gold transition-colors"
                aria-label="Follow us on Instagram"
              >
                <SiInstagram size={20} />
              </button>
              <button
                onClick={() => handleSocialClick("https://www.facebook.com/share/19WFKwiwTj/?mibextid=wwXIfr")}
                className="text-luxury-gold hover:text-accent-gold transition-colors"
                aria-label="Follow us on Facebook"
              >
                <SiFacebook size={20} />
              </button>
            </div>
          </div>
        </div>

        
      </div>
    </header>
  );
}