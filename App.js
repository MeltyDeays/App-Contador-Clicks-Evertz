import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Plus, Minus, RotateCcw } from "lucide-react-native";

export default function App() {
  const [clicks, setClicks] = useState(0);

  const incrementClick = () => {
    setClicks(prev => prev + 1);
  };

  const decrementClick = () => {
    setClicks(prev => prev > 0 ? prev - 1 : 0);
  };

  const resetClicks = () => {
    setClicks(0);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Contador de Clicks</Text>
        <View style={styles.display}>
          <Text style={styles.count}>{clicks}</Text>
          <Text style={styles.label}>
            {clicks === 1 ? 'click' : 'clicks'}
          </Text>
        </View>
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.buttonGreen} onPress={incrementClick}>
            <Plus style={styles.icon} color="white" />
            <Text style={styles.buttonText}>Agregar Click</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.buttonOutline, styles.buttonRed]} 
            onPress={decrementClick}
            disabled={clicks === 0}
          >
            <Minus style={styles.icon} color="#dc2626" />
            <Text style={styles.buttonTextRed}>Restar Click</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.buttonOutline, styles.buttonOrange]} 
            onPress={resetClicks}
            disabled={clicks === 0}
          >
            <RotateCcw style={styles.icon} color="#f97316" />
            <Text style={styles.buttonTextOrange}>Reiniciar</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.info}>Los clicks no pueden ser negativos</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 300,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  display: {
    alignItems: 'center',
    marginBottom: 16,
  },
  count: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonGreen: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#16a34a',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    width: 200,
    marginBottom: 8,
  },
  buttonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    width: 200,
    marginBottom: 8,
  },
  buttonRed: {
    borderColor: '#dc2626',
  },
  buttonOrange: {
    borderColor: '#f97316',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonTextRed: {
    color: '#dc2626',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonTextOrange: {
    color: '#f97316',
    fontSize: 16,
    fontWeight: 'bold',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  info: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
});