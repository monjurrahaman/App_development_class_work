import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import CustomButton from "../components/CustomButton";

export default function HomeScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#E3F2FD", "#F3E5F5", "#FFFDE7"]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#E3F2FD" />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.appTitle}>🎯 Multi-Utility App</Text>
          <Text style={styles.subtitle}>
            Smart everyday tools — simple & powerful
          </Text>

          {/* Health & Fitness */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Health & Fitness</Text>
            <CustomButton
              title="BMI Calculator"
              color="#007AFF"
              onPress={() => navigation.navigate("BMI")}
            />
            <CustomButton
              title="Temperature Converter"
              color="#34C759"
              onPress={() => navigation.navigate("Temperature")}
            />
          </View>

          {/* Personal Utilities */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Personal Utilities</Text>
            <CustomButton
              title="Name Analyzer"
              color="#FF9500"
              onPress={() => navigation.navigate("Name")}
            />
            <CustomButton
              title="Loan Calculator"
              color="#007AFF"
              onPress={() => navigation.navigate("LoanCalculator")}
            />
            <CustomButton
              title="Fara'id Calculator"
              color="#8E44AD"
              onPress={() => navigation.navigate("Faraid")}
            />
          </View>

          {/* Date & Time Tools */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Date & Time Tools</Text>
            <CustomButton
              title="Date Input & Formatter"
              color="#FFA000"
              onPress={() => navigation.navigate("DateInput")}
            />
            <CustomButton
              title="Age Calculator"
              color="#4CAF50"
              onPress={() => navigation.navigate("AgeCalculator")}
            />
            <CustomButton
              title="Hijri Age Calculator"
              color="#FF7043"
              onPress={() => navigation.navigate("HijriAge")}
            />
            <CustomButton
              title="Days Left Calculator"
              color="#42A5F5"
              onPress={() => navigation.navigate("DaysLeft")}
            />
          </View>

          <Text style={styles.footerText}>© 2025 Multi-Utility App</Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    alignItems: "center",
    paddingBottom: 50,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1A237E",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#4A148C",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#311B92",
    marginBottom: 12,
    textAlign: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#757575",
    marginTop: 20,
    textAlign: "center",
  },
});
