import kzLogoImage from "@assets/KZ_1754849127525.jpg";

interface KZLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function KZLogo({ size = "md", className = "" }: KZLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-32 h-32",
    xl: "w-48 h-48"
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <img 
        src={kzLogoImage} 
        alt="KZ Liquor Imports Logo" 
        className="w-full h-full object-contain rounded-full shadow-2xl"
      />
    </div>
  );
}
