// TODO quoteSlice create
// don't forget action and reducer
// name: 'quote'

import { createSlice } from "@reduxjs/toolkit";

const quoteSlice = createSlice({
    name: "quote",
    initialState: "",
    reducers: {
        setQuote: (state, action) => action.payload,
    },
});

export const { setQuote } = quoteSlice.actions;
export default quoteSlice.reducer;
