// 📁 CameraWithOverlay.tsx - OVERLAY ESTÁTICO CORREGIDO

import { Ionicons } from '@expo/vector-icons';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import * as MediaLibrary from 'expo-media-library';
import * as React from 'react';
import { useCallback, useRef, useState } from 'react';
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import {
  Gesture, GestureDetector,
  GestureHandlerRootView
} from 'react-native-gesture-handler';
import {
  runOnJS,
  useSharedValue
} from 'react-native-reanimated';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface CameraWithOverlayProps {
  onPhotoTaken: (uri: string) => void;
  onClose: () => void;
  photoDescription?: string;
}

const CameraWithOverlay: React.FC<CameraWithOverlayProps> = ({
  onPhotoTaken,
  onClose,
  photoDescription = "Position your photo within the guide box"
}) => {
  // ✅ REF NORMAL PARA CAPTURA DE FOTOS
  const cameraRef = useRef<CameraView>(null);
  
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState<'off' | 'on'>('off');
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);
  
  // ✅ Estado para controlar la visibilidad del overlay
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);

  // ✅ ZOOM NORMAL QUE SE SINCRONIZA CON REANIMATED
  const [zoomState, setZoomState] = useState(0);
  
  // ✅ VALORES COMPARTIDOS PARA ZOOM SUAVE (solo para la cámara)
  const zoom = useSharedValue(0);
  const zoomOffset = useSharedValue(0);
  
  const [permission, requestPermission] = useCameraPermissions();

  // 📐 CONFIGURACIÓN PDF
  const PDF_CONFIG = {
    widthPoints: 247.39,
    heightPoints: 318,
    widthPixels: Math.round(247.39 * (96 / 72)),
    heightPixels: Math.round(318 * (96 / 72)),
    aspectRatio: 247.39 / 318,
  };

  const OVERLAY_CONFIG = {
    aspectRatio: PDF_CONFIG.aspectRatio,
    widthPercent: 0.75,
    borderColor: '#00FF88',
    borderWidth: 3,
    cornerLength: 30,
  };

  const overlayWidth = screenWidth * OVERLAY_CONFIG.widthPercent;
  const overlayHeight = overlayWidth / OVERLAY_CONFIG.aspectRatio;
  const overlayLeft = (screenWidth - overlayWidth) / 2;
  const overlayTop = (screenHeight - overlayHeight) / 2;

  // ✅ FUNCIÓN PARA SINCRONIZAR ZOOM
  const updateZoomState = useCallback((newZoom: number) => {
    setZoomState(newZoom);
  }, []);

  // ✅ GESTO DE ZOOM CORREGIDO
  const pinchGesture = Gesture.Pinch()
    .onBegin(() => {
      // Guarda el nivel de zoom actual al iniciar el gesto
      zoomOffset.value = zoom.value;
    })
    .onUpdate((event) => {
      // CORRECCIÓN: Se calcula el nuevo zoom de forma aditiva y se clampea (limita) entre 0 y 1.
      const newZoom = zoomOffset.value + (event.scale - 1) * 0.4; // Sensibilidad ajustada
      const clampedZoom = Math.max(0, Math.min(1, newZoom)); // Limita el valor entre 0 y 1

      zoom.value = clampedZoom;
      runOnJS(updateZoomState)(clampedZoom);
    })
    .onEnd(() => {
      // Resetea el zoom si es muy pequeño al soltar
      if (zoom.value < 0.05) {
        zoom.value = 0;
        runOnJS(updateZoomState)(0);
      }
    });

  // 🔄 PROCESAMIENTO DE FOTO (sin cambios)
  const processPhotoForPDF = useCallback(async (uri: string): Promise<string> => {
    try {
      console.log('🔄 Processing photo with crop for taller PDF format...');
      const { width: originalWidth, height: originalHeight } = await manipulateAsync(uri, [], { 
        format: SaveFormat.JPEG 
      });
      
      const targetAspectRatio = PDF_CONFIG.aspectRatio;
      const originalAspectRatio = originalWidth / originalHeight;
      
      let cropWidth, cropHeight, cropX, cropY;
      
      if (originalAspectRatio > targetAspectRatio) {
        cropHeight = originalHeight;
        cropWidth = originalHeight * targetAspectRatio;
        cropX = (originalWidth - cropWidth) / 2;
        cropY = 0;
      } else {
        cropWidth = originalWidth;
        cropHeight = originalWidth / targetAspectRatio;
        cropX = 0;
        cropY = (originalHeight - cropHeight) / 2;
      }
      
      const manipulatedImage = await manipulateAsync(
        uri,
        [
          {
            crop: {
              originX: cropX,
              originY: cropY,
              width: cropWidth,
              height: cropHeight,
            }
          },
          { 
            resize: { 
              width: PDF_CONFIG.widthPixels,
              height: PDF_CONFIG.heightPixels,
            } 
          },
        ],
        {
          compress: 0.9,
          format: SaveFormat.JPEG,
          base64: false,
        }
      );

      console.log(`✅ Photo processed: ${manipulatedImage.width}x${manipulatedImage.height}`);
      return manipulatedImage.uri;
      
    } catch (error) {
      console.error('Error processing photo:', error);
      return uri;
    }
  }, []);

  // 🔐 PERMISOS DE CÁMARA
  const requestCameraPermission = useCallback(async (): Promise<boolean> => {
    try {
      if (!permission || !permission.granted) {
        const response = await requestPermission();
        return response.granted;
      }
      return true;
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      return false;
    }
  }, [permission, requestPermission]);

  // ✅ TOMAR FOTO CON REF NORMAL
  const takePicture = useCallback(async () => {
    if (!cameraRef.current || isTakingPhoto) return;

    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert(
        'Camera Permission Required',
        'Please allow camera access to take photos',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => requestPermission() }
        ]
      );
      return;
    }

    try {
      setIsTakingPhoto(true);
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1.0,
        base64: false,
        exif: false,
      });

      if (photo?.uri) {
        const processedPhoto = await processPhotoForPDF(photo.uri);
        try {
          const { status } = await MediaLibrary.requestPermissionsAsync();
          if (status === 'granted') {
            await MediaLibrary.saveToLibraryAsync(processedPhoto);
            console.log('📸 Photo saved to gallery');
          }
        } catch (saveError) {
          console.log('Could not save to library:', saveError);
        }
        onPhotoTaken(processedPhoto);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take picture. Please try again.');
      console.error('Camera error:', error);
    } finally {
      setIsTakingPhoto(false);
    }
  }, [isTakingPhoto, requestCameraPermission, processPhotoForPDF, onPhotoTaken, requestPermission]);

  // 🔄 CAMBIAR CÁMARA
  const toggleCameraType = useCallback(() => {
    setFacing(current => current === 'back' ? 'front' : 'back');
  }, []);

  // 💡 CAMBIAR FLASH
  const toggleFlash = useCallback(() => {
    setFlash(current => current === 'off' ? 'on' : 'off');
  }, []);

  // 🎯 RENDERIZAR OVERLAY ESTÁTICO (SIN ANIMACIÓN)
  const renderOverlay = useCallback(() => (
    <View style={[styles.overlayContainer, {
      left: overlayLeft,
      top: overlayTop,
      width: overlayWidth,
      height: overlayHeight,
    }]}>
      <View style={styles.overlay}>
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
        
        <View style={styles.gridLines}>
          <View style={[styles.gridLine, styles.verticalLine1]} />
          <View style={[styles.gridLine, styles.verticalLine2]} />
          <View style={[styles.gridLine, styles.horizontalLine1]} />
          <View style={[styles.gridLine, styles.horizontalLine2]} />
        </View>

        <View style={styles.dimensionIndicator}>
          <Text style={styles.dimensionText}>
            PDF: {PDF_CONFIG.widthPoints.toFixed(0)}×{PDF_CONFIG.heightPoints.toFixed(0)}pt
          </Text>
          <Text style={styles.dimensionSubText}>
            {PDF_CONFIG.aspectRatio.toFixed(2)}:1 (TALL)
          </Text>
        </View>

        <View style={styles.cropIndicator}>
          <Text style={styles.cropText}>AUTO-CROP TALL</Text>
        </View>
      </View>
    </View>
  ), [overlayLeft, overlayTop, overlayWidth, overlayHeight]);

  // 🎮 RENDERIZAR CONTROLES
  const renderControls = useCallback(() => (
    <View style={styles.controlsContainer}>
      <View style={styles.topControls}>
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={onClose}
        >
          <Ionicons name="close" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        
        <View style={styles.rightControls}>
          {/* ✅ Botón para mostrar/ocultar el overlay */}
          <TouchableOpacity 
            style={[styles.controlButton, isOverlayVisible && styles.activeOverlayControl]}
            onPress={() => setIsOverlayVisible(prev => !prev)}
          >
            <Ionicons 
              name={isOverlayVisible ? "grid" : "grid-outline"} 
              size={24} 
              color="#FFFFFF" 
            />
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.controlButton, flash === 'on' && styles.activeControl]}
            onPress={toggleFlash}
          >
            <Ionicons 
              name={flash === 'on' ? "flash" : "flash-off"} 
              size={24} 
              color="#FFFFFF" 
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomControls}>
        <View style={styles.controlButton} />
        
        <TouchableOpacity
          style={[styles.captureButton, isTakingPhoto && styles.capturingButton]}
          onPress={takePicture}
          disabled={isTakingPhoto}
        >
          <View style={[styles.captureButtonInner, isTakingPhoto && styles.capturingInner]}>
            {isTakingPhoto ? (
              <View style={styles.processingIndicator}>
                <Text style={styles.processingText}>📸</Text>
              </View>
            ) : (
              <View style={styles.captureIcon}>
                <Ionicons name="camera" size={24} color="#007AFF" />
              </View>
            )}
          </View>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.controlButton}
          onPress={toggleCameraType}
        >
          <Ionicons name="camera-reverse" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  ), [flash, isTakingPhoto, isOverlayVisible, onClose, toggleFlash, takePicture, toggleCameraType]);

  // 🔐 MANEJO DE PERMISOS
  if (!permission) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Requesting camera permissions...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>Camera access is required</Text>
        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={onClose}
        >
          <Text style={styles.closeButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ✅ RENDERIZADO: CÁMARA CON ZOOM + OVERLAY ESTÁTICO
  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={pinchGesture}>
        <View style={styles.cameraContainer}>
          {/* ✅ CÁMARA NORMAL PARA CAPTURA */}
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
            flash={flash}
            zoom={zoomState} // El zoom solo afecta a la cámara
          />
          
          {/* ✅ CAPA DE CONTROLES Y OVERLAY ESTÁTICO */}
          <View style={StyleSheet.absoluteFill}>
            {/* El overlay se mantiene completamente estático */}
            {isOverlayVisible && <View style={styles.backgroundOverlay} />}
            {isOverlayVisible && renderOverlay()}
            
            {renderControls()}
          </View>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

// 🎨 ESTILOS (sin cambios)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  permissionText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  closeButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  backgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  overlayContainer: {
    position: 'absolute',
  },
  overlay: {
    flex: 1,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: 'transparent',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#00FF88',
    borderWidth: 3,
  },
  topLeft: {
    top: -3,
    left: -3,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  topRight: {
    top: -3,
    right: -3,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: -3,
    left: -3,
    borderRightWidth: 0,
    borderTopWidth: 0,
  },
  bottomRight: {
    bottom: -3,
    right: -3,
    borderLeftWidth: 0,
    borderTopWidth: 0,
  },
  gridLines: {
    flex: 1,
    position: 'relative',
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 255, 136, 0.3)',
  },
  verticalLine1: {
    left: '33.33%',
    top: 0,
    bottom: 0,
    width: 1,
  },
  verticalLine2: {
    left: '66.66%',
    top: 0,
    bottom: 0,
    width: 1,
  },
  horizontalLine1: {
    top: '33.33%',
    left: 0,
    right: 0,
    height: 1,
  },
  horizontalLine2: {
    top: '66.66%',
    left: 0,
    right: 0,
    height: 1,
  },
  dimensionIndicator: {
    position: 'absolute',
    top: -35,
    left: 0,
    backgroundColor: 'rgba(0, 255, 136, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  dimensionText: {
    color: '#000000',
    fontSize: 9,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  dimensionSubText: {
    color: '#000000',
    fontSize: 8,
    fontWeight: '600',
    textAlign: 'center',
  },
  cropIndicator: {
    position: 'absolute',
    bottom: -25,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  cropText: {
    backgroundColor: 'rgba(255, 193, 7, 0.9)',
    color: '#000000',
    fontSize: 8,
    fontWeight: '700',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  controlsContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeControl: {
    backgroundColor: 'rgba(255, 255, 0, 0.3)',
  },
  activeOverlayControl: {
    backgroundColor: 'rgba(0, 255, 136, 0.3)',
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  capturingButton: {
    backgroundColor: 'rgba(0, 255, 136, 0.3)',
    borderColor: '#00FF88',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  capturingInner: {
    backgroundColor: '#00FF88',
  },
  processingIndicator: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    fontSize: 24,
  },
  captureIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  }
});

export default CameraWithOverlay;