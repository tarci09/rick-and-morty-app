import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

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
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const fetchCharacters = async () => {
    try {
      const response = await fetch("https://rickandmortyapi.com/api/character");
      const data = await response.json();
      setCharacters(data.results || []);
    } catch (error: any) {
      setErrorMsg(error?.message || "Napaka pri povezavi");
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const openDetails = (item: Character) => {
    router.push({
      pathname: "/character/[id]",
      params: {
        id: item.id.toString(),
        characterData: JSON.stringify(item),
      },
    });
  };

  const renderCharacter = ({ item }: { item: Character }) => (
    <TouchableOpacity style={styles.card} onPress={() => openDetails(item)}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.details}>
          {item.status} • {item.species}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {errorMsg !== "" && <Text style={styles.error}>{errorMsg}</Text>}
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCharacter}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  list: {
    padding: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222222",
  },
  details: {
    fontSize: 14,
    color: "#666666",
    marginTop: 4,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginTop: 12,
  },
});