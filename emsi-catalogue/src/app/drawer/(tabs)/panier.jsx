import { nanoid } from '@reduxjs/toolkit';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useRef, useState } from "react";
import { Alert, Button, FlatList, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from 'react-redux';
import { sauvegarderCommande } from '../../../../db/database';
import { useAuth } from "../../../context/AuthContext";
import { ajouterCommande } from '../../../redux/commandesSlice';
import { ajouter, diminuer, retirer, viderPanier } from "../../../store/panierStore";
export default function Panier() {
  const articles = useSelector(state => state.panier.articles);
  const enCours = useRef(false);
  const [confirmation, setConfirmation] = useState('');
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  let total = 0;
  for (const a of articles) {
    total = total + a.prix * a.quantite;
  }

  const dispatch = useDispatch();

  function consulter() {
    router.push('/commandes-sauvegardees');
  }

  function avertir(texte) {
    if (Platform.OS === 'web') window.alert(texte);
    else Alert.alert(texte);
  }

  async function enregistrer() {
    if (enCours.current) return;
    if (!articles.length) return avertir('La commande est vide');
    enCours.current = true;
    try {
      const { status } =
  await Location.requestForegroundPermissionsAsync();

if (status !== 'granted') {
  avertir('Autorisation de localisation refusée');
  return;
}

const position = await Location.getCurrentPositionAsync({
  accuracy: Location.Accuracy.High,
});

const latitude = position.coords.latitude;
const longitude = position.coords.longitude;

await sauvegarderCommande(
  articles,
  total,
  latitude,
  longitude
);
      dispatch(viderPanier());
      setMessage('');
      const texte = 'Commande enregistrée avec succès';
      if (Platform.OS === 'web') setConfirmation(texte);
      else Alert.alert(texte, '', [{ text: 'OK', onPress: consulter }]);
    } catch {
      avertir('Enregistrement impossible');
    } finally {
      enCours.current = false;
    }
  }

  const sauvegarde = (
    <View style={{ gap: 8, marginVertical: 10 }}>
      <Button title="Enregistrer la commande" onPress={enregistrer} />
      <Button title="Commandes sauvegardées" onPress={consulter} />
    </View>
  );

  function commander() {
    if (!user || !articles.length) return;
    dispatch(ajouterCommande({
      id: nanoid(), date: new Date().toLocaleString('fr-FR'), login: user.login,
      articles: articles.map(a => ({ ...a })), total, statut: 'En préparation',
    }));
    setMessage("Commande validée pour " + user?.nom + " : " + total + " DH");
    dispatch(viderPanier());
  }

  if (confirmation) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>{confirmation}</Text>
        <Button title="OK" onPress={() => { setConfirmation(''); consulter(); }} />
      </View>
    );
  }

  if (articles.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>Votre panier est vide</Text>
        {message !== "" && <Text style={styles.succes}>{message}</Text>}
        {sauvegarde}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={articles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nom}>{item.nom}</Text>
              <Text>
                {item.prix} DH x {item.quantite} = {item.prix * item.quantite} DH
              </Text>
            </View>
            <Pressable style={styles.petitBouton} onPress={() => dispatch(diminuer(item.id))}>
              <Text style={styles.texteBouton}>-</Text>
            </Pressable>
            <Text style={styles.quantite}>{item.quantite}</Text>
            <Pressable style={styles.petitBouton} onPress={() => dispatch(ajouter(item))}>
              <Text style={styles.texteBouton}>+</Text>
            </Pressable>
            <Pressable onPress={() => dispatch(retirer(item.id))}>
              <Text style={styles.supprimer}>Supprimer</Text>
            </Pressable>
          </View>
        )}
      />
      <Text style={styles.total}>Total : {total} DH</Text>
      {sauvegarde}
      <Pressable style={styles.bouton} onPress={commander}>
        <Text style={styles.texteBouton}>Commander</Text>
      </Pressable>
      <Pressable style={[styles.bouton, styles.boutonVider]} onPress={() => dispatch(viderPanier())}>
        <Text style={styles.texteBouton}>Vider le panier</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#F3F6FA" },
  vide: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25 },
  titre: { fontSize: 20, fontWeight: "bold", color: "#172B4D" },
  succes: { color: "#16A34A", marginTop: 15, textAlign: "center" },
  ligne: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 12, borderRadius: 8, marginBottom: 10, gap: 8 },
  nom: { fontWeight: "bold", fontSize: 16, color: "#172B4D" },
  petitBouton: { backgroundColor: "#1D4ED8", width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  quantite: { fontSize: 16, fontWeight: "bold", minWidth: 20, textAlign: "center" },
  supprimer: { color: "#DC2626", marginLeft: 6 },
  total: { fontSize: 20, fontWeight: "bold", textAlign: "right", marginVertical: 15, color: "#172B4D" },
  bouton: { backgroundColor: "#1D4ED8", padding: 15, borderRadius: 8, alignItems: "center" },
  boutonVider: { backgroundColor: "#DC2626", marginTop: 10 },
  texteBouton: { color: "white", fontWeight: "bold", fontSize: 16 },
});