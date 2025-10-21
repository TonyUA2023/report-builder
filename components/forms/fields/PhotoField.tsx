import PhotoCaptureModal from '@/components/ui/PhotoCaptureModal';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface BasePhotoFieldProps {
  label: string;
  value: string | null;
  onChange: (uri: string | null) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  placeholder?: string;
  photoDescription?: string;
  allowRemove?: boolean;
  aspectRatio?: number;
  maxWidth?: number;
  maxHeight?: number;
}

const BasePhotoField: React.FC<BasePhotoFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  helperText,
  placeholder = 'Tap to add photo',
  photoDescription,
  allowRemove = true,
  aspectRatio = 4/3,
  maxWidth = 200,
  maxHeight = 150,
}) => {
  const [showCaptureModal, setShowCaptureModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // 🆕 Validación de la función onChange
  const handlePhotoSelected = (uri: string) => {
    if (typeof onChange !== 'function') {
      console.error('PhotoField: onChange is not a function');
      return;
    }
    onChange(uri);
    setShowCaptureModal(false);
  };

  const handleRemovePhoto = () => {
    if (typeof onChange !== 'function') {
      console.error('PhotoField: onChange is not a function');
      return;
    }
    onChange(null);
  };

  const openCaptureModal = () => {
    if (!disabled) {
      setShowCaptureModal(true);
    }
  };

  const openPreviewModal = () => {
    if (value) {
      setShowPreviewModal(true);
    }
  };

  const renderImagePreviewModal = () => (
    <Modal
      transparent={true}
      animationType="fade"
      visible={showPreviewModal}
      onRequestClose={() => setShowPreviewModal(false)}
    >
      <TouchableOpacity 
        style={styles.previewModalOverlay}
        activeOpacity={1}
        onPress={() => setShowPreviewModal(false)}
      >
        <View style={styles.previewModalContent}>
          {value && (
            <Image 
              source={{ uri: value }} 
              style={styles.fullSizeImage}
              resizeMode="contain"
            />
          )}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowPreviewModal(false)}
          >
            <Ionicons name="close-circle" size={40} color="#FFFFFF" />
          </TouchableOpacity>
          
          {allowRemove && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => {
                handleRemovePhoto();
                setShowPreviewModal(false);
              }}
            >
              <Ionicons name="trash" size={24} color="#FFFFFF" />
              <Text style={styles.removeButtonText}>Remove Photo</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      </View>
      
      <View style={[
        styles.photoContainer,
        disabled && styles.disabled,
        error && styles.errorContainer
      ]}>
        {value ? (
          <TouchableOpacity 
            style={styles.imageContainer}
            onPress={openPreviewModal}
            onLongPress={() => {
              if (allowRemove && !disabled) {
                require('react-native').Alert.alert(
                  'Photo Options',
                  'What would you like to do?',
                  [
                    { text: 'View Full Size', onPress: openPreviewModal },
                    { text: 'Replace Photo', onPress: openCaptureModal },
                    { text: 'Remove Photo', style: 'destructive', onPress: handleRemovePhoto },
                    { text: 'Cancel', style: 'cancel' }
                  ]
                );
              }
            }}
            disabled={disabled}
          >
            <Image 
              source={{ uri: value }} 
              style={[
                styles.thumbnailImage,
                { aspectRatio, maxWidth, maxHeight }
              ]}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay}>
              <Ionicons name="eye" size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[
              styles.placeholderContainer,
              { aspectRatio, maxWidth, maxHeight }
            ]}
            onPress={openCaptureModal}
            disabled={disabled}
          >
            <View style={styles.placeholderContent}>
              <Ionicons name="camera" size={32} color="#C7C7CC" />
              <Text style={styles.placeholderText}>{placeholder}</Text>
              <View style={styles.guideBadge}>
                <Text style={styles.guideBadgeText}>GUIDE</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        
        {value && !disabled && (
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={openCaptureModal}
            >
              <Ionicons name="camera" size={16} color="#007AFF" />
              <Text style={styles.actionButtonText}>Replace</Text>
            </TouchableOpacity>
            
            {allowRemove && (
              <TouchableOpacity
                style={[styles.actionButton, styles.removeActionButton]}
                onPress={handleRemovePhoto}
              >
                <Ionicons name="trash" size={16} color="#DC3545" />
                <Text style={[styles.actionButtonText, styles.removeActionText]}>Remove</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}
      
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <PhotoCaptureModal
        visible={showCaptureModal}
        onClose={() => setShowCaptureModal(false)}
        onPhotoSelected={handlePhotoSelected}
        photoDescription={photoDescription || `Take a photo for ${label.toLowerCase()}`}
        fieldName={label}
      />

      {renderImagePreviewModal()}
    </View>
  );
};

// 🆕 Wrapper compatible con el motor dinámico
interface PhotoFieldProps extends FieldComponentProps<string | null> {}

export const PhotoField: React.FC<PhotoFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  // 🆕 Verificar que las props necesarias estén presentes
  if (!field) {
    console.error('PhotoField: field prop is required');
    return null;
  }

  if (typeof onValueChange !== 'function') {
    console.error('PhotoField: onValueChange must be a function');
    return null;
  }

  return (
    <BasePhotoField
      label={field.label}
      value={value}
      onChange={onValueChange} // 🆕 Usar onValueChange del motor dinámico
      error={error}
      required={field.required}
      helperText={field.helperText}
      placeholder={field.placeholder}
      photoDescription={field.description}
      allowRemove={true}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  required: {
    color: '#DC3545',
  },
  photoContainer: {
    alignItems: 'flex-start',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumbnailImage: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  imageOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderContainer: {
    borderWidth: 2,
    borderColor: '#E9ECEF',
    borderStyle: 'dashed',
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  placeholderContent: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: {
    fontSize: 14,
    color: '#6C757D',
    marginTop: 8,
    textAlign: 'center',
  },
  guideBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  guideBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#E8F4FD',
    borderWidth: 1,
    borderColor: '#007AFF',
    gap: 4,
  },
  removeActionButton: {
    backgroundColor: '#FDF2F2',
    borderColor: '#DC3545',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  removeActionText: {
    color: '#DC3545',
  },
  disabled: {
    opacity: 0.6,
  },
  errorContainer: {
    borderColor: '#DC3545',
  },
  helperText: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 4,
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 12,
    color: '#DC3545',
    marginTop: 4,
  },
  previewModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewModalContent: {
    width: '90%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullSizeImage: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
  },
  removeButton: {
    position: 'absolute',
    bottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(220, 53, 69, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  removeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});