import { StyleSheet, Text, View } from "react-native";

export default function APropos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Catalogue EMSI</Text>
      <Text>Application réalisée dans le module Développement mobile (React Native).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F3F6FA" },
  titre: { fontSize: 22, fontWeight: "bold", color: "#172B4D", marginBottom: 10 }
});
