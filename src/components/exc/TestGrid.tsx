import React from 'react'
import { View, Text, Image, StyleSheet } from 'react-native';

const TestGrid = () => {
    const products = [
        {
            id:1,
            name: 'SmartPhone',
            price: 299,
            image: require('../../assets/images/IT/Smartphone.jpg'),
        },
        {
            id: 2,
            name: 'Laptop',
            price: 399,
            image: require ('../../assets/images/IT/Laptop.jpg'),
        },
        {
            id: 3,
            name: 'Tablet',
            price: 499,
            image: require ('../../assets/images/IT/Tablet.jpg'),
        },
        {
            id: 4,
            name: 'Camera',
            price: 599,
            image: require('../../assets/images/IT/Camera.jpg'),
        },
        {
            id: 5,
            name: 'SmartWatch',
            price: 699,
            image: require('../../assets/images/IT/Smartwatch.jpg'),
        },
        {
            id: 6,
            name: 'HeadPhone',
            price: 799,
            image: require('../../assets/images/IT/Headphones.jpg'),
        },
        {
            id: 7,
            name: 'Speaker',
            price: 899,
            image: require('../../assets/images/IT/Headphones.jpg'),
        },
        {
            id: 8,
            name: 'Mouse',
            price: 999,
            image: require('../../assets/images/IT/Headphones.jpg'),
        },
        {
            id: 9,
            name: 'Keyboard',
            price: 1099,
            image: require('../../assets/images/IT/Headphones.jpg'),
        }

    ];

    return (
        <View>
            <Text style={styles.header}>Header</Text>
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
            <Text style={styles.footer}>Footer</Text>
        </View>
    );
};

    const styles = StyleSheet.create ({
        container: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            padding: 10,
        },
        header:{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#fff',
            padding: 10,
            backgroundColor: '#6200ee',
            alignItems: 'center',
            textAlign: 'center',
        },
        productCard: {
            width: '33%',
            marginBottom: 15,
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: 8,
            padding: 8,
            borderColor: '1px solid #220c0cff',
            borderWidth: 1,
        },
        productImage: {
            width: 80,
            height: 80,
            borderRadius: 5,
            marginBottom: 10,
        },
        productName: {
            fontSize: 13,
            fontWeight: 'bold',
            marginTop: 10,
            textAlign: 'center', 
        },
        productPrice: {
            fontSize: 14,
            color: 'green',
            marginTop: 5,
            textAlign: 'center',
        },
        button:{
            backgroundColor: '#ffe600ff',
            padding:8,
            borderRadius: 5,
            textAlign: 'center',
            marginTop: 10,
        },
        footer: {
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
            alignItems: 'center',
            marginTop: '50%',
            padding: 10,
            backgroundColor: '#6200ee',
        },
});


export default TestGrid;

// import { StyleSheet, Text, View, Image } from 'react-native'
// import React from 'react'
// import ProductCard from './TestGrid1'

// // const TestGrid = () => {
// //   return (
// //     <View style={styles.container}>
// //         <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 20}}>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Smartphone.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>dienthoai</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Laptop.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Laptop</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Headphones.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Headphones</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //         </View>
// //         <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 20}}>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Camera.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Camera</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Tablet.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Tablet</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Smartwatch.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Smartwatch</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //         </View>
// //         <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 20}}>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Tablet.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Tablet</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Tablet.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Tablet</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //             <View style={styles.productCard}>
// //                 <Image source={require('../../assets/images/IT/Tablet.jpg')} style={styles.productImage} />
// //                 <Text>Price</Text>
// //                 <Text>Tablet</Text>
// //                 <Text>Buy now</Text>
// //             </View>
// //         </View>
// //     </View>
// //   )
// // }

// // export default TestGrid

// // const styles = StyleSheet.create({
// //     container : {
// //         flex: 1,
// //         flexDirection: 'row',
// //         flexWrap: 'wrap',
// //     },
// //     productCard: {
// //         width: '33%',
// //         height: 150,
// //         backgroundColor: '#f8f8f8',
// //     },
// //     productImage: {
// //         width: 80,
// //         height: 80,
// //         borderRadius: 8,
// //         marginBottom: 8,
// //     }
// // })

// const CardIterm = () => {
//     const Items = [
//         {
//             image: require('../../assets/images/IT/Smartphone.jpg'),
//             title: 'Item 1',
//             price: '$10'
//         },
//         {
//             image: require('../../assets/images/IT/Laptop.jpg'),
//             title: 'Item 2',
//             price: '$20'
//         },
//         {
//             image: require('../../assets/images/IT/Smartwatch.jpg'),
//             title: 'Item 3',
//             price: '$30'
//         },
//         {
//             image: require('../../assets/images/IT/Headphones.jpg'),
//             title: 'Item 4',
//             price: '$40'
//         },
//         {
//             image: require('../../assets/images/IT/Camera.jpg'),
//             title: 'Item 5',
//             price: '$50'
//         },
//         {
//             image: require('../../assets/images/IT/Tablet.jpg'),
//             title: 'Item 6',
//             price: '$60'
//         }
//     ]
//   return (
//     <View style={styles.container}>
//         {Items.map((item, index) => (
//             <ProductCard key={index} product={item} />
//             // <ProductCard key={index} image={item.image} title={item.title} price={item.price} />
//         ))}

