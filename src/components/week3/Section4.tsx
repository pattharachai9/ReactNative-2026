import React from 'react';
import { Text, View } from 'react-native';

export default function Section4() {
    return (
        <View style={{ 
            paddingVertical: 15, 
            marginHorizontal: 20, 
            borderTopWidth: 1, 
            borderBottomWidth: 1, 
            borderColor: '#dddddd' 
        }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>
                Hotel Description
            </Text>
            <Text style={{ color: '#444444', lineHeight: 20 }}>
                218 Austen Mountain, consectetur adipiscing, sed eiusmod tempor incididunt ut labore et dolore
            </Text>
        </View>
    );
}