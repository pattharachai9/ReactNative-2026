import React from 'react';
import { Image, Text, View } from 'react-native';

export default function Section6() {
    return (
        <View style={{ 
            flexDirection: 'column', 
            paddingVertical: 15, 
            marginHorizontal: 20, 
            borderBottomWidth: 1, 
            borderColor: '#dddddd' 
        }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 5 }}>
                Location
            </Text>
            <Text style={{ color: '#444444', marginBottom: 10 }}>
                218 Austen Mountain, consectetur adipiscing, sed do eiusmod tempor incididunt ut labore et...
            </Text>
            <View style={{ flexDirection: 'row' }}>
                <Image 
                    style={{ flex: 1, resizeMode: 'cover', aspectRatio: 16 / 6 }} 
                    source={require('@/assets/week3/map.jpg')} 
                />
            </View>
        </View>
    );
}