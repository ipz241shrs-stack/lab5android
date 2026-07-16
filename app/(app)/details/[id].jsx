import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { products } from '../../../data/products';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const product = products.find(p => p.id === id);

    if (!product) {
        return <Text style={styles.error}>Товар не знайдено</Text>;
    }

    return (
        <View style={styles.container}>
            <Image source={{ uri: product.image }} style={styles.img} />
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price}</Text>
            <Text style={styles.desc}>{product.desc}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', padding: 20 },
    img: { width: 200, height: 200, marginBottom: 20 },
    name: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    price: { fontSize: 20, color: 'green', marginBottom: 10 },
    desc: { fontSize: 16, textAlign: 'center' },
    error: { fontSize: 18, color: 'red', textAlign: 'center', marginTop: 20 }
});