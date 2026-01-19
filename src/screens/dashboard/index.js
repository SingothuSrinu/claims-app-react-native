import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import CustomHeader from '../../components/customHeader'
import AsyncStorage from '@react-native-async-storage/async-storage';


const DashboardScreen = ({ navigation }) => {
    const [claimsData, setClaimsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [claiming, setClaiming] = useState(false);


    const handleClaim = async () => {
        navigation.navigate('ClaimReward')
    };

    const handleHistory = () => {

        navigation.navigate('ClaimsHistoryHome')
        // Alert.alert('History', 'Navigate to History Screen\n(Tap to implement navigation)');
        // TODO: navigation.navigate('History');
    };

    return (
        <ScrollView style={styles.container}>
            {/* <Text style={styles.title}>Dashboard</Text> */}
            <CustomHeader
                title="Dashboard"
                leftIcon=""
                leftonPress={() => {
                    Alert.alert(
                        'Logout',
                        'Are you sure you want to logout?',
                        [
                            {
                                text: 'Cancel',
                                style: 'cancel',
                            },
                            {
                                text: 'OK',
                                style: 'destructive',
                                onPress: async () => {
                                    try {
                                        await AsyncStorage.clear();
                                        navigation.reset({
                                            index: 0,
                                            routes: [{ name: 'LoginScreen' }],
                                        });
                                    } catch (error) {
                                        console.log('Logout error:', error);
                                    }
                                },
                            },
                        ],
                        { cancelable: true }
                    );
                }}
            />
            <View style={styles.buttonsContainer}>
                <TouchableOpacity
                    style={[styles.button, styles.claimButton]}
                    onPress={handleClaim}
                    disabled={claiming || claimsData?.available === 0}
                >
                    {claiming ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Claim Reward</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={handleHistory}>
                    <Text style={styles.buttonText}>View History</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        // padding: 20,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: '#333',
    },
    statsCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 15,
        color: '#007AFF',
    },
    stat: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    lastClaim: {
        fontSize: 14,
        color: '#666',
        marginTop: 10,
    },
    buttonsContainer: {
        gap: 15,
        padding: 20
    },
    button: {
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        backgroundColor: '#007AFF',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    claimButton: {
        backgroundColor: '#34C759',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
});

export default DashboardScreen;
