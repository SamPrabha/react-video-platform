import { configureStore } from "@reduxjs/toolkit";
import menuSlice from "./menuSlice";
import SearchSlice from "./SearchSlice";

const store = configureStore({
    reducer: {
        menu: menuSlice,
        search: SearchSlice
    }
})

export default store;