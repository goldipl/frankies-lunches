export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
};

export const dishes: Dish[] = [
  {
    id: "club",
    name: "Turkey Club",
    description: "Smoked turkey, cheddar, tomato and crisp lettuce on seeded rye.",
    price: 9.5,
    image: "/images/club-sandwich.jpg",
    alt: "Stacked turkey sandwich on seeded bread",
  },
  {
    id: "bowl",
    name: "Salmon Bowl",
    description: "Roasted salmon, egg, sweetcorn, cucumber and red cabbage.",
    price: 12.5,
    image: "/images/salmon-bowl.jpg",
    alt: "Bowl with salmon, egg and chopped vegetables",
  },
  {
    id: "burger",
    name: "The Two-Hander",
    description: "Pair of chargrilled patties in floury buns with tomato and greens.",
    price: 11,
    image: "/images/double-burger.jpg",
    alt: "Two burgers held together with skewers",
  },
  {
    id: "toastie",
    name: "Corner Toastie",
    description: "Pressed till it crunches. Three dips on the side, no extra charge.",
    price: 8,
    image: "/images/toastie.jpg",
    alt: "Grilled toasted sandwich with three dips",
  },
  {
    id: "salad",
    name: "Walnut Greens",
    description: "Leaves, feta, olives, carrot and red onion with toasted walnuts.",
    price: 9,
    image: "/images/garden-salad.jpg",
    alt: "Green salad with feta, olives and walnuts",
  },
  {
    id: "steak",
    name: "Chili Beef Plate",
    description: "Sliced rare beef, pickled onion, lettuce and a sharp chili dressing.",
    price: 14,
    image: "/images/steak-plate.jpg",
    alt: "Sliced beef with chili and red onion",
  },
];

export const locations = [
  { name: "Market Street", address: "18 Market Street", hours: "Mon to Fri, 10:30 to 15:00" },
  { name: "Station Arcade", address: "Unit 4, Station Arcade", hours: "Mon to Sat, 10:00 to 16:00" },
  { name: "Harbour Yard", address: "52 Harbour Yard", hours: "Mon to Fri, 11:00 to 15:00" },
];

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
