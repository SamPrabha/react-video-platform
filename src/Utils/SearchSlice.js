import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
    name: 'search',
    initialState: {},
    reducers: {
        cacheResults: (state, action) => {
            // console.log(`this is the state ${state} and this is action ${action}`)
            state = Object.assign(state, action.payload)
        },
        clickedSearchString: (state, action) => {
            // console.log(action.payload);
            state.searchedString = action.payload
            // console.log(state)
        }
    }
})

export const { cacheResults, clickedSearchString } = SearchSlice.actions;
export default SearchSlice.reducer;