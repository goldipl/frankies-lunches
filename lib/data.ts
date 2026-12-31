import type { StaticImageData } from "next/image";
import clubSandwich from "@/assets/images/club-sandwich.jpg";
import doubleBurger from "@/assets/images/double-burger.jpg";
import gardenSalad from "@/assets/images/garden-salad.jpg";
import salmonBowl from "@/assets/images/salmon-bowl.jpg";
import steakPlate from "@/assets/images/steak-plate.jpg";
import toastie from "@/assets/images/toastie.jpg";

export type Item = { id: string; name: string; price: number };

export type Dish = Item & {
  description: string;
  image: StaticImageData;
  alt: string;
};

export const dishes: Dish[] = [
  {
    id: "club",
    name: "Turkey Club",
    description: "Smoked turkey, cheddar, tomato and crisp lettuce on seeded rye.",
    price: 9.5,
    image: clubSandwich,
    alt: "Stacked turkey sandwich on seeded bread",
  },
  {
    id: "bowl",
    name: "Salmon Bowl",
    description: "Roasted salmon, egg, sweetcorn, cucumber and red cabbage.",
    price: 12.5,
    image: salmonBowl,
    alt: "Bowl with salmon, egg and chopped vegetables",
  },
  {
    id: "burger",
    name: "The Two-Hander",
    description: "Pair of chargrilled patties in floury buns with tomato and greens.",
    price: 11,
    image: doubleBurger,
    alt: "Two burgers held together with skewers",
  },
  {
    id: "toastie",
    name: "Corner Toastie",
    description: "Pressed till it crunches. Three dips on the side, no extra charge.",
    price: 8,
    image: toastie,
    alt: "Grilled toasted sandwich with three dips",
  },
  {
    id: "salad",
    name: "Walnut Greens",
    description: "Leaves, feta, olives, carrot and red onion with toasted walnuts.",
    price: 9,
    image: gardenSalad,
    alt: "Green salad with feta, olives and walnuts",
  },
  {
    id: "steak",
    name: "Chili Beef Plate",
    description: "Sliced rare beef, pickled onion, lettuce and a sharp chili dressing.",
    price: 14,
    image: steakPlate,
    alt: "Sliced beef with chili and red onion",
  },
];

/** The box shown in the hero. It has no photo, so it stays out of the menu. */
export const signatureBox: Item = { id: "box", name: "The Frankie Box", price: 13.5 };

export const items: Item[] = [signatureBox, ...dishes];

export const locations = [
  { name: "Market Street", address: "18 Market Street", hours: "Mon to Fri, 10:30 to 15:00" },
  { name: "Station Arcade", address: "Unit 4, Station Arcade", hours: "Mon to Sat, 10:00 to 16:00" },
  { name: "Harbour Yard", address: "52 Harbour Yard", hours: "Mon to Fri, 11:00 to 15:00" },
];

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
