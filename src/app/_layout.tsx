import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Rick and Morty" }} />
      <Stack.Screen
        name="character/[id]"
        options={{ title: "Podrobnosti lika" }}
      />
    </Stack>
  );
}