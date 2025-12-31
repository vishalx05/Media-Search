import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const collectionSlice = createSlice({
  name: "collection",
  initialState: {
    items: JSON.parse(localStorage.getItem("collection")) || [],
  },
  reducers: {
    addCollection: (state, action) => {
      const alreadyExists = state.items.find(
        (item) => item.id == action.payload.id
      );
      if (!alreadyExists) {
        state.items.push(action.payload);
        localStorage.setItem("collection", JSON.stringify(state.items));
      }
    },
    removeCollection: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      console.log(state.items)
      localStorage.setItem("collection", JSON.stringify(state.items));
    },
    clearCollection: (state) => {
      state.items = [];
      localStorage.removeItem("collection");
    },
    addedToast: () => {
      toast("Added to Collection !!");
    },
    removeToast: () => {
      toast("Item remove successfully ");
    },
  },
});

export const {
  addCollection,
  removeCollection,
  clearCollection,
  addedToast,
  removeToast,
} = collectionSlice.actions;
export default collectionSlice.reducer;
