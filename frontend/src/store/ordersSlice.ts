import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { deleteOrder, fetchOrders } from "../services/api";
import type { Order, Product } from "../types";

const image =
  "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=120&h=80&fit=crop";
const fallbackProducts = (orderId: number): Product[] =>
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
    image,
  }));

export const fallbackOrders: Order[] = [
  {
    id: 1,
    name: "Приход #1",
    created: "06 / Апр / 2017",
    createdShort: "04 / 12",
    totalUsd: 2500,
    totalUah: 250000.5,
    products: fallbackProducts(1),
  },
  {
    id: 2,
    name: "Приход #2",
    created: "06 / Сен / 2017",
    createdShort: "09 / 12",
    totalUsd: 0,
    totalUah: 50,
    products: fallbackProducts(2),
  },
  {
    id: 3,
    name: "Приход #3",
    created: "06 / Июн / 2017",
    createdShort: "06 / 12",
    totalUsd: 2500.85,
    totalUah: 50.25,
    products: fallbackProducts(3),
  },
  {
    id: 4,
    name: "Приход #4",
    created: "06 / Фев / 2017",
    createdShort: "02 / 12",
    totalUsd: 0,
    totalUah: 50.25,
    products: fallbackProducts(4),
  },
];

type OrdersState = {
  items: Order[];
  status: "idle" | "loading" | "succeeded" | "failed";
  source: "api" | "fallback";
};

type ProductChange = {
  orderId: number;
  productId: number;
};

type AddProductChange = {
  orderId: number;
  product: Product;
};

const initialState: OrdersState = {
  items: fallbackOrders,
  status: "idle",
  source: "fallback",
};

export const loadOrders = createAsyncThunk("orders/load", async () => {
  try {
    return { items: await fetchOrders(), source: "api" as const };
  } catch {
    return { items: fallbackOrders, source: "fallback" as const };
  }
});
export const removeOrder = createAsyncThunk(
  "orders/remove",
  async (id: number) => {
    try {
      await deleteOrder(id);
    } catch {
      /* fallback mode keeps the UI usable without the API */
    }
    return id;
  },
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    removeLocal: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((order) => order.id !== action.payload);
    },
    removeProduct: (state, action: PayloadAction<ProductChange>) => {
      const order = state.items.find(
        (item) => item.id === action.payload.orderId,
      );
      if (order) {
        order.products = order.products.filter(
          (product) => product.id !== action.payload.productId,
        );
      }
    },
    addProduct: (state, action: PayloadAction<AddProductChange>) => {
      const order = state.items.find(
        (item) => item.id === action.payload.orderId,
      );
      order?.products.unshift(action.payload.product);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadOrders.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(loadOrders.fulfilled, (state, action) => {
      state.items = action.payload.items;
      state.source = action.payload.source;
      state.status = "succeeded";
    });
    builder.addCase(loadOrders.rejected, (state) => {
      state.status = "failed";
    });
    builder.addCase(removeOrder.fulfilled, (state, action) => {
      state.items = state.items.filter((order) => order.id !== action.payload);
    });
  },
});

export const { addProduct, removeLocal, removeProduct } = ordersSlice.actions;
export default ordersSlice.reducer;
