import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    TextInput,
    Dimensions,
    Image,
    Keyboard,
} from 'react-native';
import CustomHeader from '../../components/customHeader';
import moment from 'moment';
import { Dropdown } from 'react-native-element-dropdown';
import DateRangePicker from 'react-native-daterange-picker';
import Images from '../../asserts/images';

const { height } = Dimensions.get('screen');

const ClaimReward = ({ navigation }) => {
    const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
    const [treatedDate, setTreatedDate] = useState('');
    const [amount, setAmount] = useState('');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedClaimant, setSelectedClaimant] = useState('');

    const dropDownData = [
        { id: 1, name: 'John Chan (Employee)' },
        { id: 2, name: 'Emily Chan' },
        { id: 3, name: 'Nicholas Chan' },
    ];

    const isFormValid = treatedDate && selectedClaimant && amount;

    return (
        <View style={{ flex: 1 }}>
            <CustomHeader
                title="Submit Claim"
                leftonPress={() => navigation.goBack()}
            />

            <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
                {/* INFO BANNER */}
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>
                        Please fill in the details below to submit your claim.
                    </Text>
                </View>

                {/* DATE */}
                <View style={styles.field}>
                    <Text style={styles.label}>Date of Treatment *</Text>
                    <TouchableOpacity
                        style={styles.row}
                        onPress={() => setIsDatePickerVisible(true)}
                    >
                        <TextInput
                            placeholder="Select date"
                            value={treatedDate}
                            editable={false}
                            placeholderTextColor={'#aaa'}
                            style={styles.input}
                        />
                        <View style={styles.iconBox}>
                            <Image source={Images.calendar} style={styles.icon} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* CLAIMANT */}
                <View style={styles.field}>
                    <Text style={styles.label}>Claimant *</Text>
                    <Dropdown
                        data={dropDownData}
                        value={selectedClaimant}
                        labelField="name"
                        valueField="name"
                        placeholder="Select Claimant"
                        onChange={item => setSelectedClaimant(item.name)}
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholder}
                        selectedTextStyle={styles.selectedText}
                        containerStyle={styles.dropdownContainer}
                        renderRightIcon={() => (
                            <Image
                                source={Images.backArrow}
                                style={styles.dropdownIcon}
                            />
                        )}
                    />
                </View>

                {/* AMOUNT */}
                <View style={styles.field}>
                    <Text style={styles.label}>Receipt Amount (RM) *</Text>
                    <TextInput
                        placeholder="Enter amount"
                        value={amount}
                        placeholderTextColor={'#aaa'}
                        onChangeText={setAmount}
                        keyboardType="decimal-pad"
                        style={styles.input}
                    />
                </View>

                {/* WARNING */}
                <View style={styles.warningBox}>
                    <Text style={styles.warningText}>
                        Please check details above are correct
                    </Text>
                </View>

                {/* SUBMIT BUTTON */}
                <TouchableOpacity
                    style={[
                        styles.submitButton,
                        !isFormValid && { opacity: 0.5 },
                    ]}
                    disabled={!isFormValid}
                    onPress={() => {
                        navigation.navigate('ClaimSuccess', {
                            claimId: 'RC5678',
                            treatedDate: treatedDate,
                            claimant: selectedClaimant,
                            amount: amount,
                        });
                        Keyboard.dismiss();
                        // API CALL HERE
                    }}
                >
                    <Text style={styles.submitText}>
                        Confirm Details & Submit Claim
                    </Text>
                </TouchableOpacity>
            </ScrollView>

            {/* DATE PICKER */}
            {isDatePickerVisible && (
                <DateRangePicker
                    open={isDatePickerVisible}
                    range={false}
                    maxDate={new Date()}
                    onChange={({ date }) => {
                        if (date) {
                            const d = new Date(date);
                            setSelectedDate(d);
                            setTreatedDate(moment(d).format('DD MMMM YYYY'));
                            setIsDatePickerVisible(false);
                        }
                    }}
                    displayedDate={selectedDate || moment()}
                />
            )}
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 20,
         marginTop: -30,
        backgroundColor: 'white', overflow: 'hidden',
        // borderRadius:30,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30
    },

    infoBox: {
        backgroundColor: '#e9f2ff',
        borderLeftWidth: 4,
        borderLeftColor: '#2b6cb0',
        padding: 12,
        marginBottom: 20,
    },
    infoText: {
        color: '#1a365d',
        fontSize: 14,
    },

    field: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        color: '#000',
        marginBottom: 6,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
        padding: 14,
        // height:'100%',
        borderRadius: 8,
        fontSize: 16,
        color: '#000',
    },

    iconBox: {
        marginLeft: 6,
        height: 50,
        width: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    icon: {
        width: 20,
        height: 20,
        tintColor: '#000',
    },

    dropdown: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        backgroundColor: '#fff',
        paddingHorizontal: 12,
        height: 50,
    },
    dropdownContainer: {
        borderRadius: 8,
    },
    placeholder: {
        fontSize: 16,
        color: '#aaa',
    },
    selectedText: {
        fontSize: 16,
        color: '#000',
    },
    dropdownIcon: {
        width: 12,
        height: 12,
        tintColor: '#000',
        transform: [{ rotate: '-90deg' }],
    },

    warningBox: {
        backgroundColor: '#fff3cd',
        padding: 12,
        borderRadius: 6,
        marginBottom: 20,
    },
    warningText: {
        color: '#856404',
        fontSize: 14,
    },

    submitButton: {
        backgroundColor: '#2b6cb0',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    submitText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});


export default ClaimReward;
