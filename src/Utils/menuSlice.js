import { createSlice } from "@reduxjs/toolkit";

const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        isMenuOpen: true
    },
    reducers: {
        menuToggle: (state) => {
            state.isMenuOpen = !state.isMenuOpen
        },
        closeMenu: (state) => {
            state.isMenuOpen = false;
        }
    }
})

export const { menuToggle, closeMenu } = menuSlice.actions;
export default menuSlice.reducer;