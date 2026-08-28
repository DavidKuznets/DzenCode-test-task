export type Product = {
  id: number;
  name: string;
  serial: string;
  type: string;
  status: string;
  condition: "Новый" | "Б/У";
  warrantyFrom: string;
  warranty: string;
  priceUsd: number;
  priceUah: number;
  orderId: number;
  image: string;
};

export type Order = {
  id: number;
  name: string;
  created: string;
  createdShort: string;
  totalUsd: number;
  totalUah: number;
  products: Product[];
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: "Администратор" | "Менеджер" | "Кладовщик";
  active: boolean;
  initials: string;
};
