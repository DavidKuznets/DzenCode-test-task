const productImage =
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=120&h=80&fit=crop";
const products = (orderId) =>
  Array.from({ length: 23 }, (_, index) => ({
    id: orderId * 1000 + index,
    name: "Gigabyte Technology X58-USB3 (Socket 1366) 6 X58-USB3",
    serial: "SN-12.3456789",
    type: ["Монитор", "Телефон", "Ноутбук"][index % 3],
    status: index % 2 === 1 ? "В ремонте" : "Свободен",
    condition: index % 2 === 1 ? "Б/У" : "Новый",
    warrantyFrom: "06 / Апр / 2017",
    warranty: "06 / Авг / 2025",
    priceUsd: 2500.85,
    priceUah: 500.25,
    orderId,
    image: productImage,
  }));
export const orders = [
  {
    id: 1,
    name: "Длинное предлинное длиннющее название прихода",
    created: "06 / Апр / 2017",
    createdShort: "04 / 12",
    totalUsd: 2500,
    totalUah: 250000.5,
    products: products(1),
  },
  {
    id: 2,
    name: "Длинное название прихода",
    created: "06 / Сен / 2017",
    createdShort: "09 / 12",
    totalUsd: 0,
    totalUah: 50,
    products: products(2),
  },
  {
    id: 3,
    name: "Длинное предлинное длиннющее название прихода",
    created: "06 / Июн / 2017",
    createdShort: "06 / 12",
    totalUsd: 2500.85,
    totalUah: 50.25,
    products: products(3),
  },
  {
    id: 4,
    name: "Длинное предлинное название прихода",
    created: "06 / Фев / 2017",
    createdShort: "02 / 12",
    totalUsd: 0,
    totalUah: 50.25,
    products: products(4),
  },
];
