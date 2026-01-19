import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from "../screens/login";
import DashboardScreen from "../screens/dashboard";
import ClaimReward from "../screens/claimReward";
import ClaimSuccess from "../screens/claimSuccess";
import ClaimsHistoryHome from "../screens/claimHistory";
import ClaimsHistoryList from "../screens/claimHistory/list";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";


const Stack = createNativeStackNavigator();

export default function MainScreen() {
  const [initialRouteName, setInitialRouteName] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const isLogin = await AsyncStorage.getItem('isLogin');

      // Determine route based on login status
      if (isLogin) {
        setInitialRouteName('DashboardScreen'); // Logged in → Dashboard
      } else {
        setInitialRouteName('LoginScreen'); // Not logged in → Login
      }
    } catch (error) {
      console.log('Auth check error:', error);
      setInitialRouteName('LoginScreen'); // Default to Login on error
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.splashText}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer >
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={initialRouteName}
      >
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
        <Stack.Screen name="ClaimReward" component={ClaimReward} />
        <Stack.Screen name="ClaimSuccess" component={ClaimSuccess} />
        <Stack.Screen name="ClaimsHistoryHome" component={ClaimsHistoryHome} />
        <Stack.Screen name="ClaimsHistoryList" component={ClaimsHistoryList} />


      </Stack.Navigator>
    </NavigationContainer >
  )
}
const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  splashText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
});