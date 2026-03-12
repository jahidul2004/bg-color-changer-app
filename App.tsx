import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { JSX, useState } from 'react';

export default function App(): JSX.Element {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');

  const generateColor = (): string => {
    const hexRange: string = '0123456789ABCDEF';
    let color: string = '#';
    for (let i = 0; i < 6; i++) {
      color += hexRange[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  return (
    <>
      <StatusBar backgroundColor={backgroundColor} />
      <View style={[styles.container, { backgroundColor: backgroundColor }]}>
        <TouchableOpacity onPress={() => setBackgroundColor(generateColor())}>
          <View style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Press Me</Text>
          </View>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
