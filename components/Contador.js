import React from "react";
import { Text, StyleSheet } from "react-native";

export default function Contador({ valor }) {
  return <Text style={styles.texto}>Clics: {valor}</Text>;
}

const styles = StyleSheet.create({
  texto: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
