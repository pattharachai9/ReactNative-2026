import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section7() {
    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
                Room Type
            </Text>
            <View style={{ flexDirection: 'row' }}>
                <Image 
                    style={{ width: 90, height: 100, borderRadius: 10 }} 
                    source={require('@/assets/week3/room-8.jpg')} 
                />
                <View style={{ paddingLeft: 15, justifyContent: 'space-between', flex: 1 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
                        Standard Twin Room
                    </Text>
                    <View>
                        <Text style={{ fontSize: 20, color: '#e55c47', fontWeight: 'bold' }}>
                            $399.99
                        </Text>
                        <Text style={{ fontSize: 13, color: '#4a90e2' }}>
                            Hurry Up! This is your last room!
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}