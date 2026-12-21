import { useDispatch, useSelector } from 'react-redux';
import { basculerFavori } from '../../../redux/favorisSlice';
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { articles } from "../../../data/articles";
import { ajouter } from "../../../store/panierStore";

export default function Accueil() {
  const dispatch = useDispatch();
  const favoris = useSelector(s => s.favoris);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>Catalogue EMSI</Text>

      {articles.map((a) => (
        <Pressable
          key={a.code}
          onPress={() =>
            router.push({
              pathname: "../details",
              params: { code: a.code },
            })
          }
          style={styles.carte}
        >
          <Text style={{ fontWeight: "bold" }}>{a.nom}</Text>
          <Text>
            {a.famille}-{a.stock} -{a.gamme}
          </Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Basculer le favori" onPress={() => dispatch(basculerFavori(a.code))}>
            <Text style={{ fontSize: 24 }}>{favoris.includes(a.code) ? '♥' : '♡'}</Text>
          </Pressable>
          <Text style={styles.prix}>{a.prixHT} DH HT</Text>

          <Pressable
            style={styles.boutonAjouter}
            onPress={() => dispatch(ajouter({ id: a.code, nom: a.nom, prix: a.prixHT }))}
          >
            <Text style={styles.texteBouton}>Ajouter au panier</Text>
          </Pressable>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15,
  },
  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
    color: "red",
  },
  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
  },
  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  prix: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1D4ED8",
    marginTop: 4,
  },
  boutonAjouter: {
    backgroundColor: "#1D4ED8",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
  },
});