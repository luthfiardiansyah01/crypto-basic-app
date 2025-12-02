import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";

interface Coin {
  id: string;
  rank: string;
  name: string;
  symbol: string;
  price_usd: string;
}

export default function Page() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCoins = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.coinlore.net/api/tickers/");
      const json = await res.json();
      setCoins(json.data);
    } catch (err) {
      console.log("Fetch Error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crypto Market</Text>

      <TouchableOpacity style={styles.refreshBtn} onPress={fetchCoins}>
        <Text style={styles.refreshText}>⟳ Refresh</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#00FFFF" style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={coins}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.rank}>#{item.rank}</Text>

              <View style={styles.left}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.symbol}>{item.symbol}</Text>
              </View>

              <Text style={styles.price}>${item.price_usd}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24",
    paddingHorizontal: 14,
    paddingTop: 40,
  },
  title: {
    color: "#00FFFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 15,
  },
  refreshBtn: {
    backgroundColor: "#113355",
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 10,
  },
  refreshText: {
    color: "#00FFFF",
    fontSize: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#11182f",
    borderRadius: 8,
    marginBottom: 10,
  },
  rank: {
    color: "#aaa",
    width: 35,
    textAlign: "center",
  },
  left: {
    flexDirection: "column",
    flex: 1,
    paddingLeft: 5,
  },
  name: {
    color: "#fff",
    fontSize: 16,
  },
  symbol: {
    color: "#7F8C8D",
    fontSize: 14,
  },
  price: {
    color: "#27FF8A",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "right",
  },
});
