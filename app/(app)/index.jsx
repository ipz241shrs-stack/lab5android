import React, { useContext } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { AuthContext } from '../../context/AuthContext';
import { products } from '../../data/products';

export default function CatalogScreen() {
    const { logout } = useContext(AuthContext);

    return (
        <View style={styles.container}>
            <Button title="Вийти" onPress={logout} color="red" />
            <FlatList
                data={products}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <Link href={`/details/${item.id}`} asChild>
                        <TouchableOpacity style={styles.card}>
                            <Image source={{ uri: item.image }} style={styles.img} />
                            <View>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.price}>{item.price}</Text>
                            </View>
                        </TouchableOpacity>
                    </Link>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    card: { flexDirection: 'row', padding: 10, borderBottomWidth: 1, borderColor: '#ccc', alignItems: 'center' },
    img: { width: 50, height: 50, marginRight: 10 },
    name: { fontSize: 18, fontWeight: 'bold' },
    price: { color: 'green' }
});