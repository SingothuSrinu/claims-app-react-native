import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import CustomHeader from '../../components/customHeader';

const ClaimsHistoryHome = ({ navigation }) => {
  const [selectedClaimant, setSelectedClaimant] = useState('All Claims');

  const claimants = [
    { id: 0, name: 'All Claims' },
    { id: 1, name: 'John Chan' },
    { id: 2, name: 'Emily Chan' },
    { id: 3, name: 'Nicholas Chan' },
  ];

  return (
    <View style={{ flex: 1 }}>
      <CustomHeader
        title="Claims History"
        leftonPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.container}>
        {/* INFO BOX */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Select a family member to view their claims history.
          </Text>
        </View>

        {/* DROPDOWN */}
        <Text style={styles.label}>Select Claimant</Text>
        <Dropdown
          data={claimants}
          labelField="name"
          valueField="name"
          value={selectedClaimant}
          search
          searchPlaceholder='claim'
          placeholder="All Claims"
          onChange={item => setSelectedClaimant(item.name)}
          style={styles.dropdown}
        />

        {/* VIEW BUTTON */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() =>
            navigation.navigate('ClaimsHistoryList', {
              claimant: selectedClaimant,
            })
          }
        >
          <Text style={styles.primaryText}>View Claims History</Text>
        </TouchableOpacity>

        {/* QUICK ACCESS */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Access</Text>

          {['John Chan', 'Emily Chan', 'Nicholas Chan'].map(name => (
            <TouchableOpacity
              key={name}
              style={styles.outlineBtn}
              onPress={() =>
                navigation.navigate('ClaimsHistoryList', { claimant: name })
              }
            >
              <Text style={styles.outlineText}>{name} Claims</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30
  },

  infoBox: {
    backgroundColor: '#e9f2ff',
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2b6cb0',
    marginBottom: 20,
  },
  infoText: {
    color: '#1a365d',
    fontSize: 14,
  },

  label: {
    fontSize: 16,
    color: '#000',
    marginBottom: 6,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 20,
  },

  primaryBtn: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },

  outlineBtn: {
    borderWidth: 1.5,
    borderColor: '#2b6cb0',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  outlineText: {
    color: '#2b6cb0',
    fontSize: 16,
    fontWeight: '600',
  },
});


export default ClaimsHistoryHome;
