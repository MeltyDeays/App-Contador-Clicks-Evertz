import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Boton({ texto, onPress, tipo }) {
  return (
    <TouchableOpacity
      style={[
        styles.boton,
        tipo === "incrementar" && styles.incrementar,
        tipo === "disminuir" && styles.disminuir,
        tipo === "reiniciar" && styles.reiniciar,
      ]}
      onPress={onPress}
    >
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    margin: 5,
    alignItems: "center",
    minWidth: 150,
  },
  incrementar: {
    backgroundColor: "green",
  },
  disminuir: {
    backgroundColor: "red",
  },
  reiniciar: {
    backgroundColor: "orange",
  },
  texto: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
