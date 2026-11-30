import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Rick and Morty Characters</Text>
    </View>
  );
}

import React, { useState } from 'react';
import { View, Text } from 'react-native';

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Rick and Morty Characters</Text>
    </View>
  );
}

useEffect(() => {
  const fetchCharacters = async () => {
    try {
      const response = await fetch('https://rickandmortyapi.com/api/character');
      const json = await response.json();
      setCharacters(json.results);
    } catch (error) {
      console.log('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchCharacters();
}, []);

return (
  <ScrollView style={{ marginTop: 50, padding: 16 }}>
    {characters.map((c) => (
      <View key={c.id} style={{ marginBottom: 12 }}>
        <Text>{c.name} - {c.species} ({c.status})</Text>
      </View>
    ))}
  </ScrollView>
);

