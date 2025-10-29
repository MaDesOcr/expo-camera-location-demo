import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState(null);

  const askAndGetLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);
      if (status !== 'granted') {
        Alert.alert('Permission refusée', 'La géolocalisation est nécessaire pour cette fonctionnalité.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setCoords({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy
      });
    } catch (e) {
      console.warn(e);
      Alert.alert('Erreur', "Impossible de récupérer la position.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Ma position</Text>
      <Pressable style={styles.button} onPress={askAndGetLocation}>
        <Text style={styles.buttonText}>Obtenir ma position</Text>
      </Pressable>

      {permissionStatus && permissionStatus !== 'granted' && (
        <Text style={styles.note}>⚠️ Permission non accordée.</Text>
      )}

      {coords && (
        <View style={styles.card}>
          <Text>Latitude : {coords.latitude.toFixed(6)}</Text>
          <Text>Longitude : {coords.longitude.toFixed(6)}</Text>
          {coords.accuracy != null && <Text>Précision : ±{Math.round(coords.accuracy)} m</Text>}
        </View>
      )}

      <Text style={styles.helper}>Astuce : testez en extérieur pour une précision optimale.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  button: { backgroundColor: '#1e88e5', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10, minWidth: 220, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '600' },
  card: { marginTop: 16, padding: 16, borderRadius: 10, backgroundColor: '#f1f5f9', minWidth: 260, alignItems: 'center', gap: 6 },
  helper: { marginTop: 16, color: '#666', textAlign: 'center' },
  note: { marginTop: 8, color: '#d32f2f' }
});
