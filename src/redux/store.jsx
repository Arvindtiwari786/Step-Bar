import { configureStore } from "@reduxjs/toolkit";
import stepReducer from "../redux/stepSlice";

const store = configureStore({
  reducer: {
    step: stepReducer,
  },
});

export default store;
