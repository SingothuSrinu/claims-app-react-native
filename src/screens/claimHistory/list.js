import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import CustomHeader from '../../components/customHeader';

const CLAIMS_DATA = [
  {
    id: '1',
    type: 'Reimbursement',
    date: '15 November 2025',
    amount: 'RM 235.00',
  },
  {
    id: '2',
    type: 'Reimbursement',
    date: '5 March 2025',
    amount: 'RM 1200.00',
  },
  {
    id: '3',
    type: 'Clinic',
    date: '18 February 2025',
    amount: 'RM 75.00',
  },
];

const ClaimsHistoryList = ({ navigation, route }) => {
  const { claimant } = route.params || {};

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.row}>
      <Text style={styles.cell}>{item.type}</Text>
      <Text style={styles.cell}>{item.date}</Text>
      <Text style={styles.cell}>{item.amount}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1 }}>
      <CustomHeader
        title="Claims History"
        leftonPress={() => navigation.goBack()}
      />

      <View style={styles.container}>
        {/* TABLE HEADER */}
        <View style={styles.headerRow}>
          <Text style={styles.headerCell}>Type</Text>
          <Text style={styles.headerCell}>Date</Text>
          <Text style={styles.headerCell}>Receipt</Text>
        </View>

        {/* LIST */}
        <FlatList
          data={CLAIMS_DATA}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ListFooterComponent={
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Select claim row for treatment details and payment status
              </Text>
              <Text style={styles.footerNote}>
                *Amount payable subject to final approval by the insurer
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,padding:20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30
  },

  headerRow: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#f2f2f2',
  },
  headerCell: {
    flex: 1,
    fontWeight: '600',
    color: '#000',
  },

  row: {
    flexDirection: 'row',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cell: {
    flex: 1,
    color: '#000',
  },

  footer: {
    padding: 16,
  },
  footerText: {
    color: '#777',
    fontSize: 14,
    marginBottom: 6,
  },
  footerNote: {
    color: '#999',
    fontSize: 12,
    fontStyle: 'italic',
  },
});

export default ClaimsHistoryList;
