import React from "react";
import { View, StyleSheet, Text} from "react-native";


const App = () => {
//   const colors = [
//     "red", 
//     "orange", 
//     "yellow", 
//     "green", 
//     "blue",
//     "indigo", 
//     "violet",
//     "pink",
//     "gray",
//   ];

//   return (
//     <View style={styles.container}>
//       {colors.map((color, index) => (
//         <View key={index} style={[styles.box, { backgroundColor: color }]} />
//       ))}
//     </View>
//   );

return (
    <View style={styles.container}>
        <View style={{flex: 1, flexDirection: 'row'}}>
            <View style={{backgroundColor: 'red'}}>
                <Text style={styles.text}>Box 1</Text>
            </View>
            <View style={{backgroundColor: 'blue'}}>
                <Text style={styles.text}>Box 2</Text>
            </View>
            <View style={{backgroundColor: 'green'}}>
                <Text style={styles.text}>Box 3</Text>
            </View>
        </View>
        <View style={{flex: 1, flexDirection: 'row'}}>
            <View style={{backgroundColor: 'orange'}}>
                <Text style={styles.text}>Box 1</Text>
            </View>
            <View style={{backgroundColor: 'yellow'}}>
                <Text style={styles.text}>Box 2</Text>
            </View>
            <View style={{backgroundColor: 'indigo'}}>
                <Text style={styles.text}>Box 3</Text>
            </View>
        </View>
        <View style={{flex: 1, flexDirection: 'row'}}>
            <View style={{backgroundColor: 'violet'}}>
                <Text style={styles.text}>Box 1</Text>
            </View>
            <View style={{backgroundColor: 'pink'}}>
                <Text style={styles.text}>Box 2</Text>
            </View>
            <View style={{backgroundColor: 'gray'}}>
                <Text style={styles.text}>Box 3</Text>
            </View>
        </View>
    </View>
)

};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // flexDirection: 'column',
    },
    text: {
        color: 'black',
        fontSize: 16,
    },
//   container: {
//     flex: 1,
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   box: {
//     width: 150,
//     height: 90,
//   },
//   text: {
//     color: "black",
//     fontSize: 16,
//   }
});

export default App;