//     </View>
//   )
// }

// export default CardIterm

// const styles = StyleSheet.create({
//     container:{
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         padding: 10,
//     }
// })

// import React from 'react';
// import { View, Text, Image, TouchableOpacity, StyleSheet, ImageSourcePropType } from 'react-native';

// const CardItem = () => {
//   const Items = [
//     {
//       image: require('../../assets/images/IT/Smartphone.jpg'),
//       title: 'Item 1',
//       price: '$10',
//     },
//     {
//       image: require('../../assets/images/IT/Tablet.jpg'),
//       title: 'Item 2',
//       price: '$20',
//     },
//     {
//       image: require('../../assets/images/IT/Smartwatch.jpg'),
//       title: 'Item 3',
//       price: '$30',
//     },
//     {
//       image: require('../../assets/images/IT/Headphones.jpg'),
//       title: 'Item 4',
//       price: '$40',
//     },
//     {
//       image: require('../../assets/images/IT/Camera.jpg'),
//       title: 'Item 5',
//       price: '$50',
//     },
//     {
//       image: require('../../assets/images/IT/Tablet.jpg'),
//       title: 'Item 6',
//       price: '$60',
//     },
//   ];

//   return (
//     <View style={styles.container}>
//       {Items.map((item, index) => (
//         <ProductCard key={index} product={item} />
//       ))}
//     </View>
//   );
// };

// export default CardItem;

// type Product = {
//   image: ImageSourcePropType;
//   title: string;
//   price: string;
// };

// type ProductCardProps = {
//   product: Product;
// };

// const ProductCard = ({ product }: ProductCardProps) => {
//   return (
//     <View style={styles.card}>
//       <Image source={product.image} style={styles.image} />
//       <Text style={styles.title}>{product.title}</Text>
//       <Text style={styles.price}>{product.price}</Text>

//       <TouchableOpacity
//         style={styles.button}
//       >
//         <Text style={styles.buttonText}>Mua</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     padding: 10,
//     justifyContent: 'center',
//   },
//   card: {
//     margin: 6,
//     padding: 10,
//     width: 130,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     alignItems: 'center',
//   },
//   image: {
//     width: '100%',
//     height: 120,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//     textAlign: 'center',
//   },
//   price: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#e74c3c',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   button: {
//     backgroundColor: '#3498db',
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: '600',
//   },
// });

// import React from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ImageSourcePropType,
// } from 'react-native';

// type Product = {
//   image: ImageSourcePropType;
//   title: string;
//   price: string;
// };

// type ProductCardProps = {
//   product: Product;
// };

// const CardItem = () => {
//   return (
//     <View style={styles.container}>
//       <ProductCard product={{ image: require('../../assets/images/IT/Smartwatch.jpg'), title: 'Item 1', price: '$10' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Camera.jpg'), title: 'Item 2', price: '$20' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Headphones.jpg'), title: 'Item 3', price: '$30' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Smartphone.jpg'), title: 'Item 4', price: '$40' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Tablet.jpg'), title: 'Item 5', price: '$50' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Laptop.jpg'), title: 'Item 6', price: '$60' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Headphones.jpg'), title: 'Item 7', price: '$70' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Smartphone.jpg'), title: 'Item 8', price: '$80' }} />
//       <ProductCard product={{ image: require('../../assets/images/IT/Camera.jpg'), title: 'Item 9', price: '$90' }} />
//     </View>
//   );
// };

// export default CardItem;

// const ProductCard = ({ product }: ProductCardProps) => {
//   return (
//     <View style={styles.card}>
//       <Image source={product.image} style={styles.image} />
//       <Text style={styles.title}>{product.title}</Text>
//       <Text style={styles.price}>{product.price}</Text>
//       <TouchableOpacity
//         style={styles.button}
//       >
//         <Text style={styles.buttonText}>Mua</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     padding: 8,
//     justifyContent: 'center',
//   },
//   card: {
//     margin: 6,
//     padding: 10,
//     width: 130,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     alignItems: 'center',
//   },
//   image: {
//     width: '80%',
//     height: 100,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 4,
//     textAlign: 'center',
//   },
//   price: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#e74c3c',
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   button: {
//     backgroundColor: '#3498db',
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 14,
//   },
// });

