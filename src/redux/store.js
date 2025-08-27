import { configureStore } from "@reduxjs/toolkit";
import cryptoReducer from "./feature/crypto/cryptoSlice";
import favouriteReducer from "./feature/favourite/favouriteSlice";

export const store = configureStore({
  reducer: {
    crypto: cryptoReducer,
    favourite: favouriteReducer,
  },
});
