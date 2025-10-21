// components/forms/fields/PhotoReportField.tsx

import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface PhotoInfo {
  id: string;
  label: string;
  description: string;
  uri: string | null;
  category: string;
  section: string;
}

interface PhotoReportFieldProps extends FieldComponentProps<any> {
  formData: Record<string, any>;
  config: any;
}

export const PhotoReportField: React.FC<PhotoReportFieldProps> = ({
  field,
  formData,
  config,
}) => {
  // Extraer todas las fotos del formulario
  const extractPhotos = (): PhotoInfo[] => {
    const photos: PhotoInfo[] = [];
    
    config.sections.forEach((section: any) => {
      section.fields.forEach((sectionField: any) => {
        if (sectionField.type === 'photo') {
          const uri = formData[sectionField.id];
          
          // Determinar categoría basada en el ID
          let category = 'General';
          if (sectionField.id.startsWith('pileType') || sectionField.id.includes('pile') || sectionField.id.includes('drilling') || sectionField.id.includes('grout') || sectionField.id.includes('reinforcement') || sectionField.id.includes('casing')) {
            category = 'Secant Piles';
          } else if (sectionField.id.includes('lagging') || sectionField.id.includes('waler') || sectionField.id.includes('connection') || sectionField.id.includes('drainage')) {
            category = 'Lagging';
          } else if (sectionField.id.includes('sheet') || sectionField.id.includes('driving') || sectionField.id.includes('interlock') || sectionField.id.includes('alignment') || sectionField.id.includes('backfill')) {
            category = 'Sheeting';
          }
          
          photos.push({
            id: sectionField.id,
            label: sectionField.label,
            description: sectionField.description || '',
            uri: uri,
            category: category,
            section: section.title,
          });
        }
      });
    });
    
    return photos;
  };

  const photos = extractPhotos();
  const capturedPhotos = photos.filter(photo => photo.uri);
  const missingPhotos = photos.filter(photo => !photo.uri);
  
  // Agrupar fotos por categoría
  const photosByCategory = photos.reduce((acc, photo) => {
    if (!acc[photo.category]) {
      acc[photo.category] = [];
    }
    acc[photo.category].push(photo);
    return acc;
  }, {} as Record<string, PhotoInfo[]>);

  const getStatusColor = (hasPhoto: boolean) => {
    return hasPhoto ? '#27AE60' : '#E74C3C';
  };

  const getStatusIcon = (hasPhoto: boolean) => {
    return hasPhoto ? 'checkmark-circle' : 'close-circle';
  };

  const renderPhotoGrid = (categoryPhotos: PhotoInfo[]) => (
    <View style={styles.photoGrid}>
      {categoryPhotos.map((photo, index) => (
        <View key={photo.id} style={styles.photoItem}>
          <View style={styles.photoContainer}>
            {photo.uri ? (
              <Image source={{ uri: photo.uri }} style={styles.photoThumbnail} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Ionicons name="camera-outline" size={24} color="#C7C7CC" />
              </View>
            )}
            <View style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(!!photo.uri) }
            ]}>
              <Ionicons 
                name={getStatusIcon(!!photo.uri)} 
                size={12} 
                color="#FFFFFF" 
              />
            </View>
          </View>
          <Text style={styles.photoLabel} numberOfLines={2}>
            {photo.label.replace(' Photo', '')}
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="camera" size={24} color="#007AFF" />
        <Text style={styles.title}>{field.label}</Text>
      </View>
      
      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{capturedPhotos.length}</Text>
          <Text style={styles.summaryLabel}>Captured</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryNumber, { color: '#E74C3C' }]}>
            {missingPhotos.length}
          </Text>
          <Text style={styles.summaryLabel}>Missing</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{photos.length}</Text>
          <Text style={styles.summaryLabel}>Total</Text>
        </View>
      </View>

      <ScrollView style={styles.categoriesContainer} showsVerticalScrollIndicator={false}>
        {Object.entries(photosByCategory).map(([category, categoryPhotos]) => {
          const capturedCount = categoryPhotos.filter(p => p.uri).length;
          const totalCount = categoryPhotos.length;
          const completionPercentage = Math.round((capturedCount / totalCount) * 100);
          
          return (
            <View key={category} style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryTitle}>{category}</Text>
                <View style={styles.categoryStats}>
                  <Text style={styles.categoryCount}>
                    {capturedCount}/{totalCount}
                  </Text>
                  <Text style={[
                    styles.categoryPercentage,
                    { color: completionPercentage === 100 ? '#27AE60' : '#E74C3C' }
                  ]}>
                    {completionPercentage}%
                  </Text>
                </View>
              </View>
              
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { 
                      width: `${completionPercentage}%`,
                      backgroundColor: completionPercentage === 100 ? '#27AE60' : '#007AFF'
                    }
                  ]}
                />
              </View>
              
              {renderPhotoGrid(categoryPhotos)}
            </View>
          );
        })}
      </ScrollView>

      {missingPhotos.length > 0 && (
        <View style={styles.missingPhotosAlert}>
          <View style={styles.alertHeader}>
            <Ionicons name="warning" size={20} color="#FF8C00" />
            <Text style={styles.alertTitle}>Missing Photos</Text>
          </View>
          <Text style={styles.alertText}>
            {missingPhotos.length} photo{missingPhotos.length !== 1 ? 's' : ''} still need{missingPhotos.length === 1 ? 's' : ''} to be captured. 
            Go back to previous sections to complete photo documentation.
          </Text>
        </View>
      )}

      <View style={styles.completionStatus}>
        <Ionicons 
          name={capturedPhotos.length === photos.length ? "checkmark-circle" : "time"} 
          size={20} 
          color={capturedPhotos.length === photos.length ? "#27AE60" : "#FF8C00"} 
        />
        <Text style={[
          styles.completionText,
          { color: capturedPhotos.length === photos.length ? "#27AE60" : "#FF8C00" }
        ]}>
          {capturedPhotos.length === photos.length 
            ? "Photo documentation complete" 
            : "Photo documentation in progress"
          }
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
  },
  summary: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#27AE60',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6C757D',
    fontWeight: '500',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#DEE2E6',
    marginHorizontal: 8,
  },
  categoriesContainer: {
    maxHeight: 400,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#495057',
  },
  categoryStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryCount: {
    fontSize: 14,
    color: '#6C757D',
    fontWeight: '500',
  },
  categoryPercentage: {
    fontSize: 14,
    fontWeight: '600',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E9ECEF',
    borderRadius: 2,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  photoItem: {
    width: 80,
    alignItems: 'center',
  },
  photoContainer: {
    position: 'relative',
    marginBottom: 6,
  },
  photoThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
  },
  photoPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: '#E9ECEF',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  photoLabel: {
    fontSize: 10,
    color: '#6C757D',
    textAlign: 'center',
    lineHeight: 12,
  },
  missingPhotosAlert: {
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FF8C00',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF8C00',
  },
  alertText: {
    fontSize: 12,
    color: '#E65100',
    lineHeight: 16,
  },
  completionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    padding: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  completionText: {
    fontSize: 14,
    fontWeight: '500',
  },
});