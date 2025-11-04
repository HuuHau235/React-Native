import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "Linh", phone: "0901234567" },
    { id: 2, name: "Hà", phone: "0919876543" },
    { id: 3, name: "An", phone: "0987654321" },
    { id: 4, name: "Bình", phone: "0123456789" },
    { id: 5, name: "Cường", phone: "0123456789" },
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const phoneInputRef = useRef<TextInput>(null);

  const handleAddContact = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("⚠️ Lỗi", "Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (editingId !== null) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, name: name.trim(), phone: phone.trim() } : c
        )
      );
      setEditingId(null);
    } else {
      const newContact = {
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
      };
      setContacts((prev) => [...prev, newContact]);
    }

    setName("");
    setPhone("");
  };

  const handleEdit = (id: number) => {
    const contact = contacts.find((c) => c.id === id);
    if (contact) {
      setName(contact.name);
      setPhone(contact.phone);
      setEditingId(id);
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert("🗑️ Xác nhận", "Bạn có chắc muốn xóa liên hệ này không?", [
      { text: "Hủy", style: "cancel" },
      {
        text: "Xóa",
        style: "destructive",
        onPress: () => setContacts((prev) => prev.filter((c) => c.id !== id)),
      },
    ]);
  };
  
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.phone.includes(search)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📗 Danh Bạ Cute</Text>

      <TextInput
        style={styles.input}
        placeholder="📝 Nhập tên"
        value={name}
        onChangeText={setName}
        returnKeyType="next"
        onSubmitEditing={() => phoneInputRef.current?.focus()}
      />

      <TextInput
        style={styles.input}
        ref={phoneInputRef}
        placeholder="📞 Nhập số điện thoại"
        keyboardType="numeric"
        value={phone}
        onChangeText={(text) => setPhone(text.replace(/[^0-9]/g, ""))}
        returnKeyType="done"
        onSubmitEditing={handleAddContact}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAddContact}>
        <Text style={styles.addButtonText}>
          {editingId ? "💾 LƯU" : "➕ THÊM"}
        </Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="🔍 Tìm kiếm..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.contactItem}>
            <Text style={styles.icon}>👤</Text>
            <View style={styles.contactTextContainer}>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => handleEdit(item.id)}>
              <Text style={styles.editIcon}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#d6f5e3", 
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2e8b57",
    textAlign: "center",
    marginBottom: 15,
  },
  input: {
    backgroundColor: "white",
    height: 50,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#b2dfbd",
  },
  addButton: {
    backgroundColor: "#32cd99", 
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  addButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#6cf4a7ff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
  },
  contactTextContainer: {
    flex: 1,
    marginLeft: 10,
  },
  contactName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  contactPhone: {
    color: "#666",
  },
  icon: {
    fontSize: 22,
  },
  editIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  deleteIcon: {
    fontSize: 18,
  },
});
