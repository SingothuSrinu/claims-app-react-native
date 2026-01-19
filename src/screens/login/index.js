import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';

// Dummy API function simulating async call
const mockLoginApi = (email, password) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'test@example.com' && password === 'password123') {
                resolve({ success: true, token: 'dummy-token', user: { name: 'Test User' } });
            } else {
                reject({ message: 'Invalid credentials' });
            }
        }, 1500);
    });
};

// Validation functions
const validateEmail = (email) => /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email);
const validatePassword = (password) => password.length >= 6;

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loading, setLoading] = useState(false);

    const validateForm = () => {
        let isValid = true;
        setEmailError('');
        setPasswordError('');

        if (!validateEmail(email)) {
            setEmailError('Enter a valid email');
            isValid = false;
        }

        if (!validatePassword(password)) {
            setPasswordError('Password must be at least 6 characters');
            isValid = false;
        }

        return isValid;
    };

    const handleLogin = async () => {
        if (!validateForm()) return;

        setLoading(true);
        try {
            const response = await mockLoginApi(email, password);
            AsyncStorage.setItem('isLogin', response.token)
            navigation.navigate('DashboardScreen')
            // Alert.alert('Success', `Welcome, ${response.user.name}! Token: ${response.token}`);
        } catch (error) {
            Alert.alert('Error', error.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login Screen</Text>

            <TextInput
                style={[styles.input, emailError ? styles.inputError : null]}
                placeholder="Email"
                placeholderTextColor={'#ddd'}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

            <TextInput
                style={[styles.input, passwordError ? styles.inputError : null]}
                placeholderTextColor={'#ddd'}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}

            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Login</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 15,
        borderRadius: 8,
        backgroundColor: '#fff',
        marginBottom: 10,
        fontSize: 16,
        color:'black'
    },
    inputError: {
        borderColor: '#ff4444',
    },
    error: {
        color: '#ff4444',
        fontSize: 12,
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default LoginScreen;
