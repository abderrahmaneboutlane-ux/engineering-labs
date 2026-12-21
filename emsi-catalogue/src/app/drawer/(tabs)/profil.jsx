import { useSelector } from 'react-redux';

import { useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

export default function Profil() {
  const { user, logout } = useAuth(); // l'utilisateur connecté vient du contexte

  const nbCommandes = useSelector(s => s.commandes.liste.filter(c => c.login === user?.login).length);
  const [nom, setNom] = useState(user?.nom);
  const [email, setEmail] = useState(user?.login + "@emsi.ma");
  const [telephone, setTelephone] = useState("0600000000");

  function enregistrer() {
    Alert.alert("Succès", "Profil enregistré !");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Mon profil</Text>
      <Text style={styles.label}>Connecté en tant que : {user?.login}</Text>

      <Text style={styles.label}>Commandes passées : {nbCommandes}</Text>
      <Text style={styles.label}>Nom</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>Téléphone</Text>
      <TextInput
        style={styles.input}
        value={telephone}
        onChangeText={setTelephone}
        keyboardType="phone-pad"
      />

      <Pressable
        style={styles.bouton}
        onPress={enregistrer}
      >
        <Text style={styles.texteBouton}>
          Enregistrer
        </Text>
      </Pressable>

      <Pressable
        style={[styles.bouton, styles.boutonDeconnexion]}
        onPress={logout}
      >
        <Text style={styles.texteBouton}>
          Se déconnecter
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F7FA"
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#172B4D"
  },
  label: {
    fontSize: 15,
    marginBottom: 6
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 18
  },
  bouton: {
    backgroundColor: "#172B4D",
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },
  boutonDeconnexion: {
    backgroundColor: "#DC2626",
    marginTop: 12
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16
  }
});
