import { Redirect } from "expo-router";

// Point d'entrée de l'app : on envoie vers le menu (Drawer + Tabs)
export default function Index() {
  return <Redirect href="/drawer" />;
}
