import { type User, type InsertUser, type MenuItem, type InsertMenuItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.initializeMenuItems();
  }

  private initializeMenuItems() {
    const items: Omit<InsertMenuItem, 'description'>[] = [
      // Tequila
      { name: "1800 1L", category: "tequila", price: "$65.00", imageUrl: "@assets/drinks/1800 1L.jpg" },
      { name: "Casamigos 1.75L", category: "tequila", price: "$200.00", imageUrl: "@assets/drinks/CASAMIGOS 1.75L.jpg" },
      { name: "Jos Cuervo", category: "tequila", price: "$40.00", imageUrl: "@assets/drinks/JOS CUERVO.jpeg" },
      { name: "Olmeca", category: "tequila", price: "$40.00", imageUrl: "@assets/drinks/OLMECA.jpeg" },
      { name: "Patron", category: "tequila", price: "$105.00", imageUrl: "@assets/drinks/PATRON.jpeg" },
      { name: "Patron 1.75L", category: "tequila", price: "$200.00", imageUrl: "@assets/drinks/PATRON 1.75L.jpeg" },
      
      // Vodka
      { name: "Absolute Vodka", category: "vodka", price: "$35.00", imageUrl: "@assets/drinks/ABSOLUTE VODKA.jpeg" },
      { name: "Breezer", category: "vodka", price: "$2.00", imageUrl: "@assets/drinks/BREEZER.jpeg" },
      { name: "Ciroc", category: "vodka", price: "$40.00", imageUrl: "@assets/drinks/CIROC.jpeg" },
      { name: "Grey Goose", category: "vodka", price: "$80.00", imageUrl: "@assets/drinks/GREY GOOSE.jpeg" },
      { name: "Hams", category: "vodka", price: "$25.00", imageUrl: "@assets/drinks/HAMS.jpeg" },
      { name: "New Amsterdam", category: "vodka", price: "$30.00", imageUrl: "@assets/drinks/NEW AMSTERDAM.jpeg" },
      { name: "Skyy Vodka", category: "vodka", price: "$30.00", imageUrl: "@assets/drinks/SKYY VODKA.jpeg" },
      { name: "Smirnoff 750ml", category: "vodka", price: "$35.00", imageUrl: "@assets/drinks/SMIRNOFF 750ml.jpeg" },
      
      // Shots
      { name: "1800 Shot", category: "shots", price: "$8.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Absolute Vodka Shot", category: "shots", price: "$3.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Bacardi Shot", category: "shots", price: "$3.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Bacardi Superior Shot", category: "shots", price: "$3.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Campari Shot", category: "shots", price: "$4.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Cane Juice Shot", category: "shots", price: "$1.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Captain Morgan Shot", category: "shots", price: "$4.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Casamigo Shot", category: "shots", price: "$12.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Ciroc Shot", category: "shots", price: "$5.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Courvoisier Shot", category: "shots", price: "$8.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Dewar's Shot", category: "shots", price: "$4.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Double Black", category: "shots", price: "$9.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Fireball Shot", category: "shots", price: "$4.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Gordon Shot", category: "shots", price: "$3.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Hams Vodka Shot", category: "shots", price: "$2.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Hennessy Shot", category: "shots", price: "$7.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Jack Daniel Shot", category: "shots", price: "$5.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Jack Honey Shot", category: "shots", price: "$5.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Jameson Shot", category: "shots", price: "$5.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Jelly Shot", category: "shots", price: "$2.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Jim Beam Shot", category: "shots", price: "$4.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Patron Shot", category: "shots", price: "$10.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Red & Black Label Shot", category: "shots", price: "$6.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Remy Martin Shot", category: "shots", price: "$10.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "Sky Vodka Shot", category: "shots", price: "$3.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      { name: "St John Rum Shot", category: "shots", price: "$2.00", imageUrl: "@assets/drinks/ALL SHOTS.jpeg" },
      
      // Rum
      { name: "Baileys", category: "rum", price: "$35.00", imageUrl: "@assets/drinks/BAILEYS.jpeg" },
      { name: "Bacardi Gold", category: "rum", price: "$35.00", imageUrl: "@assets/drinks/BACARDI GOLD.jpeg" },
      { name: "Bacardi Superior", category: "rum", price: "$35.00", imageUrl: "@assets/drinks/BACARDI SUPERIOR.jpeg" },
      { name: "Campari", category: "rum", price: "$50.00", imageUrl: "@assets/drinks/CAMPARI.jpeg" },
      { name: "Captain Morgan", category: "rum", price: "$45.00", imageUrl: "@assets/drinks/CAPTAIN MORGAN.jpeg" },
      { name: "Captain Morgan Dark Rum", category: "rum", price: "$50.00", imageUrl: "@assets/drinks/Captain Morgan dark rum.jpeg" },
      { name: "Fireball 750ml", category: "rum", price: "$40.00", imageUrl: "@assets/drinks/FIREBALL 750ml.jpeg" },
      { name: "Fruit Punch", category: "rum", price: "$2.50", imageUrl: "@assets/drinks/FRUIT PUNCH.jpeg" },
      { name: "Hennessy 1.75L", category: "rum", price: "$160.00", imageUrl: "@assets/drinks/HENNESSY 1.75l.jpeg" },
      { name: "Jack Daniel's Honey", category: "rum", price: "$50.00", imageUrl: "@assets/drinks/JACK DANIEL HONEY.jpeg" },
      { name: "Malibu", category: "rum", price: "$35.00", imageUrl: "@assets/drinks/MALIBU.jpeg" },
      
      // Whiskey
      { name: "Black Label", category: "whiskey", price: "$75.00", imageUrl: "@assets/drinks/BLACK LABEL.jpeg" },
      { name: "Dewar's", category: "whiskey", price: "$50.00", imageUrl: "@assets/drinks/DEWAR'S.jpeg" },
      { name: "Double Black", category: "whiskey", price: "$85.00", imageUrl: "@assets/drinks/DOUBLE BLACK.jpeg" },
      { name: "Fireball 750ml", category: "whiskey", price: "$40.00", imageUrl: "@assets/drinks/FIREBALL 750ml.jpeg" },
      { name: "Jack Daniel's", category: "whiskey", price: "$45.00", imageUrl: "@assets/drinks/JACK DANIELS.jpeg" },
      { name: "Jameson", category: "whiskey", price: "$50.00", imageUrl: "@assets/drinks/JAMESON.jpeg" },
      { name: "Jim Beam", category: "whiskey", price: "$40.00", imageUrl: "@assets/drinks/JIM BEAM.jpeg" },
      { name: "Red Label", category: "whiskey", price: "$55.00", imageUrl: "@assets/drinks/RED LABEL.jpeg" },
      
      // Gin
      { name: "Best Gin", category: "gin", price: "$2.50", imageUrl: "@assets/drinks/BEST GIN.png" },
      { name: "Gordon's", category: "gin", price: "$35.00", imageUrl: "@assets/drinks/GORDONs.jpeg" },
      
      // Cognac
      { name: "Hennessy 750ml", category: "cognac", price: "$75.00", imageUrl: "@assets/drinks/HENNESSY 750ml.jpeg" },
      { name: "Remy Martin V.S.O.P", category: "cognac", price: "$110.00", imageUrl: "@assets/drinks/REMY MARTIN V.S.O.P.jpeg" },
      
      // Champagne
      { name: "JP. Chenet Pinot Noir", category: "champagne", price: "$30.00", imageUrl: "@assets/drinks/JP. CHENET PINOT NOIR.jpeg" },
      { name: "JP. Chenet XO", category: "champagne", price: "$30.00", imageUrl: "@assets/drinks/JP. CHENET XO.jpeg" },
      { name: "Korbel Brut", category: "champagne", price: "$40.00", imageUrl: "@assets/drinks/KORBEL BRUT.jpeg" },
      { name: "Tott's", category: "champagne", price: "$35.00", imageUrl: "@assets/drinks/TOTT'S.jpeg" },
      { name: "Verdi Spumante", category: "champagne", price: "$30.00", imageUrl: "@assets/drinks/VERDI SPUMANTE.jpeg" },
      
      // Wine
      { name: "Aromo Cabinet", category: "wine", price: "$10.00", imageUrl: "@assets/drinks/AROMO CABINET.jpeg" },
      { name: "Barefoot Moscato", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/BAREFOOT MOSCATO.jpg" },
      { name: "Barefoot Pinto Grigio", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/BAREFOOT PINTO GRIGIO.jpg" },
      { name: "Dornfelder", category: "wine", price: "$20.00", imageUrl: "@assets/drinks/DORNFELDER.jpg" },
      { name: "Frontera Merlot", category: "wine", price: "$10.00", imageUrl: "@assets/drinks/FRONTERA MERLOT.jpg" },
      { name: "Frontier Cabernet", category: "wine", price: "$10.00", imageUrl: "@assets/drinks/FRONTIER CABERNET.jpg" },
      { name: "JP Chenet Ice", category: "wine", price: "$25.00", imageUrl: "@assets/drinks/JP CHENET ICE.jpg" },
      { name: "JP. Chenet Rose", category: "wine", price: "$25.00", imageUrl: "@assets/drinks/JP. CHENET ROSE.jpg" },
      { name: "Sparkling Cider", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SPARKLING CIDER.jpg" },
      { name: "Santa Marina Pinto Grigio", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SANTA MARINA PINTO GRIGIO.jpg" },
      { name: "Simone Cabernet", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SIMONE CABERNET.jpg" },
      { name: "Simonetti Pinto", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SIMONETTI PINTO.jpg" },
      { name: "Stella Rosa Sweet", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/STELLA ROSA SWEET.jpg" },
      { name: "Sutter Home Moscato", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SUTTER HOME MOSCATO.jpg" },
      { name: "Sutter Home Pink Moscato", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SUTTER HOME PINK MOSCATO.jpg" },
      { name: "Sutter Home Pinto Grigio", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/SUTTER HOME PINTO GRIGIO.jpg" },
      { name: "Taylor Port 1.5L", category: "wine", price: "$30.00", imageUrl: "@assets/drinks/TAYLOR PORT 1.5L.jpg" },
      { name: "Taylor Port 750ml", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/TAYLOR PORT 750ml.jpg" },
      { name: "Three Thieve Pinto Grigio", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/THREE THIEVE PINTO GRIGIO.jpg" },
      { name: "Verdi Spumante", category: "wine", price: "$20.00", imageUrl: "@assets/drinks/VERDI SPUMANTE.jpg" },
      { name: "Carlo Rossi", category: "wine", price: "$25.00", imageUrl: "@assets/drinks/CARLO ROSSI.jpeg" },
      { name: "Castillo Del Poggio Moscato", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/CASTILLO DEL POGGIO MOSCATO.jpeg" },
      { name: "Cupcake Moscato", category: "wine", price: "$15.00", imageUrl: "@assets/drinks/CUPCAKE MOSCATO.jpeg" },
      { name: "Gancia Asti", category: "champagne", price: "$30.00", imageUrl: "@assets/drinks/GANCIA ASTI.jpeg" },
      { name: "Jacob’s Creek", category: "wine", price: "$20.00", imageUrl: "@assets/drinks/JACOBS CREEK.jpeg" },
      { name: "La Marca Prosecco", category: "champagne", price: "$35.00", imageUrl: "@assets/drinks/LA MARCA PROSECCO.jpeg" },
      { name: "Martini Asti", category: "champagne", price: "$30.00", imageUrl: "@assets/drinks/MARTINI ASTI.jpeg" },
      { name: "Moët & Chandon", category: "champagne", price: "$95.00", imageUrl: "@assets/drinks/MOET.jpeg" },
      { name: "Prosecco Cuvée", category: "champagne", price: "$35.00", imageUrl: "@assets/drinks/PROSECCO CUVEE.jpeg" },









      // Beer
      { name: "Faxe 10%", category: "beer", price: "$550 LD", imageUrl: "@assets/drinks/FAXE 10%.jpeg" },
      { name: "Heineken", category: "beer", price: "$350 LD", imageUrl: "@assets/drinks/HEINEKEN.jpeg" },
      { name: "Large Beer", category: "beer", price: "$500 LD", imageUrl: "@assets/drinks/LARGE BEER.jpeg" },
      { name: "Malta", category: "beer", price: "$250 LD", imageUrl: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
      { name: "Medium Beer", category: "beer", price: "$350 LD", imageUrl: "@assets/drinks/MEDIUM BEER.jpeg" },
      { name: "Origin", category: "beer", price: "$350 LD", imageUrl: "@assets/drinks/ORIGIN.jpeg" },
      { name: "Savanna", category: "beer", price: "$400 LD", imageUrl: "@assets/drinks/SAVANNA.jpeg" },
      { name: "Small Beer", category: "beer", price: "$250 LD", imageUrl: "@assets/drinks/SMALL BEER.jpeg" },
      { name: "Stout", category: "beer", price: "$250 LD", imageUrl: "@assets/drinks/Stout.jpeg" },
      { name: "Tsingtao", category: "beer", price: "$400 LD", imageUrl: "@assets/drinks/Tsingtao.jpeg" },
      { name: "Vody", category: "beer", price: "$350 LD", imageUrl: "@assets/drinks/VODY.jpeg" },
      { name: "Guinness Stout", category: "beer", price: "350 LD", imageUrl: "@assets/drinks/Guinness stout.jpeg" },
      { name: "Yanjing Beer", category: "beer", price: "300 LD", imageUrl: "@assets/drinks/YANJING.jpeg" },
      { name: "Heineken Can", category: "beer", price: "500 LD", imageUrl: "@assets/drinks/HEINEKEN CAN.jpeg" },


      // Other categories
      { name: "Crate of Stout", category: "wholesale", price: "$35.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "L/Beer Crate", category: "wholesale", price: "$22.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "M/Beer Crate", category: "wholesale", price: "$30.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "Malta Crate", category: "wholesale", price: "$21.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "S/Beer Crate", category: "wholesale", price: "$25.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "Sack of Water", category: "wholesale", price: "$17.00", imageUrl: "@assets/drinks/ALL WHOLESALE.jpeg" },
      { name: "Water", category: "beverages", price: "$100 LD", imageUrl: "@assets/drinks/Water.jpeg" },
      { name: "Coke", category: "beverages", price: "$1.00", imageUrl: "@assets/drinks/COKE.jpg" },
      { name: "Sprite", category: "beverages", price: "$1.50", imageUrl: "@assets/drinks/SPRITE.jpg" },
      { name: "Margarita Mix", category: "beverages", price: "$10.00", imageUrl: "@assets/drinks/MARGARITA MIX.jpeg" },
      { name: "Mango Mix", category: "beverages", price: "$10.00", imageUrl: "@assets/drinks/MANGO MIX.jpeg" },
      { name: "Mr & Mrs T Margarita Mix", category: "beverages", price: "$10.00", imageUrl: "@assets/drinks/MR & MRS T MIX.jpeg" },
      

 
      { name: "Kala and Fish or Chicken", category: "food", price: "$5.00", imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
      { name: "Soup", category: "food", price: "$5.00", imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
      
      // Energy Drinks
      { name: "Jekonmo", category: "energy drinks", price: "$1.30", imageUrl: "@assets/drinks/Jekonmo.jpeg" },
      { name: "RedBull", category: "energy drinks", price: "$1.55", imageUrl: "@assets/drinks/REDBULL.jpeg" },
      { name: "Rox", category: "energy drinks", price: "$1.30", imageUrl: "@assets/drinks/Rox.jpeg" },
      { name: "Buffalo", category: "energy drinks", price: "$1.30", imageUrl: "@assets/drinks/BUFFALO.jpeg" },
    ];

    items.forEach(item => {
      const id = randomUUID();
      const menuItem: MenuItem = { 
        id,
        name: item.name,
        category: item.category,
        price: item.price,
        description: (item as any).description ?? null,
        imageUrl: (item as any).imageUrl ?? null 
      };
      this.menuItems.set(id, menuItem);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(
      item => item.category === category
    );
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { 
      ...insertItem, 
      id,
      description: insertItem.description ?? null,
      imageUrl: insertItem.imageUrl ?? null
    };
    this.menuItems.set(id, item);
    return item;
  }
}

export const storage = new MemStorage();
