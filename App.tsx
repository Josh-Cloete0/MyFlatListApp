import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  Button,
  TouchableOpacity,
} from "react-native";

// Row component for each user
const UserItem = ({
  name,
  age,
  favouritecolour,
  onDelete,
}: {
  name: string;
  age: number;
  favouritecolour: string;
}) => (
  <View style={styles.item}>
    <Text style={styles.name}>Name: {name}</Text>
    <Text style={styles.age}>Age: {age}</Text>
    <Text style={styles.color}>Favourite Colour: {favouritecolour}</Text>

    <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
    <Text style={styles.btnText}>Delete</Text>
  </TouchableOpacity>

  </View>
);



export default function App() {
  // Array of users stored in state
  const [users, setUsers] = useState([
    { id: "1", name: "Siya", age: 25, favouritecolour: "Red" },
    { id: "2", name: "Caryn", age: 30, favouritecolour: "Blue" },
    { id: "3", name: "Jaco", age: 22, favouritecolour: "Green" },
    { id: "4", name: "Mihle", age: 28, favouritecolour: "Yellow" },
    { id: "5", name: "Koosie", age: 12, favouritecolour: "Purple" },
  ]);

  // State for input fields
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newColour, setNewColour] = useState("");

  // Function to add new user
  const addUser = () => {
    if (!newName || !newAge || !newColour) return; // Require all fields
    const newUser = {
      id: (users.length + 1).toString(),
      name: newName,
      age: parseInt(newAge),
      favouritecolour: newColour,
    };
    setUsers([...users, newUser]); // Adds a new user to array
    setNewName("");
    setNewAge("");
    setNewColour("");
  };

  // Function to delete a user by id
const deleteUser =(id) =>{
  setUsers(users.filter(user => user.id !== id));
}


  return (
    <View style={styles.container}>
      <Text style={styles.title}> The FlatList🕵️</Text>

      {/* Input fields */}
      <View style={styles.inputContainer}>
        <Text style={{ color: "#fff", marginBottom: 10 }}>What's the user Name?</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter name"
          value={newName}
          onChangeText={setNewName}
        />
        <Text style={{ color: "#fff", marginBottom: 10 }}>What's the user Age?</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter age"
          value={newAge}
          onChangeText={setNewAge}
          keyboardType="numeric"
        />
        <Text style={{ color: "#fff", marginBottom: 10 }}>What's the user Favourite Colour?</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter favourite colour"
          value={newColour}
          onChangeText={setNewColour}
        />
        <Button color={"#555"} title="Add User" onPress={addUser} />
      </View>

      {/* FlatList */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserItem
            name={item.name}
            age={item.age}
            favouritecolour={item.favouritecolour}
            onDelete={() => deleteUser(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111396ff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  item: {
    backgroundColor: "#ff9ceaff",
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: "#000000ff",
    shadowOffset: { width: 4, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  age: {
    fontSize: 14,
    color: "#555",
  },
  color: {
    fontSize: 14,
    color: "#333",
  },
  deleteButton: {
    backgroundColor: "#000000ff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },

});
