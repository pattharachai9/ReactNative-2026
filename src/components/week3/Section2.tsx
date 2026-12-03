import React from 'react';
import { Text, View } from 'react-native';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';

export default function Section2() {
    return (
        <View style={{
            flex: 1,
            marginTop: -25,
            marginHorizontal: 20,
            padding: 15,
            backgroundColor: '#f5f5f5',
            borderRadius: 15,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        }}>
            <Text style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center' }}>
                Hilton San Francisco
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 5 }}>
                <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
                <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
                <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
                <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
                <FontAwesome6 name="star-half-stroke" size={16} color="orange" iconStyle="solid" />
            </View>
            <Text style={{ textAlign: 'center', color: '#555555', fontSize: 13 }}>
                Facilities provided may range from a modest quality mattress in a small room to large suites
            </Text>
        </View>
    );
}