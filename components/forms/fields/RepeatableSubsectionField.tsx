// components/forms/fields/RepeatableSubsectionField.tsx

import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useMemo, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    FieldConfig,
    RepeatableGroupData,
    RepeatableSubsectionConfig,
    RepeatableSubsectionData
} from '../../../config/inspections/types';
import { CheckboxField } from './CheckboxField';
import { RepeatableField } from './RepeatableField';

interface RepeatableSubsectionFieldProps {
  field: FieldConfig;
  value: RepeatableSubsectionData;
  error?: string;
  onValueChange: (value: RepeatableSubsectionData) => void;
  formData: Record<string, any>;
}

export const RepeatableSubsectionField: React.FC<RepeatableSubsectionFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
  formData
}) => {
  const [expandedSubsections, setExpandedSubsections] = useState<Set<string>>(new Set());

  // 🔥 INICIALIZAR DATOS SI NO EXISTEN
  const subsectionData = useMemo(() => {
    if (!value || !value.enabledSubsections) {
      const initialData: RepeatableSubsectionData = {
        subsectionId: field.id,
        enabledSubsections: {},
        subsectionData: {},
        metadata: {
          totalSubsections: field.subsections?.length || 0,
          activeSubsections: 0,
          lastModified: new Date()
        }
      };
      
      // Inicializar estados basado en configuración
      field.subsections?.forEach(subsection => {
        initialData.enabledSubsections[subsection.id] = subsection.initiallyEnabled || false;
        if (subsection.initiallyEnabled) {
          initialData.metadata!.activeSubsections++;
        }
      });
      
      return initialData;
    }
    return value;
  }, [value, field.id, field.subsections]);

  // 🔥 TOGGLE SUBSECCIÓN
  const handleToggleSubsection = useCallback((subsectionId: string, enabled: boolean) => {
    const subsection = field.subsections?.find(s => s.id === subsectionId);
    if (!subsection) return;

    const warningMessage = enabled ? subsection.enableWarning : subsection.disableWarning;

    const executeToggle = () => {
      const updatedData: RepeatableSubsectionData = {
        ...subsectionData,
        enabledSubsections: {
          ...subsectionData.enabledSubsections,
          [subsectionId]: enabled
        },
        metadata: {
          ...subsectionData.metadata!,
          activeSubsections: Object.values({
            ...subsectionData.enabledSubsections,
            [subsectionId]: enabled
          }).filter(Boolean).length,
          lastModified: new Date()
        }
      };

      // Auto-expandir si se habilita
      if (enabled) {
        setExpandedSubsections(prev => new Set([...prev, subsectionId]));
      } else {
        setExpandedSubsections(prev => {
          const newSet = new Set(prev);
          newSet.delete(subsectionId);
          return newSet;
        });
      }

      onValueChange(updatedData);
    };

    if (warningMessage) {
      Alert.alert(
        'Confirmación',
        warningMessage,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Confirmar', onPress: executeToggle }
        ]
      );
    } else {
      executeToggle();
    }
  }, [field.subsections, subsectionData, onValueChange]);

  // 🔥 TOGGLE EXPANSIÓN
  const handleToggleExpansion = useCallback((subsectionId: string) => {
    setExpandedSubsections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(subsectionId)) {
        newSet.delete(subsectionId);
      } else {
        newSet.add(subsectionId);
      }
      return newSet;
    });
  }, []);

  // 🔥 ACTUALIZAR DATOS DE SUBSECCIÓN
  const handleSubsectionDataChange = useCallback((subsectionId: string, fieldId: string, fieldValue: any) => {
    const updatedData: RepeatableSubsectionData = {
      ...subsectionData,
      subsectionData: {
        ...subsectionData.subsectionData,
        [subsectionId]: {
          ...subsectionData.subsectionData[subsectionId],
          [fieldId]: fieldValue
        }
      },
      metadata: {
        ...subsectionData.metadata!,
        lastModified: new Date()
      }
    };

    onValueChange(updatedData);
  }, [subsectionData, onValueChange]);

  // 🔥 RENDERIZAR SUBSECCIÓN INDIVIDUAL
  const renderSubsection = useCallback((subsectionConfig: RepeatableSubsectionConfig) => {
    const isEnabled = subsectionData.enabledSubsections[subsectionConfig.id] || false;
    const isExpanded = expandedSubsections.has(subsectionConfig.id);
    const subsectionFormData = subsectionData.subsectionData[subsectionConfig.id] || {};

    // Calcular estadísticas de completitud
    const totalFields = subsectionConfig.fields.reduce((total, field) => {
      if (field.type === 'repeatableGroup') {
        const groupData = subsectionFormData[field.id] as RepeatableGroupData;
        return total + (groupData?.items?.length || 0);
      }
      return total + 1;
    }, 0);

    const filledFields = subsectionConfig.fields.reduce((filled, field) => {
      if (field.type === 'repeatableGroup') {
        const groupData = subsectionFormData[field.id] as RepeatableGroupData;
        return filled + (groupData?.items?.filter(item => 
          Object.values(item.data).some(value => value && value !== '')
        ).length || 0);
      }
      const fieldValue = subsectionFormData[field.id];
      return filled + (fieldValue && fieldValue !== '' ? 1 : 0);
    }, 0);

    const completionPercentage = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;

    return (
      <View key={subsectionConfig.id} style={styles.subsectionContainer}>
        {/* 🔥 HEADER DE SUBSECCIÓN */}
        <View style={styles.subsectionHeader}>
          <View style={styles.subsectionHeaderLeft}>
            <CheckboxField
              label=""
              value={isEnabled}
              onChange={(enabled) => handleToggleSubsection(subsectionConfig.id, enabled)}
            />
            <TouchableOpacity
              style={styles.subsectionTitleContainer}
              onPress={() => isEnabled && handleToggleExpansion(subsectionConfig.id)}
              disabled={!isEnabled}
            >
              <Text style={[
                styles.subsectionTitle,
                !isEnabled && styles.subsectionTitleDisabled
              ]}>
                {subsectionConfig.title}
              </Text>
              {subsectionConfig.description && (
                <Text style={styles.subsectionDescription}>
                  {subsectionConfig.description}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.subsectionHeaderRight}>
            {isEnabled && (
              <>
                <View style={styles.completionBadge}>
                  <Text style={styles.completionText}>{completionPercentage}%</Text>
                </View>
                <TouchableOpacity
                  onPress={() => handleToggleExpansion(subsectionConfig.id)}
                  style={styles.expandButton}
                >
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color="#007AFF"
                  />
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* 🔥 CONTENIDO DE SUBSECCIÓN (EXPANDIBLE) */}
        {isEnabled && isExpanded && (
          <View style={styles.subsectionContent}>
            {subsectionConfig.fields.map(subsectionField => {
              if (subsectionField.type === 'repeatableGroup') {
                const groupValue = subsectionFormData[subsectionField.id] || {
                  groupId: subsectionField.id,
                  items: [],
                  nextIndex: 0
                };

                return (
                  <RepeatableField
                    key={`${subsectionConfig.id}_${subsectionField.id}`}
                    field={subsectionField}
                    value={groupValue}
                    onValueChange={(newValue) => 
                      handleSubsectionDataChange(subsectionConfig.id, subsectionField.id, newValue)
                    }
                    formData={formData}
                  />
                );
              }
              
              // Para otros tipos de campo, renderizar normalmente
              // (En este caso específico, todas las subsecciones usan repeatableGroup)
              return null;
            })}
          </View>
        )}

        {/* 🔥 MENSAJE CUANDO ESTÁ DESHABILITADA */}
        {!isEnabled && (
          <View style={styles.subsectionDisabledMessage}>
            <Ionicons name="lock-closed-outline" size={16} color="#8E8E93" />
            <Text style={styles.subsectionDisabledText}>
              Enable this subsection to add {subsectionConfig.title.toLowerCase()} data
            </Text>
          </View>
        )}
      </View>
    );
  }, [
    subsectionData.enabledSubsections,
    subsectionData.subsectionData,
    expandedSubsections,
    handleToggleSubsection,
    handleToggleExpansion,
    handleSubsectionDataChange,
    formData
  ]);

  return (
    <View style={styles.container}>
      {/* 🔥 HEADER PRINCIPAL */}
      <View style={styles.mainHeader}>
        <Text style={styles.mainTitle}>{field.label}</Text>
        {field.description && (
          <Text style={styles.mainDescription}>{field.description}</Text>
        )}
        
        <View style={styles.mainStats}>
          <Text style={styles.statsText}>
            {subsectionData.metadata?.activeSubsections || 0} of {subsectionData.metadata?.totalSubsections || 0} subsections enabled
          </Text>
        </View>
      </View>

      {/* 🔥 ERROR MESSAGE */}
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={16} color="#DC3545" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* 🔥 LISTA DE SUBSECCIONES */}
      <ScrollView style={styles.subsectionsList} nestedScrollEnabled={true}>
        {field.subsections?.map(renderSubsection)}
        
        {/* 🔥 MENSAJE CUANDO NO HAY SUBSECCIONES HABILITADAS */}
        {(!subsectionData.metadata?.activeSubsections || subsectionData.metadata.activeSubsections === 0) && (
          <View style={styles.emptyState}>
            <Ionicons name="layers-outline" size={48} color="#8E8E93" />
            <Text style={styles.emptyText}>No subsections enabled</Text>
            <Text style={styles.emptySubtext}>
              Enable the subsections you need for this inspection
            </Text>
          </View>
        )}
      </ScrollView>

      {/* 🔥 QUICK ACTIONS */}
      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => {
            // Habilitar todas las subsecciones
            const allEnabled: Record<string, boolean> = {};
            field.subsections?.forEach(subsection => {
              allEnabled[subsection.id] = true;
            });
            
            const updatedData: RepeatableSubsectionData = {
              ...subsectionData,
              enabledSubsections: allEnabled,
              metadata: {
                ...subsectionData.metadata!,
                activeSubsections: field.subsections?.length || 0,
                lastModified: new Date()
              }
            };
            
            onValueChange(updatedData);
          }}
        >
          <Ionicons name="checkmark-circle" size={16} color="#27AE60" />
          <Text style={styles.quickActionText}>Enable All</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => {
            Alert.alert(
              'Disable All Subsections',
              'This will disable all subsections and hide their data. Are you sure?',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Disable All',
                  style: 'destructive',
                  onPress: () => {
                    const allDisabled: Record<string, boolean> = {};
                    field.subsections?.forEach(subsection => {
                      allDisabled[subsection.id] = false;
                    });
                    
                    const updatedData: RepeatableSubsectionData = {
                      ...subsectionData,
                      enabledSubsections: allDisabled,
                      metadata: {
                        ...subsectionData.metadata!,
                        activeSubsections: 0,
                        lastModified: new Date()
                      }
                    };
                    
                    onValueChange(updatedData);
                  }
                }
              ]
            );
          }}
        >
          <Ionicons name="close-circle" size={16} color="#DC3545" />
          <Text style={[styles.quickActionText, { color: '#DC3545' }]}>Disable All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  mainHeader: {
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    marginBottom: 4,
  },
  mainDescription: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 8,
  },
  mainStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#DC3545',
    flex: 1,
  },
  subsectionsList: {
    maxHeight: 600,
  },
  subsectionContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    overflow: 'hidden',
  },
  subsectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#FAFBFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  subsectionHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  subsectionTitleContainer: {
    flex: 1,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
  },
  subsectionTitleDisabled: {
    color: '#8E8E93',
  },
  subsectionDescription: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  subsectionHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  completionBadge: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  completionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  expandButton: {
    padding: 4,
  },
  subsectionContent: {
    padding: 16,
  },
  subsectionDisabledMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  subsectionDisabledText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 4,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginTop: 16,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#27AE60',
  },
});