// Costa Burger Menu - Completamente editable
// Cambiar precios, nombres, descripciones e imágenes aquí sin tocar código React

export const menuItems = [
  // BURGERS
  {
    id: 1,
    name: "DOUBLE SMASHED",
    price: 12.50,
    category: "burgers",
    image: "/images/double-smashed.jpg",
    description: "Dos carnes prensadas 80g c/u + cheddar + tomate + lechuga + cebolla caramelizada",
    available: true
  },
  {
    id: 2,
    name: "CRISPY CHICKEN",
    price: 11.00,
    category: "burgers",
    image: "/images/crispy-chicken.jpg",
    description: "Pechuga de pollo rebozada + queso derretido + salsa chipotle + lechuga",
    available: true
  },
  {
    id: 3,
    name: "TRIPLE BACON",
    price: 14.50,
    category: "burgers",
    image: "/images/triple-bacon.jpg",
    description: "Tres carnes 60g c/u + triple bacon + queso doble + huevo frito + mayonesa",
    available: true
  },
  {
    id: 4,
    name: "VEGGIE POWER",
    price: 10.00,
    category: "burgers",
    image: "/images/veggie-power.jpg",
    description: "Hamburguesa de lentejas + aguacate + tomate + lechuga + queso vegano",
    available: true
  },

  // COMPLEMENTOS
  {
    id: 5,
    name: "PAPAS CRUNCH",
    price: 3.50,
    category: "sides",
    image: "/images/papas-crunch.jpg",
    description: "Papas fritas crocantes con sal marina",
    available: true
  },
  {
    id: 6,
    name: "ONION RINGS",
    price: 4.00,
    category: "sides",
    image: "/images/onion-rings.jpg",
    description: "Aros de cebolla rebozados y crujientes",
    available: true
  },
  {
    id: 7,
    name: "SWEET POTATO",
    price: 4.50,
    category: "sides",
    image: "/images/sweet-potato.jpg",
    description: "Papas batata fritas con especias",
    available: true
  },

  // BEBIDAS
  {
    id: 8,
    name: "COCA COLA",
    price: 2.50,
    category: "drinks",
    image: "/images/coca-cola.jpg",
    description: "Bebida refrescante clásica 350ml",
    available: true
  },
  {
    id: 9,
    name: "JUGO NATURAL",
    price: 3.00,
    category: "drinks",
    image: "/images/jugo-natural.jpg",
    description: "Jugo de naranja recién exprimido",
    available: true
  },
  {
    id: 10,
    name: "MILKSHAKE",
    price: 4.00,
    category: "drinks",
    image: "/images/milkshake.jpg",
    description: "Batido cremoso - sabores: vainilla, fresa, chocolate",
    available: true
  },

  // SAUCES
  {
    id: 11,
    name: "SALSA EXTRA",
    price: 0.50,
    category: "sauces",
    image: "/images/salsa-extra.jpg",
    description: "Mayonesa, ketchup o mostaza - elige tu favorita",
    available: true
  },
  {
    id: 12,
    name: "GUACAMOLE",
    price: 1.50,
    category: "sauces",
    image: "/images/guacamole.jpg",
    description: "Aguacate fresco molido con limón",
    available: true
  }
];

// Categorías disponibles
export const categories = [
  { id: "burgers", name: "BURGERS", icon: "fastfood" },
  { id: "sides", name: "COMPLEMENTOS", icon: "local_dining" },
  { id: "drinks", name: "BEBIDAS", icon: "local_drink" },
  { id: "sauces", name: "EXTRAS", icon: "ketchup" }
];

// Configuración de la tienda
export const storeConfig = {
  name: "COSTA BURGER",
  phone: "+56912345678",
  whatsapp: "56912345678", // sin +
  email: "pedidos@costaburger.cl",
  address: "Av. Costa 123, Coquimbo",
  deliveryTime: "30-45 mins",
  deliveryFee: 2.00,
  minOrder: 8.00
};
