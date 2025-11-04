import { Image, StyleSheet, Text, TouchableOpacity, View, ImageSourcePropType } from 'react-native'
import React from 'react'

type Product = {
  image: ImageSourcePropType;
  title: string;
  price: string;
}

type ProductCardProps = {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <View  style={styles.card}>
        <Image
            source={product.image}
            style={styles.image}
        />
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{product.price}</Text>
        <TouchableOpacity style={styles.button} onPress={() => {}}>
            <Text style={styles.buttonText}>Mua</Text>
        </TouchableOpacity>
    </View>
  )
}

export default ProductCard

const styles = StyleSheet.create({
     card:{
        margin: 5,
        padding: 10,
        width: 130,
        backgroundColor: '#fff',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        alignItems: 'center',

    },
    image:{
        width: '100%',
        height: 120,
        borderRadius: 8,
        marginBottom: 8,
    },
    title:{
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
        textAlign: 'center',
    },
    price:{
        fontSize: 18,
        fontWeight: 'bold',
        color: '#e74c3c',
        marginBottom: 8,
        textAlign: 'center',
    },
    button:{
        backgroundColor: '#3498db',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
        alignItems: 'center',
    },
    buttonText:{
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    }
})