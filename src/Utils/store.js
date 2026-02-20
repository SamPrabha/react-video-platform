import { configureStore } from "@reduxjs/toolkit";
import menuSlice from "./menuSlice";
import SearchSlice from "./SearchSlice";
import LiveChatSlice from "./LiveChatsSlice";


const store = configureStore({
    reducer: {
        menu: menuSlice,
        search: SearchSlice,
        chat: LiveChatSlice
    }
})

export default store;