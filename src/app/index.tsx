import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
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
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const fetchCharacters = async (query = "") => {
    try {
      setErrorMsg("");
      const trimmed = query.trim();
      const url = trimmed
        ? `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(
            trimmed
          )}`
        : "https://rickandmortyapi.com/api/character";

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || data.error) {
        setCharacters([]);
        setErrorMsg("Ni zadetkov za iskani niz.");
        return;
      }

      setCharacters(data.results || []);
    } catch (error: any) {
      setCharacters([]);
      setErrorMsg(error?.message || "Napaka pri povezavi");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCharacters(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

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
      <TextInput
        style={styles.searchInput}
        placeholder="Išči lik po imenu (npr. Rick, Morty)..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />

      {errorMsg !== "" && <Text style={styles.error}>{errorMsg}</Text>}

      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCharacter}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          errorMsg === "" ? (
            <Text style={styles.emptyText}>Ni likov za prikaz.</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dddddd",
    fontSize: 16,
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
    paddingHorizontal: 16,
  },
  emptyText: {
    textAlign: "center",
    color: "#666666",
    marginTop: 24,
  },
});