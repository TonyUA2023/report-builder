// components/forms/fields/SectionToggleField.tsx

import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useState } from 'react';
import {
    Animated,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { FieldConfig } from '../../../config/inspections/types';

interface SectionToggleFieldProps {
  field: FieldConfig;
  value: boolean;
  error?: string;
  onValueChange: (value: boolean) => void;
  formData?: Record<string, any>; // Para verificar si hay datos en la sección
  targetSectionFields?: FieldConfig[]; // Campos de la sección objetivo
}

export const SectionToggleField: React.FC<SectionToggleFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
  formData = {},
  targetSectionFields = []
}) => {
  const [fadeAnim] = useState(new Animated.Value(1));
  const [scaleAnim] = useState(new Animated.Value(1));
  
  // Verificar si hay datos en los campos de la sección objetivo
  const hasDataInSection = useCallback(() => {
    if (!targetSectionFields.length) return false;
    
    return targetSectionFields.some(field => {
      const fieldValue = formData[field.id];
      if (field.type === 'checkbox') {
        return fieldValue === true;
      }
      if (field.type === 'date') {
        return false; // Ignorar fechas para la verificación
      }
      return fieldValue && fieldValue.toString().trim() !== '';
    });
  }, [formData, targetSectionFields]);

  const sectionHasData = hasDataInSection();
  const canDisable = !sectionHasData;

  // Efecto visual cuando se intenta desactivar con datos
  const triggerCannotDisableEffect = useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      })
    ]).start();

    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      })
    ]).start();
  }, [fadeAnim, scaleAnim]);

  const handleToggle = useCallback((newValue: boolean) => {
    if (!newValue && !canDisable) {
      // Si trata de desactivar pero hay datos, mostrar efecto y no permitir
      triggerCannotDisableEffect();
      return;
    }
    onValueChange(newValue);
  }, [canDisable, onValueChange, triggerCannotDisableEffect]);

  // Determinar el color del switch basado en el estado
  const switchTrackColor = value 
    ? '#4CAF50' 
    : sectionHasData 
      ? '#FFA726' // Naranja si hay datos pero está desactivado (no debería pasar)
      : '#E0E0E0';

  const switchThumbColor = value 
    ? '#FFFFFF' 
    : sectionHasData 
      ? '#FFFFFF'
      : '#F5F5F5';

  return (
    <Animated.View 
      style={[
        styles.container,
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
      ]}
    >
      <TouchableOpacity
        style={[
          styles.toggleCard,
          value && styles.toggleCardActive,
          sectionHasData && !value && styles.toggleCardWithData,
          error && styles.toggleCardError
        ]}
        onPress={() => handleToggle(!value)}
        activeOpacity={0.8}
      >
        {/* Header con título y switch */}
        <View style={styles.headerContainer}>
          <View style={styles.titleContainer}>
            <View style={styles.iconContainer}>
              <Ionicons 
                name={value ? 'checkmark-circle' : 'add-circle-outline'} 
                size={24} 
                color={value ? '#4CAF50' : '#6C757D'} 
              />
            </View>
            <Text style={[
              styles.title,
              value && styles.titleActive
            ]}>
              {field.label}
            </Text>
          </View>
          
          <View style={styles.switchContainer}>
            <Switch
              value={value}
              onValueChange={handleToggle}
              trackColor={{ 
                false: switchTrackColor, 
                true: switchTrackColor 
              }}
              thumbColor={switchThumbColor}
              ios_backgroundColor={switchTrackColor}
              disabled={!canDisable && !value} // Solo deshabilitar si hay datos y está activado
            />
          </View>
        </View>

        {/* Descripción */}
        {field.description && (
          <Text style={[
            styles.description,
            value && styles.descriptionActive
          ]}>
            {field.description}
          </Text>
        )}

        {/* Indicador de estado */}
        <View style={styles.statusContainer}>
          {value ? (
            <View style={styles.statusBadge}>
              <Ionicons name="checkmark" size={14} color="#4CAF50" />
              <Text style={styles.statusTextActive}>Section Enabled</Text>
            </View>
          ) : sectionHasData ? (
            <View style={[styles.statusBadge, styles.statusBadgeWarning]}>
              <Ionicons name="warning" size={14} color="#FF9800" />
              <Text style={styles.statusTextWarning}>Has Data - Cannot Disable</Text>
            </View>
          ) : (
            <View style={[styles.statusBadge, styles.statusBadgeInactive]}>
              <Ionicons name="ban" size={14} color="#6C757D" />
              <Text style={styles.statusTextInactive}>Section Disabled</Text>
            </View>
          )}
        </View>

        {/* Información adicional si hay datos */}
        {sectionHasData && (
          <View style={styles.dataInfoContainer}>
            <Ionicons name="information-circle" size={16} color="#2196F3" />
            <Text style={styles.dataInfoText}>
              This section contains data. Clear all fields to disable it.
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Error message */}
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  toggleCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  toggleCardActive: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4CAF50',
  },
  toggleCardWithData: {
    backgroundColor: '#FFF8E1',
    borderColor: '#FFA726',
  },
  toggleCardError: {
    borderColor: '#F44336',
    backgroundColor: '#FFEBEE',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    marginRight: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#495057',
    flex: 1,
  },
  titleActive: {
    color: '#2E7D32',
  },
  switchContainer: {
    marginLeft: 16,
  },
  description: {
    fontSize: 14,
    color: '#6C757D',
    lineHeight: 20,
    marginBottom: 16,
  },
  descriptionActive: {
    color: '#388E3C',
  },
  statusContainer: {
    marginTop: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E8',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
  },
  statusBadgeInactive: {
    backgroundColor: '#F5F5F5',
  },
  statusBadgeWarning: {
    backgroundColor: '#FFF3E0',
  },
  statusTextActive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
  },
  statusTextInactive: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6C757D',
  },
  statusTextWarning: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF9800',
  },
  dataInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  dataInfoText: {
    fontSize: 12,
    color: '#1976D2',
    flex: 1,
    lineHeight: 16,
  },
  errorText: {
    color: '#F44336',
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
  },
});