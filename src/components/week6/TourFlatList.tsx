import React, { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function TourFlatList(props: any) {
  const [onlineTours, setOnlineTours] = useState<any[]>([]);

  const loadOnlineTours = async () => {
    try {
      let promise = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/trips.json"
      );
      let data = await promise.json();
      console.log("Load Data : ", data);
      setOnlineTours(data);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };

  useEffect(() => {
    loadOnlineTours();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Tour with FlatList</Text>
      <Text style={{ color: "grey" }}>Let find out what most interesting things</Text>
      <FlatList
        horizontal={true}
        style={{ marginTop: 20 }}
        data={onlineTours}
        renderItem={({ item, index }) => {
          return (
            <View style={{ marginRight: 10 }}>
              <Image
                style={{ width: 200, height: 150, borderRadius: 10 }}
                source={{ uri: item.uri }}
              />
              <View
                style={{
                  marginTop: -30,
                  height: 30,
                  width: 200,
                  paddingHorizontal: 10,
                  backgroundColor: "black",
                  opacity: 0.5,
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  justifyContent: "center",
                }}
              >
                <Text style={{ fontSize: 16, color: "white" }} numberOfLines={1}>
                  {item.title}
                </Text>
              </View>
            </View>
          );
        }}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}