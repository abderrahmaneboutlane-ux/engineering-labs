import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { getCommandes, supprimerCommande } from '../db/database';

export default function CommandesSauvegardees() {
  const [commandes, setCommandes] = useState(null);
  const [erreur, setErreur] = useState('');

  const charger = useCallback(async () => {
    try {
      setCommandes(await getCommandes());
      setErreur('');
    } catch {
      setErreur('Lecture des commandes impossible.');
    }
  }, []);

  useFocusEffect(useCallback(() => { charger(); }, [charger]));

  async function supprimer(id) {
    try {
      await supprimerCommande(id);
      await charger();
    } catch {
      setErreur('Suppression impossible.');
    }
  }

  return (
    <FlatList style={styles.page} contentContainerStyle={{ padding: 16 }}
      data={commandes} keyExtractor={item => String(item.id)}
      ListHeaderComponent={erreur ? <Text>{erreur}</Text> : null}
      ListEmptyComponent={commandes && !erreur ? <Text>Aucune commande sauvegardée</Text> : null}
      renderItem={({ item }) => (
        <View style={styles.carte}>
          <Text style={styles.titre}>Commande n° {item.id}</Text>
          <Text>{new Date(item.date).toLocaleString('fr-FR')}</Text>
          {item.contenu.map(a => <Text key={a.id}>{a.nom} × {a.quantite}</Text>)}
          <Text style={styles.titre}>Total : {item.total} DH</Text>
          {item.latitude != null && item.longitude != null ? (
  <View>
    <Text>📍 Localisation de la commande</Text>
    <Text>Latitude : {item.latitude}</Text>
    <Text>Longitude : {item.longitude}</Text>
  </View>
) : (
  <Text>Localisation non disponible</Text>
)}
          <Button title="Supprimer" color="#B42318" onPress={() => supprimer(item.id)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F3F6FA' },
  carte: { backgroundColor: 'white', padding: 16, borderRadius: 8, marginBottom: 12, gap: 10 },
  titre: { color: '#172B4D', fontSize: 17, fontWeight: 'bold' },
});
