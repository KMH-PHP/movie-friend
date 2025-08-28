import { createSlice } from '@reduxjs/toolkit'

const headerSlice = createSlice({

    name: 'header',
    initialState: [] as string[],
    reducers: {
        addItem: (state, action) => {
            state.push(action.payload);
        },
        removeItem: (state, action) => {
            return state.filter(i => i !== action.payload);
        }
    }
});

export const { addItem, removeItem } = headerSlice.actions;
export default headerSlice.reducer;