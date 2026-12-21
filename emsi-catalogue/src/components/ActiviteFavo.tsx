import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function ActiviteArticle() {
  const [favori, setFavori] = useState(false);
  return (
    <View>
      <Text>Favori : {favori ? 'Oui' : 'Non'}</Text>
      <Button title="Changer favori"
        onPress={() => setFavori(v => !v)} />
    </View>
  );
}
