import { useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MyButton from "./components/MyButton";

const products = [
  { id: "1", name: "Manzanas", price: 25, description: "Bolsa de manzanas 1kg" },
  { id: "2", name: "Leche", price: 30, description: "Leche entera 1L" },
  { id: "3", name: "Cereal", price: 45, description: "Caja de cereal 500g" },
];

export default function HomeScreen() {
  const router = useRouter(); // Navegación

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Productos</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              router.push({
                pathname: "/detail",
                params: item, // Enviamos el producto completo
              })
            }
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text>$ {item.price}</Text>
          </TouchableOpacity>
        )}
      />

      <MyButton
        title="Ir a API y GPS"
        onPress={() => router.push("/extraScreen")} // Ruta adaptada
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F1F2F6" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
  item: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: "bold" },
});
