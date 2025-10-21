// 📁 PhotoCaptureModal.tsx - Con recorte exacto para PDF

import { Ionicons } from '@expo/vector-icons';
import { useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useMediaLibraryPermissions } from 'expo-image-picker';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  Linking,
  Modal,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CameraWithOverlay from './CameraWithOverlay';

const { width: screenWidth } = Dimensions.get('window');

interface PhotoCaptureModalProps {
  visible: boolean;
  onClose: () => void;
  onPhotoSelected: (uri: string) => void;
  photoDescription?: string;
  fieldName?: string;
}

const PhotoCaptureModal: React.FC<PhotoCaptureModalProps> = ({
  visible,
  onClose,
  onPhotoSelected,
  photoDescription = "Take or select a photo",
  fieldName = "Photo"
}) => {
  const [showCamera, setShowCamera] = useState(false);
  
  // ✅ HOOKS para permisos
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [galleryPermission, requestGalleryPermission] = useMediaLibraryPermissions();

  // 🎯 CONFIGURACIÓN PDF PARA RECORTE CONSISTENTE
  const PDF_CONFIG = {
    aspectRatio: 247.39 / 215, // 1.15:1 - Proporción exacta del PDF
  };

  // 📸 Abrir cámara con overlay
  const openCameraWithOverlay = async () => {
    if (!cameraPermission) {
      return;
    }

    if (cameraPermission.granted) {
      setShowCamera(true);
      return;
    }

    if (cameraPermission.status === 'undetermined' || cameraPermission.canAskAgain) {
      const response = await requestCameraPermission();
      if (response.granted) {
        setShowCamera(true);
      }
    } else {
      Alert.alert(
        'Permission Required',
        'Camera permission is required to take photos. Please enable it in your device settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() }
        ]
      );
    }
  };

  // 🖼️ Abrir galería con recorte PDF
  const openGallery = async () => {
    if (!galleryPermission) {
      return;
    }

    if (!galleryPermission.granted) {
      if (galleryPermission.status === 'undetermined' || galleryPermission.canAskAgain) {
        const response = await requestGalleryPermission();
        if (!response.granted) {
          Alert.alert('Permission Denied', 'Gallery access was denied.');
          return;
        }
      } else {
        Alert.alert(
          'Permission Required',
          'Gallery access is required to select photos. Please enable it in your device settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() }
          ]
        );
        return;
      }
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        // ✅ USAR PROPORCIÓN EXACTA DEL PDF
        aspect: [247.39, 215], // Proporción exacta del recuadro PDF
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0]) {
        onPhotoSelected(result.assets[0].uri);
        onClose();
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  // 📷 Manejar foto tomada desde cámara
  const handlePhotoTaken = (uri: string) => {
    setShowCamera(false);
    onPhotoSelected(uri);
    onClose();
  };

  // 🚫 Cerrar cámara
  const handleCloseCamera = () => {
    setShowCamera(false);
  };

  // 🎨 Modal principal con opciones
  const renderMainModal = () => (
    <Modal
      transparent={true}
      animationType="slide"
      visible={visible && !showCamera}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          
          {/* 📋 Header del modal */}
          <View style={styles.modalHeader}>
            <View style={styles.headerLeft}>
              <Ionicons name="camera" size={24} color="#007AFF" />
              <View style={styles.headerTextContainer}>
                <Text style={styles.modalTitle}>Add Photo</Text>
                <Text style={styles.modalSubtitle}>{fieldName}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#8E8E93" />
            </TouchableOpacity>
          </View>

          {/* 📝 Descripción */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>{photoDescription}</Text>
            <View style={styles.tipContainer}>
              <Ionicons name="information-circle" size={16} color="#007AFF" />
              <Text style={styles.tipText}>
                All photos will be automatically cropped to the exact PDF recuadro proportions (1.15:1 ratio)
              </Text>
            </View>
          </View>

          {/* 🔘 Opciones de captura */}
          <View style={styles.optionsContainer}>
            
            {/* 📸 Opción de cámara */}
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={openCameraWithOverlay}
              activeOpacity={0.7}
            >
              <View style={styles.optionIconContainer}>
                <Ionicons name="camera" size={32} color="#007AFF" />
                <View style={styles.guideBadge}>
                  <Text style={styles.guideBadgeText}>CROP</Text>
                </View>
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Take Photo</Text>
                <Text style={styles.optionDescription}>
                  Camera with crop guide for perfect PDF framing
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
            </TouchableOpacity>

            {/* 🖼️ Opción de galería */}
            <TouchableOpacity 
              style={styles.optionButton}
              onPress={openGallery}
              activeOpacity={0.7}
            >
              <View style={styles.optionIconContainer}>
                <Ionicons name="images" size={32} color="#34C759" />
                <View style={styles.cropBadge}>
                  <Text style={styles.cropBadgeText}>AUTO</Text>
                </View>
              </View>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>Choose from Gallery</Text>
                <Text style={styles.optionDescription}>
                  Select and crop to PDF proportions (1.15:1)
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
            </TouchableOpacity>
          </View>

          {/* ⚠️ Nota importante actualizada */}
          <View style={styles.noteContainer}>
            <Ionicons name="crop" size={16} color="#FF9500" />
            <Text style={styles.noteText}>
              Smart cropping ensures all photos fit perfectly in the PDF report recuadros (247×215pt)
            </Text>
          </View>

          {/* 📐 Información técnica */}
          <View style={styles.techInfoContainer}>
            <View style={styles.techInfoRow}>
              <Text style={styles.techInfoLabel}>PDF Recuadro:</Text>
              <Text style={styles.techInfoValue}>87.3×75.9mm</Text>
            </View>
            <View style={styles.techInfoRow}>
              <Text style={styles.techInfoLabel}>Aspect Ratio:</Text>
              <Text style={styles.techInfoValue}>1.15:1</Text>
            </View>
            <View style={styles.techInfoRow}>
              <Text style={styles.techInfoLabel}>Output Size:</Text>
              <Text style={styles.techInfoValue}>330×287px</Text>
            </View>
          </View>

        </View>
      </View>
    </Modal>
  );

  // 📱 Modal de cámara en pantalla completa
  const renderCameraModal = () => (
    <Modal
      visible={showCamera}
      animationType="slide"
      presentationStyle="fullScreen"
    >
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView style={styles.cameraContainer}>
        <CameraWithOverlay
          onPhotoTaken={handlePhotoTaken}
          onClose={handleCloseCamera}
          photoDescription={photoDescription}
        />
      </SafeAreaView>
    </Modal>
  );

  return (
    <>
      {renderMainModal()}
      {renderCameraModal()}
    </>
  );
};

const styles = StyleSheet.create({
  // 🎭 Modal principal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
    paddingBottom: 34,
    maxHeight: '85%',
  },
  
  // 📋 Header
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1, // Añadido para asegurar que el contenido se ajuste si es muy largo
  },
  headerTextContainer: {
    // ✅ CORRECCIÓN: Se eliminó 'flex: 1' para evitar que el contenedor se expanda
    // y empuje el botón de cerrar fuera de la pantalla.
    flexShrink: 1, 
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
    marginLeft: 8, // Añade un pequeño margen para separar del texto
  },
  
  // 📝 Descripción
  descriptionContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  descriptionText: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 12,
    lineHeight: 22,
  },
  tipContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F0F9FF',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 12,
    color: '#0369A1',
    lineHeight: 16,
  },
  
  // 🔘 Opciones
  optionsContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    gap: 16,
  },
  optionIconContainer: {
    position: 'relative',
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
  },
  guideBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  guideBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cropBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#34C759',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 6,
  },
  cropBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 18,
  },
  
  // ⚠️ Nota
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF4E6',
    marginHorizontal: 20,
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: '#B45309',
    lineHeight: 16,
  },
  
  // 📐 Información técnica
  techInfoContainer: {
    backgroundColor: '#F8F9FA',
    marginHorizontal: 20,
    marginTop: 12,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  techInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  techInfoLabel: {
    fontSize: 12,
    color: '#6C757D',
    fontWeight: '500',
  },
  techInfoValue: {
    fontSize: 12,
    color: '#212529',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  
  // 📱 Cámara
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
export default PhotoCaptureModal;