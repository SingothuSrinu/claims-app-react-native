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
    Image,
} from 'react-native';
import Images from '../../asserts/images';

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
    const [isVisible, setIsVisible] = useState(false)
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
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.title2}>Sign in to access your claims</Text>
            <View style={{ borderRadius: 8, backgroundColor: 'white', padding: 30, elevation: 2, gap: 18, }}>
                <View>
                    <Text style={styles.title3}>Email Address</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: 1, borderColor: '#ddd', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, }}>
                        <Image source={Images.email} style={{ height: 22, width: 20, resizeMode: 'contain', tintColor: 'black' }} />
                        <TextInput
                            style={[styles.input, emailError ? styles.inputError : null]}
                            placeholder="Email"
                            placeholderTextColor={'#ddd'}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>
                    {emailError ? <Text style={styles.error}>{emailError}</Text> : null}
                </View>
                <View>
                    <Text style={styles.title3}>Password</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, borderWidth: 1, borderColor: '#ddd', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, }}>
                        <Image source={Images.lockedcomputer} style={{ height: 22, width: 22, resizeMode: 'contain', tintColor: 'black' }} />
                        <TextInput
                            style={[styles.input, passwordError ? styles.inputError : null]}
                            placeholderTextColor={'#ddd'}
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={isVisible}
                        />
                        <TouchableOpacity style={{ padding: 4, }} onPress={() => setIsVisible(!isVisible)}>
                            <Image source={!isVisible ? Images.eye : Images.hide} style={{ height: 22, width: 22, resizeMode: 'contain', tintColor: 'black' }} />
                        </TouchableOpacity>
                    </View>
                    {passwordError ? <Text style={styles.error}>{passwordError}</Text> : null}
                </View>

                <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Sign In</Text>
                    )}
                </TouchableOpacity>
                <Text style={styles.buttonText2}>Forgot your password</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: 'white',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 5,
    },
    title2: {
        fontSize: 14,
        fontWeight: '400',
        marginBottom: 24,
        textAlign: 'center',
    },
    title3: {
        fontSize: 14,
        fontWeight: '400',
        marginBottom: 5,
        color: 'black'
    },
    input: {
        flex: 1,
        backgroundColor: '#fff',
        // marginBottom: 10,
        fontSize: 16,
        color: 'black'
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
    buttonText2: {
        color: '#007AFF',
        fontSize: 16,
        // fontWeight: 'bold',
        textAlign: 'center'
    },
});

export default LoginScreen;
