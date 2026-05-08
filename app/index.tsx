import React, { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, Alert, Pressable, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

const KEY = "TASKS_DATA";

export default function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(KEY);
      if (stored) setList(JSON.parse(stored));
    })();
  }, []);

  const updateStorage = async (value) => {
    setList(value);
    await AsyncStorage.setItem(KEY, JSON.stringify(value));
  };

  const createTask = () => {
    if (!input.trim()) return;

    const item = {
      id: Date.now().toString(),
      title: input.trim(),
      done: false,
    };

    updateStorage([item, ...list]);
    setInput("");
  };

  const switchTask = (id) => {
    const changed = list.map((i) =>
      i.id === id ? { ...i, done: !i.done } : i
    );
    updateStorage(changed);
  };

  const removeTask = (id) => {
    if (Platform.OS === "web") {
      if (!window.confirm("Delete this task?")) return;
      const filtered = list.filter((i) => i.id !== id);
      updateStorage(filtered);
      return;
    }

    Alert.alert("Delete Task", "Confirm delete?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const filtered = list.filter((i) => i.id !== id);
          updateStorage(filtered);
        },
      },
    ]);
  };

  const completeAll = () => {
    updateStorage(list.map((i) => ({ ...i, done: true })));
  };

  const clearCompleted = () => {
    updateStorage(list.filter((i) => !i.done));
  };

  const total = list.length;
  const finished = list.filter((i) => i.done).length;
  const remaining = total - finished;

  return (
    <View className="flex-1 bg-pink-100 px-5 pt-12">

      <Text className="text-2xl font-bold text-black mb-4">
        To-Do App
      </Text>

      <View className="bg-purple-400 rounded-2xl p-4 mb-5 flex-row items-center">
        <Ionicons name="person-circle-outline" size={60} color="black" />

        <View className="ml-3 flex-1">
          <Text className="text-white font-bold text-lg">
            My Task Overview
          </Text>
        </View>

        <View>
          <Text className="bg-white px-2 py-1 rounded-full text-xs mb-1">
            Total: {total}
          </Text>
          <Text className="bg-white px-2 py-1 rounded-full text-xs mb-1">
            Left: {remaining}
          </Text>
          <Text className="bg-white px-2 py-1 rounded-full text-xs">
            Done: {finished}
          </Text>
        </View>
      </View>

      <View className="flex-row mb-4 items-center">

        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Input task"
          className="flex-1 bg-white border border-gray-300 rounded-xl px-3 py-2 mr-2"
        />

        <Pressable
          onPress={createTask}
          className="bg-purple-400 px-5 py-2 rounded-xl"
        >
          <Text className="text-white font-semibold">Add</Text>
        </Pressable>

      </View>

      <View className="flex-row mb-5">

        <Pressable
          onPress={completeAll}
          className="flex-1 bg-pink-300 py-2 rounded-xl mr-2"
        >
          <Text className="text-white text-center">Complete</Text>
        </Pressable>

        <Pressable
          onPress={clearCompleted}
          className="flex-1 bg-pink-300 py-2 rounded-xl ml-2"
        >
          <Text className="text-white text-center">Delete</Text>
        </Pressable>

      </View>

      {list.length === 0 ? (
        <Text className="text-center text-gray-400 mt-10">
          No tasks yet. Add your first task!
        </Text>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View className="flex-row items-center bg-white border rounded-xl px-3 py-2 mb-2">

              <Pressable onPress={() => switchTask(item.id)} className="mr-3">
                <Ionicons
                  name={item.done ? "checkbox" : "square-outline"}
                  size={20}
                  color="#a855f7"
                />
              </Pressable>

              <Text
                className={`flex-1 ${
                  item.done ? "line-through opacity-40" : ""
                }`}
              >
                {item.title}
              </Text>

              <Pressable
                onPress={() => removeTask(item.id)}
                className="w-10 h-10 items-center justify-center"
                hitSlop={20}
              >
                <Ionicons
                  name="trash-outline"
                  size={25}
                  color="#5c0000"
                />
              </Pressable>

            </View>
          )}
        />
      )}

    </View>
  );
}