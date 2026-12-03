import React from 'react';
import { View } from 'react-native';
import MyIcon from '@/components/week3/MyIcon';

export default function Section5() {
    return (
        <View style={{ 
            flexDirection: 'row', 
            paddingVertical: 15, 
            marginHorizontal: 20, 
            borderBottomWidth: 1, 
            borderColor: '#dddddd' 
        }}>
            <MyIcon title="wifi" name="wifi" size={24} color="#4a90e2" />
            <MyIcon title="coffee" name="mug-saucer" size={24} color="#4a90e2" />
            <MyIcon title="bath" name="bath" size={24} color="#4a90e2" />
            <MyIcon title="car" name="car" size={24} color="#4a90e2" />
            <MyIcon title="paw" name="paw" size={24} color="#4a90e2" />
        </View>
    );
}