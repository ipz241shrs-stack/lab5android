import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { AuthContext } from '../../context/AuthContext';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const { register } = useContext(AuthContext);

    const handleRegister = () => {
        if (email && password && name) {
            register(email, password, name);
            router.replace('/');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Реєстрація</Text>
            <TextInput style={styles.input} placeholder="Ім'я" value={name} onChangeText={setName} />
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
            <TextInput style={styles.input} placeholder="Пароль" secureTextEntry value={password} onChangeText={setPassword} />
            <TextInput style={styles.input} placeholder="Підтвердження паролю" secureTextEntry value={confirm} onChangeText={setConfirm} />
            <Button title="Зареєструватися" onPress={handleRegister} />
            <Link href="/login" style={styles.link}>Вже є акаунт? Увійти</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
    link: { marginTop: 15, color: 'blue', textAlign: 'center' }
});