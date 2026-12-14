import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), title: trimmed, done: false },
    ]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.task}>
      <Pressable
        style={styles.taskTextWrap}
        onPress={() => toggleTask(item.id)}
      >
        <Text style={[styles.taskText, item.done && styles.done]}>
          {item.done ? "✓ " : "○ "}
          {item.title}
        </Text>
      </Pressable>
      <Pressable onPress={() => deleteTask(item.id)}>
        <Text style={styles.delete}>✕</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Tasks</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet. Add one!</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 20,
    paddingTop: 60,
  },
  header: { fontSize: 30, fontWeight: "bold", marginBottom: 20, color: "#222" },
  inputRow: { flexDirection: "row", marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  addButton: {
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    paddingHorizontal: 18,
    justifyContent: "center",
    marginLeft: 10,
  },
  addText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  task: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  taskTextWrap: { flex: 1 },
  taskText: { fontSize: 16, color: "#222" },
  done: { textDecorationLine: "line-through", color: "#999" },
  delete: { fontSize: 18, color: "#e11d48", paddingLeft: 12 },
  empty: { textAlign: "center", color: "#888", marginTop: 40 },
});
