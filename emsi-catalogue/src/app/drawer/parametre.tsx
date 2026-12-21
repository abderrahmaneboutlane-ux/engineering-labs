
import {
    useLocalSearchParams,
    useNavigation
} from "expo-router";
import { useEffect, useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    articles,
    calculerTTC,
    getEtatStock
} from "../../data/articles";

export default function Details() {

  const { code } = useLocalSearchParams();
  const navigation = useNavigation();

  const codeArticle = Array.isArray(code)
    ? code[0]
    : code;

  // Retrouver l'article par son code
  const article = articles.find(
    a => a.code === codeArticle
  );

  // Quantité sélectionnée
  const [quantite, setQuantite] = useState(1);

  // Synchroniser le titre de navigation
  useEffect(() => {
    navigation.setOptions({
      title: article?.nom ?? "Détails article"
    });
  }, [navigation, article?.nom]);

  if (!article) {
    return (
      <SafeAreaView
        edges={["bottom"]}
        style={styles.container}
      >
        <Text style={styles.titre}>
          Article introuvable
        </Text>
      </SafeAreaView>
    );
  }

  const prixTTC = calculerTTC(article);
  const disponible = article.stock > 0;

  const quantiteEffective = disponible
    ? quantite
    : 0;

  const total = prixTTC * quantiteEffective;

  return (
    <SafeAreaView
      edges={["bottom"]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.contenu}
      >
        <Text style={styles.titre}>
          {article.nom}
        </Text>

        <Text style={styles.info}>
          Référence : {article.code}
        </Text>

        <Text style={styles.info}>
          Marque : {article.marque}
        </Text>

        <Text style={styles.info}>
          Famille : {article.famille}
        </Text>

        <Text style={styles.info}>
          Gamme : {article.gamme}
        </Text>

        <Text style={styles.description}>
          {article.description}
        </Text>

        <View style={styles.carte}>
          <Text>
            Prix HT : {article.prixHT} MAD
          </Text>

          <Text>
            TVA : {article.tva}%
          </Text>

          <Text style={styles.prix}>
            Prix TTC : {prixTTC.toFixed(2)} MAD
          </Text>

          <Text>
            Stock : {article.stock} {article.unite}
          </Text>

          <Text style={styles.etat}>
            État : {getEtatStock(article)}
          </Text>
        </View>

        <Text style={styles.label}>
          Quantité : {quantiteEffective}
        </Text>

        <View style={styles.boutons}>
          <Pressable
            style={styles.bouton}
            disabled={!disponible || quantite <= 1}
            onPress={() =>
              setQuantite(q => Math.max(1, q - 1))
            }
          >
            <Text style={styles.texteBouton}>−</Text>
          </Pressable>

          <Pressable
            style={styles.bouton}
            disabled={
              !disponible ||
              quantite >= article.stock
            }
            onPress={() =>
              setQuantite(q =>
                Math.min(article.stock, q + 1)
              )
            }
          >
            <Text style={styles.texteBouton}>+</Text>
          </Pressable>
        </View>

        {!disponible && (
          <Text style={styles.rupture}>
            Article indisponible
          </Text>
        )}

        <View style={styles.total}>
          <Text style={styles.totalTexte}>
            Total TTC
          </Text>

          <Text style={styles.totalMontant}>
            {total.toFixed(2)} MAD
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA"
  },
  contenu: {
    padding: 20,
    paddingBottom: 40
  },
  titre: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 15
  },
  info: {
    fontSize: 15,
    color: "#475569",
    marginBottom: 7
  },
  description: {
    marginVertical: 15,
    color: "#334155"
  },
  carte: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 14,
    gap: 12,
    marginBottom: 25
  },
  prix: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#2563EB"
  },
  etat: {
    fontWeight: "bold"
  },
  label: {
    fontSize: 20,
    fontWeight: "bold"
  },
  boutons: {
    flexDirection: "row",
    gap: 15,
    marginVertical: 18
  },
  bouton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
    width: 70,
    alignItems: "center"
  },
  texteBouton: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold"
  },
  rupture: {
    color: "#DC2626",
    marginBottom: 15
  },
  total: {
    backgroundColor: "#DBEAFE",
    padding: 20,
    borderRadius: 14
  },
  totalTexte: {
    fontSize: 16
  },
  totalMontant: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1D4ED8",
    marginTop: 8
  }
});
