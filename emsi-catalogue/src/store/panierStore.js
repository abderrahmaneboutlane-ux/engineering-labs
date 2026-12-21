import { createSlice } from '@reduxjs/toolkit';

const panier = createSlice({
  name: 'panier',
  initialState: { articles: [] },
  reducers: {
    ajouter(state, { payload: produit }) {
      const article = state.articles.find(a => a.id === produit.id);
      if (article) article.quantite += 1;
      else state.articles.push({ ...produit, quantite: 1 });
    },
    diminuer(state, { payload: id }) {
      const article = state.articles.find(a => a.id === id);
      if (article) article.quantite -= 1;
      state.articles = state.articles.filter(a => a.quantite > 0);
    },
    retirer(state, { payload: id }) {
      state.articles = state.articles.filter(a => a.id !== id);
    },
    viderPanier(state) {
      state.articles = [];
    },
  },
});

export const { ajouter, diminuer, retirer, viderPanier } = panier.actions;
export default panier.reducer;
