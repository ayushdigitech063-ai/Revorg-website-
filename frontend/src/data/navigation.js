export const navigationLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Products",
    href: "/products",
  },
  {
    name: "Categories",
    href: "/categories",
    hasDropdown: true,
    dropdownItems: [
      {
        name: "Welcome Kits",
        desc: "A warm welcome, always.",
        icon: "PackageCheck",
        href: "/products?category=Welcome%20Kits",
      },
      {
        name: "Executive Gifts",
        desc: "For the achievers.",
        icon: "Gift",
        href: "/products?category=Executive%20Kits",
      },
      {
        name: "Drinkware",
        desc: "Insulated luxury mugs & tumblers.",
        icon: "PackageCheck",
        href: "/products?category=Drinkware",
      },
      {
        name: "Tech Gadgets",
        desc: "Wireless chargers & desk tech.",
        icon: "Gift",
        href: "/products?category=Tech%20Gadgets",
      },
      {
        name: "Branded Merchandise",
        desc: "Wear your brand with pride.",
        icon: "Shirt",
        href: "/products?category=Branded%20Merchandise",
      },
      {
        name: "Festive Hampers",
        desc: "Celebrate together.",
        icon: "CalendarCheck",
        href: "/products?category=Festive%20Hampers",
      },
    ],
  },
  {
    name: "Our Story",
    href: "/our-story",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];
