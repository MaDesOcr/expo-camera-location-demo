import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Alert } from 'react-native';
import { Camera, CameraType } from 'expo-camera';

export default function CameraScreen() {
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [type, setType] = useState(CameraType.back);
  const [photoUri, setPhotoUri] = useState(null);
  const cameraRef = useRef(null);

  useEffect(() => {
    // Demande la permission automatiquement au montage
    if (!permission) requestPermission();
  }, [permission]);

  if (!permission) {
    return <View style={styles.center}><Text>Initialisation…</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>La permission caméra est nécessaire.</Text>
        <Pressable style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Autoriser la caméra</Text>
        </Pressable>
      </View>
    );
  }

  const takePhoto = async () => {
    try {
      if (!cameraRef.current) return;
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
      setPhotoUri(photo.uri);
      Alert.alert('Photo capturée ✅');
    } catch (e) {
      console.warn(e);
      Alert.alert('Erreur lors de la capture');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: 'black' }}>
      <Camera ref={cameraRef} style={{ flex: 1 }} type={type} />
      <View style={styles.toolbar}>
        <Pressable style={styles.smallBtn} onPress={() => setType((t) => (t === CameraType.back ? CameraType.front : CameraType.back))}>
          <Text style={styles.smallBtnText}>↺ Cam</Text>
        </Pressable>
        <Pressable style={styles.capture} onPress={takePhoto} />
      </View>
      {photoUri && (
        <View style={styles.preview}>
          <Image source={{ uri: photoUri }} style={styles.previewImg} />
          <Text style={styles.previewText}>Dernière photo</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  info: { marginBottom: 12, textAlign: 'center' },
  btn: { backgroundColor: '#1e88e5', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: '600' },
  toolbar: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16
  },
  capture: {
    width: 70, height: 70, borderRadius: 40, backgroundColor: 'white', alignSelf: 'center', borderWidth: 4, borderColor: '#ddd'
  },
  smallBtn: { position: 'absolute', left: 24, bottom: 8, backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  smallBtnText: { color: 'white', fontWeight: '600' },
  preview: { position: 'absolute', top: 24, right: 16, alignItems: 'center' },
  previewImg: { width: 80, height: 120, borderRadius: 8, borderWidth: 2, borderColor: '#fff' },
  previewText: { color: '#fff', marginTop: 6, fontSize: 12 }
});
