import React from 'react';
import { Text, View } from 'react-native';

export default function Section3() {
    return (
        <View style={{ padding: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ 
                    height: 50, 
                    width: 50, 
                    borderRadius: 50 / 2, 
                    backgroundColor: '#e55c47', 
                    justifyContent: 'center', 
                    alignItems: 'center' 
                }}>
                    <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>9.5</Text>
                </View>
                <View style={{ paddingLeft: 12 }}>
                    <Text style={{ fontSize: 18, color: '#e55c47', fontWeight: 'bold' }}>Excellent</Text>
                    <Text style={{ color: 'gray' }}>See 801 reviews</Text>
                </View>
            </View>
        </View>
    );
}