import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import CustomHeader from '../../components/customHeader';

const { width } = Dimensions.get('screen');

const ClaimSuccess = ({ navigation, route }) => {
    const {
        claimId,
        treatedDate,
        claimant,
        amount,
    } = route.params || {};

    return (
        <View style={{ flex: 1 }}>
            <CustomHeader
                title="Claim Created"
                leftonPress={() => navigation.reset({
                    index: 0,
                    routes: [{ name: 'DashboardScreen' }],
                })}
            />

            <ScrollView style={styles.container}>
                {/* SUCCESS CARD */}
                <View style={styles.successCard}>
                    <Text style={styles.checkIcon}>✓</Text>

                    <Text style={styles.successTitle}>
                        Claim Created Successfully!
                    </Text>

                    <Text style={styles.claimId}>{claimId}</Text>

                    <Text style={styles.subText}>
                        Please proceed to upload your receipt
                    </Text>
                </View>

                {/* SUMMARY CARD */}
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>Claim Summary</Text>

                    <View style={styles.summaryItem}>
                        <Text style={styles.label}>Date of Treatment</Text>
                        <Text style={styles.value}>{treatedDate}</Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.label}>Claimant</Text>
                        <Text style={styles.value}>{claimant}</Text>
                    </View>

                    <View style={styles.summaryItem}>
                        <Text style={styles.label}>Receipt Amount</Text>
                        <Text style={styles.value}>RM {amount}</Text>
                    </View>
                </View>

                {/* OPTIONAL CTA */}
                <TouchableOpacity
                    style={styles.uploadBtn}
                    onPress={() => {
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'DashboardScreen' }],
                        });
                    }}
                >
                    <Text style={styles.uploadText}>Dashboard</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        marginTop: -30, zIndex: 100,
        overflow: 'hidden',
        borderRadius: 20


    },

    successCard: {
        backgroundColor: '#dff3e3',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        marginBottom: 24,
    },

    checkIcon: {
        fontSize: 48,
        color: '#1e7f43',
        marginBottom: 12,
    },

    successTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#1e7f43',
        textAlign: 'center',
    },

    claimId: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1e7f43',
        marginTop: 6,
    },

    subText: {
        fontSize: 14,
        color: '#1e7f43',
        marginTop: 6,
        textAlign: 'center',
    },

    summaryCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        elevation: 3,
    },

    summaryTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
        color: '#000',
    },

    summaryItem: {
        backgroundColor: '#f2f2f2',
        borderRadius: 8,
        padding: 14,
        marginBottom: 12,
    },

    label: {
        fontSize: 14,
        color: '#777',
        marginBottom: 4,
    },

    value: {
        fontSize: 16,
        color: '#000',
        fontWeight: '500',
    },

    uploadBtn: {
        backgroundColor: '#007AFF',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 24,
        width: width - 32,
        alignSelf: 'center',
    },

    uploadText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ClaimSuccess;
