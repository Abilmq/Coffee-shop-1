export interface MenuItem {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    badge?: "Best Seller" | "New" | "Recommended";
}

export const categories = [
    { id: "all", name: "Semua" },
    { id: "coffee", name: "Coffee" },
    { id: "non-coffee", name: "Non-Coffee" },
    { id: "food", name: "Makanan" },
    { id: "snacks", name: "Snacks" },
];

export const menuItems: MenuItem[] = [
    {
        id: 1,
        name: "Espresso",
        price: 18000,
        category: "coffee",
        description: "Shot espresso murni dengan crema sempurna",
        badge: "Best Seller",
    },
    {
        id: 2,
        name: "Cappuccino",
        price: 25000,
        category: "coffee",
        description: "Espresso dengan steamed milk dan foam lembut",
        badge: "Recommended",
    },
    {
        id: 3,
        name: "Cafe Latte",
        price: 28000,
        category: "coffee",
        description: "Espresso dengan susu segar dan latte art cantik",
        badge: "Best Seller",
    },
    {
        id: 4,
        name: "Americano",
        price: 20000,
        category: "coffee",
        description: "Espresso dengan hot water, bold dan clean",
    },
    {
        id: 5,
        name: "V60 Pour Over",
        price: 30000,
        category: "coffee",
        description: "Manual brew single origin pilihan hari ini",
        badge: "New",
    },
    {
        id: 6,
        name: "Affogato",
        price: 32000,
        category: "coffee",
        description: "Vanilla ice cream disiram espresso panas",
    },
    {
        id: 7,
        name: "Matcha Latte",
        price: 28000,
        category: "non-coffee",
        description: "Matcha Jepang premium dengan susu segar",
        badge: "Best Seller",
    },
    {
        id: 8,
        name: "Chocolate Bliss",
        price: 26000,
        category: "non-coffee",
        description: "Dark chocolate Belgia dengan susu hangat",
    },
    {
        id: 9,
        name: "Taro Latte",
        price: 25000,
        category: "non-coffee",
        description: "Taro creamy dengan susu dan topping whipped cream",
        badge: "New",
    },
    {
        id: 10,
        name: "Fresh Lemon Tea",
        price: 18000,
        category: "non-coffee",
        description: "Teh pilihan dengan perasan lemon segar",
    },
    {
        id: 11,
        name: "Nasi Goreng Cafe",
        price: 35000,
        category: "food",
        description: "Nasi goreng special dengan telur mata sapi dan kerupuk",
        badge: "Best Seller",
    },
    {
        id: 12,
        name: "Chicken Sandwich",
        price: 32000,
        category: "food",
        description: "Roti sourdough dengan ayam grill dan sayuran segar",
        badge: "Recommended",
    },
    {
        id: 13,
        name: "Pasta Aglio Olio",
        price: 38000,
        category: "food",
        description: "Spaghetti dengan olive oil, garlic, dan chili flakes",
    },
    {
        id: 14,
        name: "French Fries",
        price: 22000,
        category: "snacks",
        description: "Kentang goreng crispy dengan saus pilihan",
    },
    {
        id: 15,
        name: "Banana Cake",
        price: 25000,
        category: "snacks",
        description: "Kue pisang homemade dengan topping walnut",
        badge: "Recommended",
    },
    {
        id: 16,
        name: "Croissant",
        price: 20000,
        category: "snacks",
        description: "Croissant butter flaky fresh from oven",
        badge: "New",
    },
];
