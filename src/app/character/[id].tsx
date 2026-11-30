import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { Character } from "../index";

export default function CharacterDetails() {
  const { characterData, id } = useLocalSearchParams<{
    characterData?: string;
    id?: string;
  }>();

  let character: Character | null = null;
  if (characterData) {
    try {
      character = JSON.parse(characterData);
    } catch {
      character = null;
    }
  }

  if (!character) {
    return (
      <View style={styles.center}>
        <Text>Podatki za lik #{id ?? ""} niso na voljo.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>

      <View style={styles.box}>
        <Text style={styles.row}>
          <Text style={styles.label}>Status: </Text>
          {character.status}
        </Text>
        <Text style={styles.row}>
          <Text style={styles.label}>Vrsta: </Text>
          {character.species}
        </Text>
        <Text style={styles.row}>
          <Text style={styles.label}>Spol: </Text>
          {character.gender}
        </Text>
        <Text style={styles.row}>
          <Text style={styles.label}>Izvor: </Text>
          {character.origin?.name}
        </Text>
        <Text style={styles.row}>
          <Text style={styles.label}>Zadnja lokacija: </Text>
          {character.location?.name}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 16,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#222222",
    marginBottom: 16,
    textAlign: "center",
  },
  box: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    elevation: 2,
  },
  row: {
    fontSize: 16,
    marginBottom: 10,
    color: "#333333",
  },
  label: {
    fontWeight: "bold",
  },
});