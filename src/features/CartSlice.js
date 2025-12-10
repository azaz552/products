import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const item = state.find(i => i.id === action.payload.id);
      if (item) item.quantity++;
      else state.push({ ...action.payload, quantity: 1 });
    },
    removeFromCart: (state, action) => {
        return state.filter(i => i.id !== action.payload)
    },
    increment: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item) item.quantity++;
    },
    decrement: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity--;
    },
  },
});

export const { addToCart, removeFromCart, increment, decrement } = cartSlice.actions;
export default cartSlice.reducer;

👉 Je veux exporter séparément les actions du slice Pour que tu puisses les utiliser dans tes composants :

Le slice contient aussi un reducer (la fonction principale qui modifie le state selon les actions).

cartSlice.actions → pour envoyer des actions

cartSlice.reducer → pour dire au store comment modifier le state