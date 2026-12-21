import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '../../context/AuthContext';
import { marquerLivree, supprimerCommande, viderHistorique } from '../../redux/commandesSlice';
import { ajouter } from '../../store/panierStore';

export default function Commandes() {
  const { user } = useAuth();
  const toutes = useSelector(state => state.commandes.liste);
  const dispatch = useDispatch();
  const commandes = toutes.filter(c => c.login === user?.login);
  const depenses = commandes.reduce((somme, c) => somme + c.total, 0);

  function recommander(commande) {
    for (const article of commande.articles) {
      for (let i = 0; i < article.quantite; i++) dispatch(ajouter(article));
    }
  }

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>Total dépensé : {depenses} DH</Text>
      <FlatList data={commandes} keyExtractor={c => String(c.id)}
        ListEmptyComponent={<Text>Aucune commande pour le moment</Text>}
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.titre}>Commande du {item.date}</Text>
            <Text>{item.statut}</Text>
            {item.articles.map(a => <Text key={a.id}>{a.nom} × {a.quantite} = {a.prix * a.quantite} DH</Text>)}
            <Text>Total : {item.total} DH</Text>
            {item.statut !== 'Livrée' && <Button title="Marquer livrée" onPress={() => dispatch(marquerLivree(item.id))} />}
            <Button title="Recommander" onPress={() => recommander(item)} />
            <Button title="Supprimer cette commande" color="#B42318" onPress={() => dispatch(supprimerCommande(item.id))} />
          </View>
        )} />
      {commandes.length > 0 && <Button title="Vider mon historique" color="#B42318" onPress={() => dispatch(viderHistorique(user.login))} />}
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 16, backgroundColor: '#F3F6FA', gap: 12 },
  titre: { fontSize: 17, fontWeight: 'bold', color: '#172B4D' },
  carte: { padding: 16, marginBottom: 12, gap: 8, backgroundColor: 'white', borderRadius: 8 },
});
