import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import MyButton from "./components/MyButton";

export default function ExtraScreen() {
  const [users, setUsers] = useState([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  // API
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data.slice(0, 5));
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // GPS
  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setErrorMsg("Permiso denegado");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuarios desde API</Text>

      {loading && <ActivityIndicator size="large" />}

      <FlatList
        data={users}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text>{item.email}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
      />

      <Text style={styles.title}>GPS</Text>

      <MyButton title="Obtener ubicación" onPress={getLocation} />

      {errorMsg && <Text style={styles.error}>{errorMsg}</Text>}

      {location && (
        <View style={styles.box}>
          <Text>Latitud: {location.latitude}</Text>
          <Text>Longitud: {location.longitude}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", marginVertical: 10 },
  item: { backgroundColor: "#fff", padding: 10, borderRadius: 8, marginBottom: 6 },
  box: { marginTop: 10, backgroundColor: "#fff", padding: 10, borderRadius: 8 },
  error: { color: "red", marginTop: 10 },
});
