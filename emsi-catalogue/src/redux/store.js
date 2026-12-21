import panier from '../store/panierStore';
import { configureStore } from '@reduxjs/toolkit';
import commandes from './commandesSlice';
import favoris from './favorisSlice';

export const store = configureStore({ reducer: { commandes, favoris, panier } });
