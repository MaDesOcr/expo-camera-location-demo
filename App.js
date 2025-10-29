import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Pressable, Text, StyleSheet } from 'react-native';

import CameraScreen from './screens/CameraScreen';
import LocationScreen from './screens/LocationScreen';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 Expo – Caméra & Géolocalisation</Text>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Caméra')}>
        <Text style={styles.buttonText}>Ouvrir la caméra</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Position')}>
        <Text style={styles.buttonText}>Obtenir ma position</Text>
      </Pressable>
      <Text style={styles.footer}>Testez sur un vrai téléphone avec Expo Go.</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Accueil" component={HomeScreen} />
        <Stack.Screen name="Caméra" component={CameraScreen} />
        <Stack.Screen name="Position" component={LocationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: '#1e88e5', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10, minWidth: 220, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600' },
  footer: { marginTop: 24, color: '#666', textAlign: 'center' },
});
