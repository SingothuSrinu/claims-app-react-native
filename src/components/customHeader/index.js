import React, { useRef, useEffect, useState } from 'react';
import { View, FlatList, ImageBackground, Text, Dimensions, Image, TouchableOpacity } from 'react-native';
import Images from '../../asserts/images';

const { width } = Dimensions.get('window');



const CustomHeader = (props) => {
    const { title, leftIcon, leftonPress, rightIcon, rightonPress, leftIconsStyles } = props
    return (
        <View style={{ width: width,paddingHorizontal:15, alignSelf: 'center', alignItems: 'center', height: 67+30, flexDirection: 'row',backgroundColor:'#007AFF',paddingBottom:30 }}>
            <TouchableOpacity onPress={() => leftonPress()} style={{ width: '15%', }}>
                <Image source={leftIcon ? leftIcon : Images.backArrow} style={{ width: 12, height: 24, resizeMode: 'contain', tintColor: 'white', ...leftIconsStyles, }} />
            </TouchableOpacity>
            <View style={{ width: '70%', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: 'white',  fontSize: 20 }}>{title}</Text>
            </View>
            <View style={{ width: '15%', }}>
                {rightIcon ? <TouchableOpacity onPress={() => rightonPress()} style={{ width: '100%', alignItems: 'center', justifyContent: 'center' }}>
                    <Image source={rightIcon} style={{ width: 24, height: 24, resizeMode: 'contain', tintColor:'white' }} />
                </TouchableOpacity> : null}
            </View>
        </View>
    );
};

export default CustomHeader;