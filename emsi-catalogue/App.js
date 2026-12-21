import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { initDB } from './db/database';

export default function App({ children }) {
  const [erreur, setErreur] = useState(false);
  useEffect(() => {
    initDB().catch(() => setErreur(true));
  }, []);
  if (erreur) return <Text>Impossible d’ouvrir la base des commandes.</Text>;
  return children;
}
