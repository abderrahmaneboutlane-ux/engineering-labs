import { createSlice } from '@reduxjs/toolkit';

const commandes = createSlice({
  name: 'commandes',
  initialState: { liste: [] },
  reducers: {
    ajouterCommande(state, action) {
      state.liste.unshift(action.payload);
    },
    supprimerCommande(state, action) {
      state.liste = state.liste.filter(c => c.id !== action.payload);
    },
    viderHistorique(state, action) {
      state.liste = state.liste.filter(c => c.login !== action.payload);
    },
    marquerLivree(state, action) {
      const commande = state.liste.find(c => c.id === action.payload);
      if (commande) commande.statut = 'Livrée';
    },
  },
});
export const { ajouterCommande, supprimerCommande, viderHistorique, marquerLivree } = commandes.actions;
export default commandes.reducer;
