import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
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

const STATUS_FILTERS = ["All", "Alive", "Dead", "unknown"] as const;

export default function Index() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const fetchCharacters = async (
    query = "",
    status = "All",
    isRefresh = false
  ) => {
    try {
      setErrorMsg("");
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const params = new URLSearchParams();
      if (query.trim()) params.append("name", query.trim());
      if (status !== "All") params.append("status", status);

      const queryString = params.toString();
      const url = queryString
        ? `https://rickandmortyapi.com/api/character/?${queryString}`
        : "https://rickandmortyapi.com/api/character";

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok || data.error) {
        setCharacters([]);
        setErrorMsg("Ni zadetkov za izbrane filtre.");
        return;
      }

      setCharacters(data.results || []);
    } catch (error: any) {
      setCharacters([]);
      setErrorMsg(
        error?.message
          ? `Napaka pri nalaganju podatkov: ${error.message}`
          : "Napaka pri povezavi z API-jem. Preveri internetno povezavo."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCharacters(searchQuery, statusFilter, false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, statusFilter]);

  const handleRefresh = () => {
    fetchCharacters(searchQuery, statusFilter, true);
  };

  const openDetails = (item: Character) => {
    router.push({
      pathname: "/character/[id]",
      params: {
        id: item.id.toString(),
        characterData: JSON.stringify(item),
      },
    });
  };

  const getStatusColor = (status: string) => {
    if (status === "Alive") return "#2ecc71";
    if (status === "Dead") return "#e74c3c";
    return "#95a5a6";
  };

  const renderCharacter = ({ item }: { item: Character }) => (
    <TouchableOpacity style={styles.card} onPress={() => openDetails(item)}>
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: getStatusColor(item.status) },
            ]}
          />
          <Text style={styles.details}>
            {item.status} • {item.species}
          </Text>
        </View>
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

      <View style={styles.filterRow}>
        {STATUS_FILTERS.map((status) => {
          const active = statusFilter === status;
          return (
            <TouchableOpacity
              key={status}
              style={[styles.filterBtn, active && styles.filterBtnActive]}
              onPress={() => setStatusFilter(status)}
            >
              <Text
                style={[styles.filterText, active && styles.filterTextActive]}
              >
                {status === "All" ? "Vsi" : status}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {errorMsg !== "" && (
        <View style={styles.errorBox}>
          <Text style={styles.error}>{errorMsg}</Text>
          <TouchableOpacity
            style={styles.retryBtn}
            onPress={() => fetchCharacters(searchQuery, statusFilter, false)}
          >
            <Text style={styles.retryText}>Poskusi znova</Text>
          </TouchableOpacity>
        </View>
      )}

      {loading && !refreshing ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#222222" />
          <Text style={styles.loadingText}>Nalaganje likov...</Text>
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCharacter}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {errorMsg === "" ? "Ni likov za prikaz." : ""}
            </Text>
          }
        />
      )}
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
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dddddd",
    fontSize: 16,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 6,
    gap: 8,
  },
  filterBtn: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#dddddd",
  },
  filterBtnActive: {
    backgroundColor: "#222222",
    borderColor: "#222222",
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
  },
  filterTextActive: {
    color: "#ffffff",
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
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 6,
  },
  details: {
    fontSize: 14,
    color: "#666666",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 15,
    color: "#555555",
  },
  errorBox: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 4,
    paddingHorizontal: 16,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 8,
  },
  retryBtn: {
    backgroundColor: "#222222",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  retryText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyText: {
    textAlign: "center",
    color: "#666666",
    marginTop: 24,
  },
});