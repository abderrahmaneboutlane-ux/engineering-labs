import { createSlice } from '@reduxjs/toolkit';

const favoris = createSlice({
  name: 'favoris',
  initialState: [],
  reducers: {
    basculerFavori(state, { payload: id }) {
      if (state.includes(id)) return state.filter(code => code !== id);
      state.push(id);
    },
  },
});
export const { basculerFavori } = favoris.actions;
export default favoris.reducer;
