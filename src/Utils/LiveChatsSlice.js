import { createSlice } from "@reduxjs/toolkit";

const LiveChatSlice = createSlice({
    name: 'chat',
    initialState: {
        messages: []
    },
    reducers: {
        addMsgs: (state, action) => {
            state.messages.push(action.payload);
            // keep only last 20 messages
            if (state.messages.length > 20) {
                state.messages.shift(); // remove oldest
            }
        }
    }
})

export const { addMsgs } = LiveChatSlice.actions;
export default LiveChatSlice.reducer;