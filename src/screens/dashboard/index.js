import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
    ScrollView,
    NativeModules, // 1. Import NativeModules
    Image,
    PermissionsAndroid,
    Platform,         // Added to show the preview
} from 'react-native';
import CustomHeader from '../../components/customHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Images from '../../asserts/images';

// 2. Destructure your CameraModule
const { CameraModule } = NativeModules;

const DashboardScreen = ({ navigation }) => {
    const [claimsData, setClaimsData] = useState(null);
    const [claiming, setClaiming] = useState(false);
    const [capturedImage, setCapturedImage] = useState(null); // To store the image URI

    const handleClaim = async () => {
        navigation.navigate('ClaimReward');
    };

    const handleHistory = () => {
        navigation.navigate('ClaimsHistoryHome');
    };

    // 3. New Function to trigger the Native Camera
    const openNativeCamera = async () => {
        try {
            if (Platform.OS === 'android') {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: "Camera Permission",
                        message: "This app needs access to your camera to take photos.",
                        buttonNeutral: "Ask Me Later",
                        buttonNegative: "Cancel",
                        buttonPositive: "OK"
                    }
                );

                if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                    Alert.alert("Permission Denied", "Camera permission is required to use this feature.");
                    return;
                }
            }

            // If permission is granted, call the native module
            const imageUri = await CameraModule.captureImage();
            setCapturedImage(imageUri);

        } catch (error) {
            console.error(error);
            Alert.alert('Camera Error', error.message);
        }
    };


    return (
        <ScrollView style={styles.container}>
            <CustomHeader
                title="Dashboard"
                leftIcon=""
                leftonPress={() => {
                    Alert.alert(
                        'Logout',
                        'Are you sure you want to logout?',
                        [
                            { text: 'Cancel', style: 'cancel' },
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
                <View style={styles.previewContainer2}>
                    <Image source={Images.user} style={{ height: 40, width: 40, resizeMode: 'contain' }} />
                    <View>
                        <Text style={{ color: 'black', fontSize: 14, fontWeight: '600' }}>Welcome back,</Text>
                        <Text style={{ color: 'black', fontSize: 18, fontWeight: 'bold' }}>Srinu S</Text>
                    </View>
                </View>
                {/* 4. Display the captured image if it exists */}
                        <Text style={{ color: 'black', fontSize: 18, fontWeight: 'bold' }}>Quick Actions</Text>
                {capturedImage && (
                    <View style={styles.previewContainer}>
                        <Text style={styles.cardTitle}>Last Capture:</Text>
                        <Image source={{ uri: capturedImage }} style={styles.previewImage} />
                    </View>
                )}

                {/* 5. Add Camera Button */}
                {/* <TouchableOpacity
                    style={[styles.button, styles.cameraButton]}
                    onPress={openNativeCamera}
                >
                    <Text style={styles.buttonText}>Open Native Camera</Text>
                </TouchableOpacity> */}

                <TouchableOpacity
                    style={[styles.button, styles.claimButton]}
                    onPress={handleClaim}
                >
                    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <Image source={Images.gift} style={{ height: 18, width: 18, resizeMode: 'contain', tintColor: '#fff' }} />
                        <Text style={styles.buttonText}>Claim Reward</Text>
                    </View>
                    <Image source={Images.backArrow} style={{ height: 18, width: 18, resizeMode: 'contain', tintColor: '#fff', alignSelf: 'flex-end', transform: [{ rotate: '180deg' }] }} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={handleHistory}>
                    <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                        <Image source={Images.history} style={{ height: 18, width: 18, resizeMode: 'contain', tintColor: '#fff' }} />
                        <Text style={styles.buttonText}>View History</Text>
                    </View>
                    <Image source={Images.backArrow} style={{ height: 18, width: 18, resizeMode: 'contain', tintColor: '#fff', alignSelf: 'flex-end', transform: [{ rotate: '180deg' }] }} />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
        color: '#007AFF',
    },
    buttonsContainer: {
        gap: 15,flex:1,
        padding: 20,
        marginTop: -30,
        backgroundColor: 'white', overflow: 'hidden',
        // borderRadius:30,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30
    },
    button: {
        padding: 12, flex: 1,
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#007AFF',
        elevation: 6,
    },
    claimButton: {
        backgroundColor: '#34C759',
    },
    cameraButton: {
        backgroundColor: '#FF9500', // Orange color for camera
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    previewContainer: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 10,
        elevation: 3,
    },
    previewContainer2: {
        backgroundColor: '#fff',
        flexDirection: 'row', gap: 12,
        padding: 15,
        borderRadius: 12,
        // alignItems: 'center',
        marginBottom: 10,
        elevation: 3,
    },
    previewImage: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        resizeMode: 'cover',
    },
});

export default DashboardScreen;