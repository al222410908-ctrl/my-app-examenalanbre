import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Lista de Productos" }} />
      <Stack.Screen name="detail" options={{ title: "Detalle del Producto" }} />
      <Stack.Screen name="extraScreen" options={{ title: "API + GPS" }} />
    </Stack>
  );
}
