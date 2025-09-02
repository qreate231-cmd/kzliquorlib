import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, Search } from "lucide-react";
import type { MenuItem } from "@shared/schema";
import ProductImage from "./ProductImage";

const categories = [
  { id: "all", name: "All Items" },
  { id: "tequila", name: "Tequila" },
  { id: "vodka", name: "Vodka" },
  { id: "shots", name: "Shots" },
  { id: "rum", name: "Rum" },
  { id: "whiskey", name: "Whiskey" },
  { id: "gin", name: "Gin" },
  { id: "cognac", name: "Cognac" },
  { id: "champagne", name: "Champagne" },
  { id: "wine", name: "Wine" },
  { id: "beer", name: "Beer" },
  { id: "wholesale", name: "Wholesale" },
  { id: "beverages", name: "Beverages" },
  { id: "energy drinks", name: "Energy Drinks" },
  { id: "food", name: "Food" }
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ["/api/menu"],
  });

  // Filter items by category and search query
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categoryItems = searchQuery ? filteredItems : (activeCategory === "all" ? menuItems : menuItems.filter(item => item.category === activeCategory));

  const handleWhatsAppOrder = (itemName: string, price: string) => {
    const message = encodeURIComponent(`I would like to order ${itemName} - ${price}`);
    window.open(`https://wa.me/231775592316?text=${message}`, "_blank");
  };

  if (isLoading) {
    return (
      <section id="menu" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-luxury-gold mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading menu...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Our Premium Menu</h2>
          <p className="text-xl text-gray-600">Explore our extensive collection of premium spirits and beverages</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search drinks, brands, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold"
            />
          </div>
        </div>
        
        {/* Menu Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  activeCategory === category.id
                    ? "bg-luxury-gold text-black hover:bg-accent-gold"
                    : "bg-gray-200 text-black hover:bg-gray-300"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
        
        {/* Menu Items */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center">
            {searchQuery ? `Search Results for "${searchQuery}"` : categories.find(cat => cat.id === activeCategory)?.name}
            <span className="text-sm font-normal text-gray-500 ml-2">({categoryItems.length} items)</span>
          </h3>
          
          {categoryItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No items found in this category.</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              activeCategory === "shots" 
                ? "md:grid-cols-2 lg:grid-cols-4" 
                : "md:grid-cols-2 lg:grid-cols-3"
            }`}>
              {categoryItems.map((item) => (
                <Card key={item.id} className="bg-gray-50 shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="aspect-square relative bg-white">
                    <ProductImage
                      src={item.imageUrl || ""}
                      alt={item.name}
                      className="w-full h-full"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-2">{item.name}</h4>
                    <p className="text-luxury-gold font-bold text-xl mb-4">{item.price}</p>
                    <Button
                      onClick={() => handleWhatsAppOrder(item.name, item.price)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors w-full"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Order on WhatsApp
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
