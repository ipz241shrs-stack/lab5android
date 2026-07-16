import { Redirect, Stack } from 'expo-router';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

export default function AppLayout() {
    const { isAuthenticated } = useContext(AuthContext);

    if (!isAuthenticated) {
        return <Redirect href="/login" />;
    }

    return <Stack />;
}