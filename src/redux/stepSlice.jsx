import { createSlice } from "@reduxjs/toolkit";

const stepSlice = createSlice({
  name: "step",
  initialState: {
    currentStep: 0,
    steps: ["Start", "Step 1", "Step 2", "Step 3"],
  },
  reducers: {
    nextStep: (state) => {
      if (state.currentStep < state.steps.length - 1) {
        state.currentStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 0) {
        state.currentStep -= 1;
      }
    },
  },
});

export const { nextStep, prevStep } = stepSlice.actions;
export default stepSlice.reducer;
