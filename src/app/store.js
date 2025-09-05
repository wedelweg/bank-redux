import { configureStore } from "@reduxjs/toolkit";
import balanceReducer from "../features/account/balanceSlice.js";
import logger from "redux-logger";
import quoteReducer from "../features/quote/quoteSlice.js";

export const store = configureStore({
    reducer: {
        balance: balanceReducer,
        quote: quoteReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(logger),
});


// import {configureStore} from "@reduxjs/toolkit";
//
// export const store = configureStore({
//     reducer: {
//         // TODO переделать с RTK так же и проект с icq
//         // balance:
//         // quote:
//         //
//     },
// });