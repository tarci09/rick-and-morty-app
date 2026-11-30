import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: { name: string };
  location: { name: string };
  image: string;
};

export default function Index() {
  const [characters, setCharacters] = useState<Character[]>([]);

  const fetchCharacters = async () => {
    try {
      const response = await fetch("https://rickandmortyapi.com/api/character");
      const data = await response.json();
      setCharacters(data.results || []);
    } catch (error) {
      console.log("Napaka pri nalaganju:", error);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liki iz serije</Text>
      <Text>Število naloženih likov: {characters.length}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
});