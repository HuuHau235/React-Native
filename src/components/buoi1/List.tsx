import React, { useState, useMemo } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "An", age: 18, grade: 7.5 },
    { id: 2, name: "Bình", age: 19, grade: 8.2 },
    { id: 3, name: "Cường", age: 20, grade: 9.0 },
    { id: 4, name: "Dung", age: 17, grade: 6.5 },
    { id: 5, name: "Hà", age: 21, grade: 8.8 },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [showOnlyHighScore, setShowOnlyHighScore] = useState(false);
  const [search, setSearch] = useState("");

  const addOrUpdateStudent = () => {
    if (!name || !age || !grade) {
      Alert.alert("Thông báo", "Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (editingId !== null) {
      setStudents(prev => prev.map(s => s.id === editingId ? { ...s, name, age: parseInt(age), grade: parseFloat(grade) } : s));
      setEditingId(null);
    } else {
      const newStudent = { id: Date.now(), name, age: parseInt(age), grade: parseFloat(grade) };
      setStudents(prev => [...prev, newStudent]);
    }

    setName(""); setAge(""); setGrade("");
  };

  const deleteStudent = (id) => {
    Alert.alert("Xác nhận", "Bạn có chắc muốn xóa học sinh này?", [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", onPress: () => setStudents(prev => prev.filter(s => s.id !== id)) },
    ]);
  };

  const sortStudents = () => {
    const sorted = [...students].sort((a, b) => b.grade - a.grade);
    setStudents(sorted);
  };

  const highScoreList = useMemo(() => students.filter(s => s.grade >= 8), [students]);

  const searched = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.age.toString().includes(q) ||
      s.grade.toString().includes(q)
    );
  }, [students, search]);

  const displayList = showOnlyHighScore ? highScoreList.filter(h => searched.some(s => s.id === h.id)) : searched;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Quản lý Danh Sách Học Sinh</Text>

      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm học sinh theo tên, tuổi hoặc điểm"
        value={search}
        onChangeText={setSearch}
      />

      <TextInput style={styles.input} placeholder="Nhập tên học sinh" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Nhập tuổi" keyboardType="numeric" value={age} onChangeText={setAge} />
      <TextInput style={styles.input} placeholder="Nhập điểm" keyboardType="numeric" value={grade} onChangeText={setGrade} />

      <TouchableOpacity style={styles.button} onPress={addOrUpdateStudent}>
        <Text style={styles.buttonText}>{editingId ? "CẬP NHẬT HỌC SINH" : "THÊM HỌC SINH"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sortButton} onPress={sortStudents}>
        <Text style={styles.sortText}>Sắp xếp theo điểm (cao → thấp)</Text>
      </TouchableOpacity>

      <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
        <Text style={styles.info}>Số học sinh có điểm trên 8: {highScoreList.length}</Text>
        <TouchableOpacity onPress={() => setShowOnlyHighScore(prev => !prev)}>
          <Text style={{color: 'purple'}}>{showOnlyHighScore ? 'Hiển thị tất cả' : 'Chỉ điểm >= 8'}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={displayList}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{index + 1}. {item.name}</Text>
            <Text>Tuổi: {item.age}</Text>
            <Text>Điểm: {item.grade}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => { setEditingId(item.id); setName(item.name); setAge(item.age.toString()); setGrade(item.grade.toString()); }}>
                <Text style={styles.edit}>Sửa</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteStudent(item.id)}>
                <Text style={styles.delete}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginVertical: 5 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 6, marginVertical: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  sortButton: { marginBottom: 10 },
  sortText: { color: "blue", textAlign: "center" },
  info: { textAlign: "center", marginBottom: 10, fontWeight: "500" },
  item: { borderWidth: 1, borderColor: "#ddd", padding: 10, marginBottom: 8, borderRadius: 6 },
  name: { fontWeight: "bold", fontSize: 16 },
  actions: { flexDirection: "row", justifyContent: "flex-end", marginTop: 5 },
  edit: { color: "green", marginRight: 15 },
  delete: { color: "red" },
});
