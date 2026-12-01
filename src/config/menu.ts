export type DietaryTag = "gf" | "not-gf" | "vegan" | "not-vegan";

export type MenuItem = {
  name: string;
  description: string;
  tags: DietaryTag[];
};

export type MenuSection = {
  id: string;
  label: string;
  when: string;
  creditCardId?: "food" | "desserts";
  items: MenuItem[];
};

export type MenuLegendItem = {
  tag: DietaryTag;
  label: string;
  meaning: string;
};

export type MenuPrint = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

/** Short badge labels and the meanings printed on the physical menus. */
export const menuLegend: MenuLegendItem[] = [
  { tag: "gf", label: "GF", meaning: "Gluten free" },
  { tag: "not-gf", label: "Not GF", meaning: "Contains gluten" },
  { tag: "not-vegan", label: "Not vegan", meaning: "Contains animal products" },
  { tag: "vegan", label: "Vegan", meaning: "Plant based" },
];

export const menuNote =
  "Please let your host know about any allergies or dietary needs.";

export const menuPrints: MenuPrint[] = [
  {
    src: "/menu/party-menu.webp",
    alt: "Holiday party menu for Christmas at the Chateau, Saturday, December 5, 2026",
    label: "Holiday party menu",
    width: 816,
    height: 1056,
  },
  {
    src: "/menu/dessert-menu.webp",
    alt: "Holiday dessert menu for Christmas at the Chateau, Saturday, December 5, 2026",
    label: "Holiday dessert menu",
    width: 816,
    height: 1056,
  },
];

export const menuSections: MenuSection[] = [
  {
    id: "snacks-soup",
    label: "Snacks & Soup",
    when: "Available at 6:30 PM",
    creditCardId: "food",
    items: [
      {
        name: "Chips & Queso",
        description: "Warm Velveeta queso with beanless chili",
        tags: ["not-gf", "not-vegan"],
      },
      {
        name: "Charcuterie Board",
        description: "An assortment of cured meats and cheeses",
        tags: ["not-gf", "not-vegan"],
      },
      {
        name: "Turkey & Cabbage Soup",
        description:
          "Turkey, cabbage, spinach and root vegetables in a soy ginger broth",
        tags: ["gf", "not-vegan"],
      },
    ],
  },
  {
    id: "appetizers",
    label: "Appetizers",
    when: "Served at 7:00 PM",
    creditCardId: "food",
    items: [
      {
        name: "Spinach Stuffed Mushrooms",
        description:
          "Spinach, garlic, Parmesan, Gouda and mozzarella under gluten-free crumbs",
        tags: ["gf", "not-vegan"],
      },
      {
        name: "Sesame Marinated Asparagus",
        description:
          "Asparagus in sesame oil and rice wine vinegar, finished with toasted sesame seeds",
        tags: ["gf", "vegan"],
      },
    ],
  },
  {
    id: "main-course",
    label: "Main Course",
    when: "Served at 7:30 PM",
    creditCardId: "food",
    items: [
      {
        name: "Baked Ham",
        description:
          "Glazed with honey, brown sugar, Dijon, citrus and warm spices",
        tags: ["gf", "not-vegan"],
      },
      {
        name: "Roasted Sweet Potato Stacks",
        description:
          "Sweet potato rounds roasted with plant-based butter, olive oil and fresh rosemary",
        tags: ["gf", "vegan"],
      },
      {
        name: "Roasted Golden Potato Stacks",
        description: "Yukon Golds with butter, cheddar, bacon bits and parsley",
        tags: ["gf", "not-vegan"],
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    when: "",
    creditCardId: "desserts",
    items: [
      {
        name: "Cranberry Cinnamon Rolls",
        description:
          "Soft yeasted rolls swirled with cranberries and cinnamon, finished with a sweet vanilla glaze",
        tags: ["not-gf", "not-vegan"],
      },
      {
        name: "Yule Log Cake",
        description:
          "Rolled cocoa sponge with vanilla cream, wrapped in chocolate ganache and dusted with powdered sugar",
        tags: ["not-gf", "not-vegan"],
      },
      {
        name: "Gluten-Free Yule Log Cake",
        description:
          "Syrup-brushed cocoa sponge rolled with vanilla whipped cream, topped with shaved chocolate and crushed peppermint",
        tags: ["gf", "not-vegan"],
      },
      {
        name: "Dark Chocolate Sea Salt Fudge",
        description:
          "Dark chocolate, coconut cream and cashew butter, finished with flaky sea salt",
        tags: ["gf", "vegan"],
      },
    ],
  },
];
