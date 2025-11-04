import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const GridProduct = () => {
  const products = [
    {
      id: 1,
      name: 'Smartphone',
      price: 199,
      image: require('../../assets/images/IT/Smartphone.jpg'),
    },
    {
      id: 2,
      name: 'Laptop',
      price: 299,
      image: require('../../assets/images/IT/Laptop.jpg'),
    },
    {
      id: 3,
      name: 'Tablet',
      price: 399,
      image: require('../../assets/images/IT/Tablet.jpg'),
    },
    {
      id: 4,
      name: 'Smartwatch',
      price: 499,
      image: require('../../assets/images/IT/Smartwatch.jpg'),
    },
    {
      id: 5,
      name: 'Headphones',
      price: 599,
      image: require('../../assets/images/IT/Headphones.jpg'),
    },
    {
      id: 6,
      name: 'Camera',
      price: 699,
      image: require('../../assets/images/IT/Camera.jpg'),
    },
  ];

  return (
    <View>
      <Text style={styles.header}>🛍️ Header</Text>
      <View style={styles.container}>
        {products.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <Image source={item.image} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>{item.price} VNĐ</Text>
              <Text style={styles.button}>Buy Now</Text>
          </View>
        ))}
      </View>
      <Text style={styles.footer}> (❁´◡`❁) Footer (ಥ_ಥ)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    padding: 10,
    backgroundColor: '#007bff',
    alignItems: 'center',
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  productCard: {
    width: '32%', 
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
    padding: 8,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  productPrice: {
    fontSize: 13,
    color: '#777',
  },
  button : {
    marginTop: 8,
    backgroundColor: '#fd2003ff',
    color: '#fff',
    borderRadius: 5,
  },
  footer: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    padding: 10,
    backgroundColor: '#007bff',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: '66%',
  },
});

export default GridProduct;
