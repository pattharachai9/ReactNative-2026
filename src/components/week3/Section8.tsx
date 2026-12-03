import React from 'react';
import { Button, Text, View } from 'react-native';

export default function Section8() {
    return (
        <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: 20, 
            borderTopWidth: 1, 
            borderColor: '#dddddd' 
        }}>
            <View style={{ flexDirection: 'column' }}>
                <Text style={{ fontSize: 12, color: 'gray' }}>Price</Text>
                <Text style={{ fontSize: 22, color: '#e55c47', fontWeight: 'bold' }}>$399.99</Text>
                <Text style={{ fontSize: 12, color: 'gray' }}>AVG/Night</Text>
            </View>
            <View>
                <Button title="Book Now" color="#e55c47" onPress={() => {}} />
            </View>
        </View>
    );
}