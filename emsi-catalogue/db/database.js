import { openDatabaseAsync } from 'expo-sqlite';
import { ajouterCommandeSupabase, lireCommandesSupabase, supprimerCommandeSupabase } from './supabaseClient';

let connexion;
async function ouvrirBase() {
  const db = await openDatabaseAsync('commandes.db');
  await db.execAsync('CREATE TABLE IF NOT EXISTS commandes (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT, total REAL, contenu TEXT, latitude REAL, longitude REAL, supabase_id TEXT)');
  const colonnes = await db.getAllAsync('PRAGMA table_info(commandes)');
  if (!colonnes.some(c => c.name === 'latitude')) await db.execAsync('ALTER TABLE commandes ADD COLUMN latitude REAL');
  if (!colonnes.some(c => c.name === 'longitude')) await db.execAsync('ALTER TABLE commandes ADD COLUMN longitude REAL');
  if (!colonnes.some(c => c.name === 'supabase_id')) await db.execAsync('ALTER TABLE commandes ADD COLUMN supabase_id TEXT');
  return db;
}

export function initDB() {
  if (!connexion) connexion = ouvrirBase().catch(error => { connexion = undefined; throw error; });
  return connexion;
}

export async function sauvegarderCommande(items, total, latitude, longitude) {
  if (!items.length) return null;
  const date = new Date().toISOString();
  const db = await initDB();
  const local = await db.runAsync('INSERT INTO commandes (date,total,contenu,latitude,longitude) VALUES (?,?,?,?,?)', date, total, JSON.stringify(items), latitude, longitude);
  const commande = await ajouterCommandeSupabase(items, total, date);
  await db.runAsync('UPDATE commandes SET supabase_id = ? WHERE id = ?', String(commande.id), local.lastInsertRowId);
  return commande;
}

// Les anciennes commandes ne possèdent pas encore d'identifiant Supabase local.
function cleAncienne(date, total, articles) {
  const lignes = articles.map(a => [a.id, a.quantite, a.prix]);
  return JSON.stringify([Date.parse(date), Number(total), lignes]);
}

export async function getCommandes() {
  const commandes = await lireCommandesSupabase();
  const db = await initDB();
  const locales = await db.getAllAsync('SELECT supabase_id, date, total, contenu, latitude, longitude FROM commandes WHERE latitude IS NOT NULL AND longitude IS NOT NULL');
  const positions = new Map();
  const anciennes = new Map();
  for (const ligne of locales) {
    if (ligne.supabase_id) {
      positions.set(ligne.supabase_id, ligne);
    } else {
      const cle = cleAncienne(ligne.date, ligne.total, JSON.parse(ligne.contenu));
      anciennes.set(cle, anciennes.has(cle) ? null : ligne);
    }
  }
  return commandes.map(commande => {
    const position = positions.get(String(commande.id)) ?? anciennes.get(cleAncienne(commande.date, commande.total, commande.contenu));
    if (!position) return commande;
    return { ...commande, latitude: position.latitude, longitude: position.longitude };
  });
}

export async function supprimerCommande(id) {
  await supprimerCommandeSupabase(id);
}
