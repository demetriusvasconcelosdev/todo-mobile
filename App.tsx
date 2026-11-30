import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [text, write] = useState("");
  const [items, set] = useList<{ name: string; done: boolean }>();

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Todo
      </Text>
      <Title>
        {items.filter((v) => v.done).length} de {items.length} concluídas
      </Title>
      <Field value={text} onChangeText={write} placeholder="Nova tarefa" />
      <Action
        title="Adicionar"
        onPress={() => {
          if (text.trim()) {
            set([...items, { name: text.trim(), done: false }]);
            write("");
          }
        }}
      />
      {items.map((v, i) => (
        <Card key={i}>
          <Pressable
            onPress={() =>
              set(items.map((x) => (x === v ? { ...v, done: !v.done } : x)))
            }
          >
            <Title>
              {v.done ? "✓ " : "○ "}
              {v.name}
            </Title>
          </Pressable>
          <Action
            title="Excluir"
            onPress={() => set(items.filter((x) => x !== v))}
          />
        </Card>
      ))}
    </ScrollView>
  );
}
