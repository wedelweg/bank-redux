//TODO fix putQuote

import { setQuote } from "../quote/quoteSlice.js";

export const fetchQuote = () => async (dispatch) => {
    try {
        dispatch(setQuote("Pending..."));
        const res = await fetch("https://api.gameofthronesquotes.xyz/v1/random");
        const data = await res.json();
        dispatch(setQuote(data.sentence));
    } catch (e) {
        dispatch(setQuote("Failed to fetch"));
    }
};


// export const fetchQuote = () =>{
//     return dispatch => {
//         dispatch(putQuote('Pending...'));
//         fetch('https://api.gameofthronesquotes.xyz/v1/random')
//             .then(response => response.json())
//             .then(data => dispatch(putQuote(data.sentence)))
//             .catch(()=> dispatch(putQuote('Failed to fetch')))
//     }
// }
