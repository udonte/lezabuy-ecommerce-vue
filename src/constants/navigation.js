export const navigation = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "Shop",
    to: "/shop",
  },
  {
    label: "Catalog",
    badge: "SALE",
    mega: true,
    children: [
      {
        title: "Popular",
        links: [
          { label: "Casual", to: "/shop/casual", badge: "NEW" },
          { label: "Exclusive", to: "/shop/exclusive" },
          { label: "Aligori", to: "/shop/aligori" },
          { label: "Churidar", to: "/shop/churidar" },
          { label: "Jeans", to: "/shop/jeans" },
          { label: "Dress", to: "/shop/dress" },
        ],
      },
      {
        title: "Best Selling",
        links: [
          { label: "Sandals", to: "/shop/sandals" },
          { label: "Bast shoe", to: "/shop/bast", badge: "NEW" },
          { label: "Boat shoe", to: "/shop/boat" },
          { label: "Chelsea boot", to: "/shop/chelsea" },
        ],
      },
      {
        title: "New Product",
        links: [
          { label: "Belt", to: "/shop/belt" },
          { label: "Wallets", to: "/shop/wallets" },
          { label: "Bags", to: "/shop/bags", badge: "SALE" },
          { label: "Cap", to: "/shop/cap" },
        ],
      },
    ],
  },
  {
    label: "Blog",
    children: [
      { label: "Latest Posts", to: "/blog" },
      { label: "Guides", to: "/blog/guides" },
    ],
  },
  {
    label: "Pages",
    children: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
];
