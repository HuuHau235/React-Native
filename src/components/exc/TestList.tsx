import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

function TestList() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [grade, setGrade] = useState("");
    const [search, setSearch] = useState("");
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quản lý Danh Sách Học Sinh</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm học sinh theo tên, tuổi hoặc điểm"
        value={search}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập tên học sinh"
        value={name}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập tuổi"
        keyboardType="numeric"
        value={age}
      />
      <TextInput
        style={styles.input}
        placeholder="Nhập điểm"
        keyboardType="numeric"
        value={grade}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: 
  { fontSize: 20, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 10 
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginVertical: 5,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    marginVertical: 8,
  },
  name: { fontWeight: "bold", fontSize: 16 },
});
export default TestList