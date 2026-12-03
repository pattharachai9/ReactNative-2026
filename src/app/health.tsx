import React from "react";
import { Keyboard, Text, TouchableWithoutFeedback, View } from "react-native";
import Bmi from "../components/week5/Bmi";
import Heartbeat from "../components/week5/Heartbeat";

export default function Health() {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{ flex: 1, backgroundColor: "lightblue", justifyContent: "center", padding: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", textAlign: "center", color: "#1e3a8a" }}>
          ภัทรชัย อ่วมพันธ์ 67122420009
        </Text>
        <Bmi />
        <Heartbeat />
      </View>
    </TouchableWithoutFeedback>
  );
}