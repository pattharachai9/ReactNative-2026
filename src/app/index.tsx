import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Event from "@/components/week6/Event";

export default function Index() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.actions}>
        <Link href="/resort" style={[styles.button, styles.resortButton]}>
          <Text style={styles.buttonText}>Resort</Text>
        </Link>
        <Link href="/health" style={[styles.button, styles.healthButton]}>
          <Text style={styles.buttonText}>Health</Text>
        </Link>

      </View>
       <View style={styles.actions}>
        <Link href="/home" style={[styles.button, styles.resortButton]}>
          <Text style={styles.buttonText}>homeee</Text>
        </Link>
        

      </View>
    
    
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  content: {
    flexGrow: 1,
    paddingTop: 0,
    paddingBottom: 24,
  },
  actions: {
    alignItems: "center",
    gap: 12,
  },
  button: {
    width: 188,
    minHeight: 58,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  resortButton: {
    backgroundColor: "#4a90e2",
  },
  healthButton: {
    backgroundColor: "#e83e8c",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  events: {
    marginTop: 40,
    marginHorizontal: 25,
  },
});
