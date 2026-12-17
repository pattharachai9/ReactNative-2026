import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";

type EventItem = {
  id: string;
  title: string;
  uri: string;
  month: string;
  date: string;
  datetime: string;
  place: string;
};

type EventProps = {
  style?: StyleProp<ViewStyle>;
};

export default function Event({ style }: EventProps) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetch(
      "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data: EventItem[]) => {
        if (isMounted) {
          setEvents(data);
        }
      })
      .catch((fetchError: unknown) => {
        if (isMounted) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : "Unable to load events."
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View style={style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey" }}>
        What&apos;s the Worst That Could Happen
      </Text>

      {error ? (
        <Text accessibilityRole="alert" style={{ color: "red", marginTop: 15 }}>
          Unable to load events: {error}
        </Text>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 15 }}
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ width: 300, marginRight: 10 }}>
              <Image
                source={{ uri: item.uri }}
                style={{
                  width: "100%",
                  height: 110,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
              />
              <View
                style={{
                  flexDirection: "row",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderWidth: 1,
                  borderColor: "#cccccc",
                  backgroundColor: "#ffffff",
                }}
              >
                <View style={{ padding: 10 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "red",
                      textAlign: "center",
                    }}
                  >
                    {item.month}
                  </Text>
                  <Text
                    style={{
                      fontSize: 20,
                      color: "black",
                      textAlign: "center",
                    }}
                  >
                    {item.date}
                  </Text>
                </View>
                <View style={{ padding: 10, flex: 1 }}>
                  <Text style={{ fontSize: 16, color: "black" }}>
                    {item.title}
                  </Text>
                  <Text style={{ color: "grey" }}>{item.datetime}</Text>
                  <Text style={{ color: "grey" }}>{item.place}</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}
