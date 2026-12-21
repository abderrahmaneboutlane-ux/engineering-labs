import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSelector } from 'react-redux';

export default function TabsLayout() {
  // Nombre total d'articles dans le panier (sert pour le badge)
  const nombre = useSelector((state) =>
    state.panier.articles.reduce((somme, a) => somme + a.quantite, 0)
  );

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: "Articles" }}
      />

      <Tabs.Screen
        name="clients"
        options={{ title: "Clients" }}
      />

      <Tabs.Screen
        name="panier"
        options={{
          title: "Liste commande", tabBarLabel: "Panier",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
          tabBarBadge: nombre > 0 ? nombre : undefined,
        }}
      />
      <Tabs.Screen name="profil" options={{ title: "Profil" }} />
    </Tabs>
  );
}