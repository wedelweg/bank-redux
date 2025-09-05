// TODO balanceSlice create
// don't forget action and reducer
// name: 'balance'

import { createSlice } from "@reduxjs/toolkit";

const balanceSlice = createSlice({
    name: "balance",
    initialState: 0,
    reducers: {
        deposit: (state, action) => state + action.payload,
        withdraw: (state, action) => {
            const newBalance = state - action.payload;
            return newBalance < 0 ? 0 : newBalance;
        }
    },
});

export const { deposit, withdraw } = balanceSlice.actions;
export default balanceSlice.reducer;
