import { CameraCapturedPicture, CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { useRef, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
   const [permission, requestPermission] = useCameraPermissions();
   const [photo, setPhoto] = useState<CameraCapturedPicture | null>(null);
   const cameraRef = useRef<CameraView>(null);

   if (!permission) return <View />;
   if (!permission.granted) {
      return (
         <View style={styles.container}>
            <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
            <TouchableOpacity onPress={requestPermission} style={styles.button}>
               <Text style={{ textAlign: 'center' }}>Grant Permission</Text>
            </TouchableOpacity>
         </View>
      )
   };

   const takePicture = async () => {
      if (cameraRef.current) {
         const options = { quality: 1, base64: true, exif: false };
         const newPhoto = await cameraRef.current.takePictureAsync(options);
         setPhoto(newPhoto);
      }
   };

   if (photo) {
      return (
         <View style={styles.container}>
            <Image source={{ uri: photo.uri }} style={styles.preview} />
            <View style={styles.buttonContainer}>
               <TouchableOpacity onPress={() => setPhoto(null)} style={styles.button}>
                  <Text>Retake</Text>
               </TouchableOpacity>
               <TouchableOpacity onPress={() => MediaLibrary.saveToLibraryAsync(photo.uri)} style={styles.button}>
                  <Text>Save</Text>
               </TouchableOpacity>
            </View>
         </View>
      );
   }

   return (
      <View style={styles.container}>
         <CameraView ref={cameraRef} style={styles.camera}>
            <View style={styles.buttonContainer}>
               <TouchableOpacity style={styles.captureButton} onPress={takePicture} />
            </View>
         </CameraView>
      </View>
   )



}


const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center' },
   camera: { flex: 1 },
   buttonContainer: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: 'transparent',
      margin: 64,
      justifyContent: 'center',
      alignItems: 'flex-end',
   },
   captureButton: {
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: 'white',
      borderWidth: 5,
      borderColor: '#ccc',
   },
   preview: { flex: 1 },
   button: { padding: 20, backgroundColor: 'white', margin: 10, borderRadius: 5 }
});