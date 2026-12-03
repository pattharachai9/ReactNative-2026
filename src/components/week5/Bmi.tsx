import React, { useState } from "react";
import { Keyboard, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("24.22");
  // Quiz 1: เพิ่ม State สำหรับเก็บข้อความผลลัพธ์และสีพื้นหลัง
  const [description, setDescription] = useState("Normal");
  const [statusColor, setStatusColor] = useState("#4CAF50"); // ค่าเริ่มต้นสีเขียวสำหรับ Normal

  const onPressButton = () => {
    Keyboard.dismiss();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    let output = w / ((h / 100) * (h / 100));
    setBmi(output.toFixed(2));

    // Quiz 1: เช็กเงื่อนไข BMI จากตัวแปร output พร้อมกำหนดสี
    if (output < 18.5) {
      setDescription("Underweight");
      setStatusColor("#2196F3"); // สีฟ้า
    } else if (output >= 18.5 && output <= 24.99) {
      setDescription("Normal");
      setStatusColor("#4CAF50"); // สีเขียว
    } else if (output >= 25 && output <= 29.99) {
      setDescription("Overweight");
      setStatusColor("#FF9800"); // สีส้ม
    } else if (output >= 30 && output <= 34.99) {
      setDescription("Obese");
      setStatusColor("#F44336"); // สีแดงส้ม
    } else {
      setDescription("Extremely Obese");
      setStatusColor("#B71C1C"); // สีแดงเข้ม
    }
  };

  return (
    <View>
      {/* แถวที่ 1 - Weight */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Weight ..."
          value={weight}
          onChangeText={(newWeight) => setWeight(newWeight)}
        />
      </View>

      {/* แถวที่ 2 - Height */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Height ..."
          value={height}
          onChangeText={(newHeight) => setHeight(newHeight)}
        />
      </View>

      {/* แถวที่ 3 - ผลลัพธ์ 2 คอลัมน์ */}
      <View style={{ flexDirection: "row", marginVertical: 20 }}>
        {/* คอลัมน์ซ้าย: ตัวเลข BMI */}
        <View
          style={{
            backgroundColor: "white",
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ fontSize: 20 }}>{bmi}</Text>
        </View>

        {/* คอลัมน์ขวา: แสดงข้อความเกณฑ์ + เปลี่ยนสีพื้นหลังตาม State */}
        <View
          style={{
            backgroundColor: statusColor,
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: 10,
            paddingHorizontal: 5,
          }}
        >
          <Text style={{ fontSize: 20, color: "white", fontWeight: "bold", textAlign: "center" }}>
            {description}
          </Text>
        </View>
      </View>

      {/* แถวที่ 4 - ปุ่ม Calculate */}
      <TouchableOpacity onPress={onPressButton}>
        <View style={{ padding: 20, backgroundColor: "blue", borderRadius: 40 }}>
          <Text style={{ fontSize: 30, textAlign: "center", color: "white" }}>
            Calculate
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}