import { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function Event(props: any) {
  const [onlineEvents, setOnlineEvents] = useState<any[]>([]);

  const loadOnlineEvents = async () => {
    try {
      let promise = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json",
      );
      let data = await promise.json();
      console.log("Load Events : ", data);
      setOnlineEvents(data);
    } catch (error) {
      console.log("ERROR : ", error);
    }
  };

  useEffect(() => {
    loadOnlineEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey" }}>What's the Worst That Could Happen</Text>
      <FlatList
        horizontal={true}
        style={{ marginTop: 20 }}
        data={onlineEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          return (
            <View style={{ marginRight: 10 }}>
              <Image
                style={{
                  width: 250,
                  height: 150,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
                source={{ uri: item.uri }}
              />
              <View
                style={{
                  flexDirection: "row",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderWidth: 1,
                  borderColor: "grey",
                  backgroundColor: "white",
                  width: 250,
                }}
              >
                {/* ส่วนแสดงเดือนและวันที่ */}
                <View style={{ padding: 10, alignItems: "center" }}>
                  <Text style={{ fontSize: 15, color: "red" }}>
                    {item.month}
                  </Text>
                  <Text style={{ fontSize: 15, color: "grey" }}>
                    {item.date}
                  </Text>
                </View>

                {/* ส่วนแสดงชื่อ, วันเวลา, สถานที่ */}
                <View style={{ padding: 10, flex: 1 }}>
                  <Text
                    style={{ fontSize: 15, color: "black" }}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <Text style={{ color: "grey" }}>{item.datetime}</Text>
                  <Text style={{ color: "grey" }} numberOfLines={1}>
                    {item.place}
                  </Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}