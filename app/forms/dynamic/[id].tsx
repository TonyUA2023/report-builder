// app/forms/dynamic/[id].tsx

import { getInspectionConfig } from '@/config/inspections';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { Alert, InteractionManager, StyleSheet, Text, View } from 'react-native';
// FIX: Importar DynamicFormEngine como named export
import { DynamicFormEngine } from '../../../components/forms/DynamicFormEngine';

export default function DynamicFormScreen() {
  const router = useRouter();
  const { id, reportId, resumeDraft } = useLocalSearchParams<{ 
    id: string; 
    reportId?: string;
    resumeDraft?: string;
  }>();
  
  // Memoizar la configuración para evitar re-renders
  const config = useMemo(() => {
    if (!id) return null;
    return getInspectionConfig(id);
  }, [id]);

  // Memoizar el callback de cierre
  const handleFormClose = useCallback(() => {
    Alert.alert(
      'Close Form',
      'Are you sure you want to close this form? Any unsaved changes will be automatically saved as draft.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Close',
          style: 'destructive',
          onPress: () => {
            // Usar InteractionManager para esperar a que las animaciones terminen
            InteractionManager.runAfterInteractions(() => {
              // Si viene de Reports (tiene reportId), volver a Reports
              if (reportId && resumeDraft === 'true') {
                router.push('/(tabs)/reports');
              } else {
                router.back();
              }
            });
          },
        },
      ]
    );
  }, [router, reportId, resumeDraft]);

  // Validación adicional para el id
  if (!id) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Invalid Request</Text>
        <Text style={styles.errorMessage}>
          No inspection type was specified.
        </Text>
        <Text style={styles.errorHint}>
          Please select an inspection type from the main menu.
        </Text>
      </View>
    );
  }

  // Si no existe la configuración, mostrar error
  if (!config) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Configuration Not Found</Text>
        <Text style={styles.errorMessage}>
          The inspection configuration for "{id}" could not be found.
        </Text>
        <Text style={styles.errorHint}>
          Please check that the configuration exists in the system.
        </Text>
      </View>
    );
  }

  // Log para debugging
  console.log('📝 Dynamic Form Route:', {
    inspectionType: id,
    reportId: reportId || 'new',
    resumingDraft: resumeDraft === 'true'
  });

  // Pasar el reportId al DynamicFormEngine cuando existe
  return (
    <DynamicFormEngine 
      config={config}
      reportId={reportId} // Pasar el reportId si existe (para cargar draft)
      onClose={handleFormClose}
    />
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8F9FA',
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#DC3545',
    marginBottom: 12,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#6C757D',
    marginBottom: 8,
    textAlign: 'center',
    lineHeight: 24,
  },
  errorHint: {
    fontSize: 14,
    color: '#495057',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});