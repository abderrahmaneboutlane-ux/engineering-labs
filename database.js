import { openDatabaseAsync } from 'expo-sqlite';

let connexion;

async function ouvrirBase() {
  const db = await openDatabaseAsync('commandes.db');
  await db.execAsync(`CREATE TABLE IF NOT EXISTS commandes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT,
  total REAL,
  contenu TEXT,
  latitude REAL,
  longitude REAL
)`);

const colonnes = await db.getAllAsync(
  'PRAGMA table_info(commandes)'
);

if (!colonnes.some(c => c.name === 'latitude')) {
  await db.execAsync(
    'ALTER TABLE commandes ADD COLUMN latitude REAL'
  );
}

if (!colonnes.some(c => c.name === 'longitude')) {
  await db.execAsync(
    'ALTER TABLE commandes ADD COLUMN longitude REAL'
  );
}
  return db;
}

export function initDB() {
  if (!connexion) {
    connexion = ouvrirBase().catch(error => {
      connexion = undefined;
      throw error;
    });
  }
  return connexion;
}

export async function sauvegarderCommande(
  items, total, latitude, longitude
) {
  if (!items.length) return;

  const db = await initDB();

  await db.runAsync(
    `INSERT INTO commandes
    (date, total, contenu, latitude, longitude)
    VALUES (?, ?, ?, ?, ?)`,
    new Date().toISOString(),
    total,
    JSON.stringify(items),
    latitude,
    longitude
  );
}

export async function getCommandes() {
  const db = await initDB();
  const lignes = await db.getAllAsync('SELECT * FROM commandes ORDER BY date DESC, id DESC');
  return lignes.map(ligne => ({ ...ligne, contenu: JSON.parse(ligne.contenu) }));
}

export async function supprimerCommande(id) {
  const db = await initDB();
  await db.runAsync('DELETE FROM commandes WHERE id = ?', id);
}
