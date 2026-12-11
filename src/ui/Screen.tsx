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
import { useList } from "../infrastructure/storage";

import { Title, Card, Field, Action } from "./components";
import { completed } from "../domain/tasks";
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
        {completed(items)} de {items.length} concluídas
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
