import assert from "node:assert/strict";
import test from "node:test";
import { event } from "../config/event.ts";
import {
  menuLegend,
  menuNote,
  menuPrints,
  menuSections,
} from "../config/menu.ts";

test("the menu transcription matches the printed menus item by item", () => {
  assert.equal(event.showMenu, true);
  assert.deepEqual(
    menuSections.map((section) => ({
      label: section.label,
      when: section.when,
      credit: section.creditCardId,
      items: section.items,
    })),
    [
      {
        label: "Snacks & Soup",
        when: "Available at 6:30 PM",
        credit: "food",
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
        label: "Appetizers",
        when: "Served at 7:00 PM",
        credit: "food",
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
        label: "Main Course",
        when: "Served at 7:30 PM",
        credit: "food",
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
            description:
              "Yukon Golds with butter, cheddar, bacon bits and parsley",
            tags: ["gf", "not-vegan"],
          },
        ],
      },
      {
        label: "Desserts",
        when: "",
        credit: "desserts",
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
    ],
  );

  assert.deepEqual(
    menuLegend.map((item) => `${item.label} ${item.meaning}`),
    [
      "GF Gluten free",
      "Not GF Contains gluten",
      "Not vegan Contains animal products",
      "Vegan Plant based",
    ],
  );
  assert.equal(
    menuNote,
    "Please let your host know about any allergies or dietary needs.",
  );

  const food = event.credits.find((credit) => credit.cardId === "food");
  const desserts = event.credits.find((credit) => credit.cardId === "desserts");
  assert.equal(food && `${food.role} by ${food.name}`, "Food by Jeremy");
  assert.equal(
    desserts && `${desserts.role} by ${desserts.name}`,
    "Desserts by Chris",
  );
  assert.equal(menuPrints.length, 2);
  assert.ok(menuPrints.every((item) => item.src.startsWith("/menu/") && item.src.endsWith(".webp")));
});
