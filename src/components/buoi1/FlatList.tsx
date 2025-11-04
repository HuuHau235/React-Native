import React from 'react'
import {View, Text, Image, StyleSheet, FlatList as RNFlatList, TouchableOpacity} from 'react-native'

const products = [
  { id: 1, name: 'SmartPhone', price: 299, image: require('../../assets/images/IT/Smartphone.jpg') },
  { id: 2, name: 'Laptop', price: 399, image: require('../../assets/images/IT/Laptop.jpg') },
  { id: 3, name: 'Tablet', price: 499, image: require('../../assets/images/IT/Tablet.jpg') },
  { id: 4, name: 'Camera', price: 599, image: require('../../assets/images/IT/Camera.jpg') },
  { id: 5, name: 'SmartWatch', price: 699, image: require('../../assets/images/IT/Smartwatch.jpg') },
  { id: 6, name: 'HeadPhone', price: 799, image: require('../../assets/images/IT/Headphones.jpg') },
  { id: 6, name: 'HeadPhone', price: 799, image: require('../../assets/images/IT/Headphones.jpg') },
  { id: 6, name: 'HeadPhone', price: 799, image: require('../../assets/images/IT/Headphones.jpg') },
  { id: 6, name: 'HeadPhone', price: 799, image: require('../../assets/images/IT/Headphones.jpg') },
  
];

const FlatList = () => {
    const renderItem = ({item}) => (
        <TouchableOpacity style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price} VND</Text>
            <Text style={styles.button}>Buy now</Text>
        </TouchableOpacity>
    );
    return (
        <RNFlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.container }
        />
    );
};

const styles = StyleSheet.create({
    container : {
        padding : 10,
        backgroundColor : '#f0f0f0',
        flexDirection : 'row',
        flexWrap : 'wrap',
        justifyContent : 'space-between',
    },

    card : {
        // flex : 1,
        alignItems : 'center',
        backgroundColor : '#f6d2d2ff',
        margin : 10,
        padding : 10,
        borderRadius : 8,
        shadowColor : '#000',
        shadowOffset : { width : 0, height : 2 },
        shadowOpacity : 0.3,
    },
    image : {
        width : 100,
        height : 100,
        borderRadius : 8,
    },
    name : {
        fontSize : 18,
        fontWeight : 'bold',
        marginTop : 10,
    },
    price : {
        fontSize : 16,
        color : 'green',
        marginTop : 5,
    },
    button: {
        marginTop : 10,
        backgroundColor : '#007bff',
        color : '#fff',
        borderRadius: 5,
    }

})



export default FlatList