import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types";

type UsersState = { items: User[] };

const initialState: UsersState = {
  items: [
    { id: 1, name: "Алексей Коваленко", email: "alexey@inventory.local", role: "Администратор", active: true, initials: "АК" },
    { id: 2, name: "Мария Соколова", email: "maria@inventory.local", role: "Менеджер", active: true, initials: "МС" },
    { id: 3, name: "Иван Петренко", email: "ivan@inventory.local", role: "Кладовщик", active: false, initials: "ИП" },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<Omit<User, "id" | "initials" | "active">>) => {
      const initials = action.payload.name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
      state.items.unshift({ ...action.payload, id: Date.now(), initials, active: true });
    },
    toggleUserStatus: (state, action: PayloadAction<number>) => {
      const user = state.items.find((item) => item.id === action.payload);
      if (user) user.active = !user.active;
    },
  },
});

export const { addUser, toggleUserStatus } = usersSlice.actions;
export default usersSlice.reducer;
