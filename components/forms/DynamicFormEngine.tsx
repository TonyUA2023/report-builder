// components/forms/DynamicFormEngine.tsx - UPDATED WITH REPEATABLE FIELD SUPPORT

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// Importar componentes de campos
import { CheckboxField } from './fields/CheckboxField';
import { DateField } from './fields/DateField';
import { DropdownField } from './fields/DropdownField';
import { NumberField } from './fields/NumberField';
import { PhotoField } from './fields/PhotoField';
import { PhotoReportField } from './fields/PhotoReportField';
import { RepeatableField } from './fields/RepeatableField'; // 🆕 NUEVO IMPORT
import { RepeatableSubsectionField } from './fields/RepeatableSubsectionField'; // 🆕 NUEVO IMPORT v2
import { SectionToggleField } from './fields/SectionToggleField';
import { TextAreaField } from './fields/TextAreaField';
import { TextField } from './fields/TextField';

// Importar configuración y tipos
import { FieldConfig, InspectionConfig, RepeatableGroupData, RepeatableSubsectionData, SectionConfig } from '../../config/inspections/types';
import { useDynamicForm } from '../../hooks/useDynamicForm';
import PDFService from '../../services/PDFService';

interface DynamicFormEngineProps {
  config: InspectionConfig;
  reportId?: string;
  onClose?: () => void;
}

const SaveReportModal = ({
  visible,
  onClose,
  onSave,
  defaultName,
}: {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  defaultName: string;
}) => {
  const [reportName, setReportName] = useState(defaultName);

  useEffect(() => {
    if (visible) {
      setReportName(defaultName);
    }
  }, [visible, defaultName]);

  const handleSave = () => {
    if (reportName.trim() === '') {
      Alert.alert('Nombre requerido', 'Por favor, ingrese un nombre para el reporte.');
      return;
    }
    onSave(reportName.trim());
  };

  return (
    <Modal visible={visible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <View style={styles.saveModalOverlay}>
        <View style={styles.saveModalContainer}>
          <Text style={styles.saveModalTitle}>Finalizar y Guardar Reporte</Text>
          <Text style={styles.saveModalLabel}>Nombre del Reporte</Text>
          <TextInput
            style={styles.saveModalInput}
            value={reportName}
            onChangeText={setReportName}
            placeholder="Ej: Reporte de Underpinning 15/08"
          />
          <View style={styles.saveModalActions}>
            <TouchableOpacity style={[styles.saveModalButton, styles.saveModalCancelButton]} onPress={onClose}>
              <Text style={styles.saveModalCancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveModalButton, styles.saveModalSaveButton]} onPress={handleSave}>
              <Text style={styles.saveModalSaveButtonText}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const DynamicFormEngine: React.FC<DynamicFormEngineProps> = ({
  config,
  reportId,
  onClose
}) => {
  const router = useRouter();
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isSaveModalVisible, setIsSaveModalVisible] = useState(false);
  
  const pdfInitialized = useRef(false);
  const autoSaveInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const {
    formData,
    formId,
    formMetadata,
    currentSection,
    errors,
    isLoading,
    isSaving,
    updateField,
    setCurrentSection,
    generateNarrative,
    validateSection,
    saveForm,
    autoSaveDraft,
  } = useDynamicForm(config, reportId);

  const currentSectionConfig = config.sections[currentSection];

  // Variable de estado para saber si la sección actual está habilitada
  const isCurrentSectionEnabled = formData[`section_${currentSectionConfig.id}_enabled`] ?? true;

  // Función para manejar el cambio de estado de la sección con alertas
  const handleToggleSection = useCallback((section: SectionConfig, enable: boolean) => {
    const fieldId = `section_${section.id}_enabled`;
    const warningMessage = enable ? section.enableWarning : section.disableWarning;

    if (warningMessage) {
      Alert.alert(
        'Confirmación',
        warningMessage,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Confirmar',
            onPress: () => updateField(fieldId, enable),
          },
        ],
        { cancelable: true }
      );
    } else {
      updateField(fieldId, enable);
    }
  }, [updateField]);

  // Función para sanitizar nombres de archivo
  const sanitizeFileName = useCallback((fileName: string): string => {
    return fileName
      .replace(/[<>:"/\\|?*]/g, '')
      .replace(/\s+/g, '_')
      .replace(/[áéíóúñü]/gi, (match) => {
        const accents: { [key: string]: string } = {
          'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n', 'ü': 'u',
          'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ñ': 'N', 'Ü': 'U'
        };
        return accents[match] || match;
      })
      .substring(0, 100)
      .trim()
      .replace(/^\.+|\.+$/g, '')
      || 'Reporte';
  }, []);

  useEffect(() => {
    if (!pdfInitialized.current) {
      pdfInitialized.current = true;
      
      const initializePDFService = async () => {
        try {
          await PDFService.initialize();
          console.log('✅ PDF Service initialized successfully');
        } catch (error) {
          console.error('Error initializing PDF Service:', error);
        }
      };

      initializePDFService();
    }
  }, []);

  useEffect(() => {
    if (autoSaveInterval.current) {
      clearInterval(autoSaveInterval.current);
    }

    autoSaveInterval.current = setInterval(() => {
      autoSaveDraft();
    }, 30000);

    return () => {
      if (autoSaveInterval.current) {
        clearInterval(autoSaveInterval.current);
        autoSaveInterval.current = null;
      }
    };
  }, [autoSaveDraft]);

  const handleFieldChange = useCallback((fieldId: string, value: any) => {
    updateField(fieldId, value);
  }, [updateField]);

  const dependencyCache = useRef<Map<string, boolean>>(new Map());
  
  const shouldShowField = useCallback((field: FieldConfig): boolean => {
    if (!field.dependencies) return true;
    
    const cacheKey = `${field.id}-${JSON.stringify(formData)}`;
    
    if (dependencyCache.current.has(cacheKey)) {
      return dependencyCache.current.get(cacheKey)!;
    }
    
    const result = field.dependencies.every(dep => {
      const dependencyValue = formData[dep.field];
      const shouldShow = dependencyValue === dep.value;
      
      switch (dep.action) {
        case 'show': return shouldShow;
        case 'hide': return !shouldShow;
        case 'enable': case 'disable': return shouldShow;
        default: return true;
      }
    });
    
    dependencyCache.current.set(cacheKey, result);
    
    if (dependencyCache.current.size > 100) {
      dependencyCache.current.clear();
    }
    
    return result;
  }, [formData]);

  const getSectionFields = useCallback((sectionId: string): FieldConfig[] => {
    const section = config.sections.find(s => s.id === sectionId);
    return section?.fields || [];
  }, [config.sections]);

  // 🔥 FUNCIÓN ACTUALIZADA: Renderizar campo con soporte para repeatableGroup
  const renderField = useCallback((field: FieldConfig) => {
    if (!shouldShowField(field)) {
      return null;
    }

    const fieldValue = formData[field.id];
    const fieldError = errors[field.id];
    
    const uniqueKey = `${currentSection}-${field.id}`;

    const commonProps = {
      field,
      value: fieldValue,
      error: fieldError,
      onValueChange: (value: any) => handleFieldChange(field.id, value),
      formData, // 🆕 Pasar formData para campos repetibles
    };

    switch (field.type) {
      case 'text': 
        return <TextField key={uniqueKey} {...commonProps} />;
      case 'textArea': 
        return <TextAreaField key={uniqueKey} {...commonProps} />;
      case 'number': 
        return <NumberField key={uniqueKey} {...commonProps} />;
      case 'dropdown': 
        return <DropdownField key={uniqueKey} {...commonProps} />;
      case 'checkbox': 
        return (
          <CheckboxField 
            key={uniqueKey} 
            label={field.label} 
            value={Boolean(fieldValue)} 
            onChange={(value: boolean) => handleFieldChange(field.id, value)} 
            error={fieldError} 
            required={field.required} 
            helperText={field.helperText} 
          />
        );
      case 'date': 
        return <DateField key={uniqueKey} {...commonProps} />;
      case 'photo': 
        return <PhotoField key={uniqueKey} {...commonProps} />;
      case 'photoReport': 
        return (
          <PhotoReportField 
            key={uniqueKey} 
            {...commonProps} 
            formData={formData} 
            config={config} 
          />
        );
      case 'sectionToggle': 
        return (
          <SectionToggleField 
            key={uniqueKey} 
            field={field} 
            value={Boolean(fieldValue)} 
            error={fieldError} 
            onValueChange={(value: boolean) => handleFieldChange(field.id, value)} 
            formData={formData} 
            targetSectionFields={field.targetSection ? getSectionFields(field.targetSection) : []} 
          />
        );
      // 🆕 NUEVO CASO: repeatableGroup
      case 'repeatableGroup': 
        return (
          <RepeatableField 
            key={uniqueKey} 
            field={field}
            value={fieldValue || { groupId: field.id, items: [], nextIndex: 0 }}
            error={fieldError}
            onValueChange={(value: RepeatableGroupData) => handleFieldChange(field.id, value)}
            formData={formData}
          />
        );
      // 🆕 NUEVO CASO: repeatableSubsection
      case 'repeatableSubsection': 
        return (
          <RepeatableSubsectionField 
            key={uniqueKey} 
            field={field}
            value={fieldValue || { 
              subsectionId: field.id, 
              enabledSubsections: {}, 
              subsectionData: {},
              metadata: {
                totalSubsections: field.subsections?.length || 0,
                activeSubsections: 0,
                lastModified: new Date()
              }
            }}
            error={fieldError}
            onValueChange={(value: RepeatableSubsectionData) => handleFieldChange(field.id, value)}
            formData={formData}
          />
        );
      default: 
        return (
          <View key={uniqueKey} style={styles.unknownField}>
            <Text>Unknown field type: {field.type}</Text>
          </View>
        );
    }
  }, [shouldShowField, formData, errors, handleFieldChange, config, currentSection, getSectionFields]);

  const handleNextSection = useCallback(() => {
    const isCurrentSectionValid = validateSection(currentSection);
    
    if (isCurrentSectionValid) {
      if (currentSection < config.sections.length - 1) {
        dependencyCache.current.clear();
        setCurrentSection(currentSection + 1);
      }
    } else {
      Alert.alert('Incomplete Section', 'Please fill all required fields before proceeding.');
    }
  }, [currentSection, config.sections.length, validateSection, setCurrentSection]);

  const handlePreviousSection = useCallback(() => {
    if (currentSection > 0) {
      dependencyCache.current.clear();
      setCurrentSection(currentSection - 1);
    }
  }, [currentSection, setCurrentSection]);

  // 🔥 FUNCIÓN ACTUALIZADA: Generar narrativa combinada con soporte para campos repetibles
  const generateCombinedNarrative = useCallback((): string => {
    let combinedNarrative = '';
    
    config.sections.forEach((section, index) => {
      const sectionNarrative = generateNarrative(index);
      if (sectionNarrative && sectionNarrative.trim() && sectionNarrative !== '') {
        combinedNarrative += `${sectionNarrative}\n\n`;
      }
    });
    
    return combinedNarrative.trim();
  }, [config.sections, generateNarrative]);

  const handleGenerateReport = useCallback(async () => {
    const isFormValid = validateSection();
    
    if (!isFormValid) {
      Alert.alert('Form Incomplete', 'Please fill all required fields before generating the report.');
      return;
    }
    
    if (formMetadata?.status === 'draft' || formMetadata?.status === 'emergency-save') {
        setIsSaveModalVisible(true);
    } else {
        Alert.alert("Reporte ya completado", "Este reporte ya ha sido finalizado. ¿Desea generar el PDF nuevamente?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Sí", onPress: () => handleConfirmSave(formMetadata?.displayName ?? '') }
        ]);
    }
  }, [validateSection, formMetadata]);

  const handleConfirmSave = useCallback(async (finalName: string) => {
    setIsSaveModalVisible(false);
    setIsGeneratingPDF(true);
    try {
      const saveSuccess = await saveForm('completed', { displayName: finalName });
      if (!saveSuccess) {
        throw new Error('Failed to save form data');
      }

      console.log('🎯 Starting PDF generation for dynamic form...');
      
      const combinedNarrative = generateCombinedNarrative();
      
      const sanitizedName = sanitizeFileName(finalName);
      const pdfFileName = `${sanitizedName}.pdf`;
      
      const pdfPath = await PDFService.generateDynamicPDF(
        formData, 
        { title: config.title, id: config.id }, 
        combinedNarrative, 
        pdfFileName
      );

      console.log('✅ PDF generated successfully:', pdfPath);
      
      await saveForm('completed', { displayName: finalName, pdfPath: pdfPath });

      Alert.alert(
        'PDF Generated Successfully',
        'What would you like to do with the report?',
        [
          { text: 'Share', onPress: async () => { try { await PDFService.sharePDF(pdfPath); } catch (e) { console.error(e) } finally { router.push('/(tabs)/reports'); } } },
          { text: 'View', onPress: async () => { try { await PDFService.viewPDF(pdfPath); } catch (e) { console.error(e) } finally { router.push('/(tabs)/reports'); } } },
          { text: 'Done', style: 'cancel', onPress: () => router.push('/(tabs)/reports') },
        ]
      );
    } catch (error) {
      console.error('PDF generation error:', error);
      const errorMessage = typeof error === 'object' && error !== null && 'message' in error ? (error as { message?: string }).message : 'Unknown error';
      Alert.alert('PDF Generation Failed', `There was an error generating the PDF: ${errorMessage || 'Unknown error'}`);
    } finally {
      setIsGeneratingPDF(false);
    }
  }, [saveForm, formData, generateCombinedNarrative, config, formId, router, sanitizeFileName]);

  const handleSectionChange = useCallback((index: number) => {
    dependencyCache.current.clear();
    setCurrentSection(index);
  }, [setCurrentSection]);

  const getIconComponent = useCallback((iconType?: string) => {
    return Ionicons;
  }, []);

  const renderSectionTabs = useMemo(() => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      contentContainerStyle={styles.tabScrollContent}
      style={styles.tabScroll}
    >
      {config.sections.map((section, index) => {
        const IconComponent = getIconComponent(section.iconType);
        const isActive = currentSection === index;
        
        return (
          <TouchableOpacity
            key={`tab-${section.id}`}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => handleSectionChange(index)}
          >
            <View style={styles.tabContent}>
              <IconComponent name={section.icon as keyof typeof Ionicons.glyphMap} size={20} color={isActive ? '#007AFF' : '#8E8E93'} />
            </View>
            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
              {section.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  ), [config.sections, currentSection, getIconComponent, handleSectionChange]);

  const sectionPreview = useMemo(() => {
    if (!currentSectionConfig.narrativeTemplate) return null;
    
    const previewText = generateNarrative(currentSection) || '';
    
    if (!previewText || previewText.trim() === '') {
      return (
        <View style={styles.previewSection}>
          <View style={styles.previewHeader}>
            <Ionicons name="eye-off" size={20} color="#6C757D" />
            <Text style={styles.previewTitle}>Section Preview</Text>
          </View>
          <Text style={styles.previewTextEmpty}>
            Fill out the fields with data to see preview text...
          </Text>
        </View>
      );
    }
    
    return (
      <View style={styles.previewSection}>
        <View style={styles.previewHeader}>
          <Ionicons name="eye" size={20} color="#007AFF" />
          <Text style={styles.previewTitle}>Section Preview</Text>
        </View>
        <Text style={styles.previewText}>{previewText}</Text>
      </View>
    );
  }, [currentSectionConfig.narrativeTemplate, generateNarrative, currentSection]);

  useEffect(() => {
    return () => {
      if (autoSaveInterval.current) {
        clearInterval(autoSaveInterval.current);
      }
      dependencyCache.current.clear();
    };
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Loading form...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formHeader}>
            <View style={styles.formHeaderTop}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={async () => {
                  await saveForm('draft');
                  if (onClose) {
                    onClose();
                  } else {
                    router.push('/(tabs)/reports');
                  }
                }}
              >
                <Ionicons name="close" size={24} color="#2C3E50" />
              </TouchableOpacity>
              <Text style={styles.formHeaderTitle}>Inspection Form</Text>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={async () => {
                  const success = await saveForm('draft');
                  if (success) {
                    Alert.alert('Success', 'Draft saved successfully');
                  }
                }}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="#007AFF" />
                ) : (
                  <Ionicons name="save-outline" size={24} color="#007AFF" />
                )}
              </TouchableOpacity>
            </View>
            <View style={styles.formTitleContainer}>
              <Text style={styles.formTitle}>{config.title}</Text>
              <Text style={styles.formSubtitle}>{config.subtitle}</Text>
              {reportId && formMetadata?.status === 'draft' && (
                <View style={styles.draftBadge}>
                  <Ionicons name="create-outline" size={14} color="#F39C12" />
                  <Text style={styles.draftText}>Continuing Draft</Text>
                </View>
              )}
            </View>
            <View style={styles.formProgress}>
              <Text style={styles.progressText}>
                Section {currentSection + 1} of {config.sections.length}
              </Text>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${((currentSection + 1) / config.sections.length) * 100}%` }
                  ]} 
                />
              </View>
            </View>
          </View>

          <View style={styles.tabsWrapper}>
            {renderSectionTabs}
          </View>

          <View style={styles.autoSaveContainer}>
            <Ionicons name="cloud-outline" size={16} color="#27AE60" />
            <Text style={styles.autoSaveText}>Auto-saving drafts enabled</Text>
          </View>

          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Ionicons 
                name={currentSectionConfig.icon as any} 
                size={24} 
                color="#007AFF"
              />
              <Text style={styles.sectionTitle}>
                {currentSectionConfig.title}
              </Text>

              {/* Renderizado condicional del Checkbox en la cabecera */}
              {currentSectionConfig.isConditional && (
                <View style={styles.sectionToggleCheckbox}>
                  <CheckboxField
                    label={isCurrentSectionEnabled ? "Habilitada" : "Deshabilitada"}
                    value={isCurrentSectionEnabled}
                    onChange={(newValue) => handleToggleSection(currentSectionConfig, newValue)}
                  />
                </View>
              )}
            </View>

            {/* Lógica para mostrar/ocultar los campos y la vista previa */}
            {(!currentSectionConfig.isConditional || isCurrentSectionEnabled) ? (
              <>
                {currentSectionConfig.fields.map(renderField)}
                {sectionPreview}
              </>
            ) : (
              <View style={styles.sectionDisabledMessage}>
                <Ionicons name="lock-closed-outline" size={20} color="#6C757D" />
                <Text style={styles.sectionDisabledText}>
                  Esta sección está deshabilitada. Habilítala para añadir datos.
                </Text>
              </View>
            )}
          </View>

          <View style={styles.navigationButtons}>
            {currentSection > 0 && (
              <TouchableOpacity
                style={styles.navButton}
                onPress={handlePreviousSection}
              >
                <Ionicons name="chevron-back" size={20} color="#007AFF" />
                <Text style={styles.navButtonText}>Previous</Text>
              </TouchableOpacity>
            )}
            
            {currentSection < config.sections.length - 1 ? (
              <TouchableOpacity
                style={[styles.navButton, styles.navButtonNext]}
                onPress={handleNextSection}
              >
                <Text style={styles.navButtonTextNext}>Next</Text>
                <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                style={[
                  styles.generateButton, 
                  (isSaving || isGeneratingPDF) && styles.disabledButton
                ]}
                onPress={handleGenerateReport}
                disabled={isSaving || isGeneratingPDF}
              >
                {isGeneratingPDF ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Ionicons name="document-text-outline" size={24} color="#FFFFFF" />
                )}
                <Text style={styles.generateButtonText}>
                  {isGeneratingPDF ? 'Generating...' : 'Generate Report'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#4A90E2" />
            <Text style={styles.infoText}>
              This form is generated dynamically based on the inspection configuration. 
              All data is auto-saved and can be continued later.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      
      <SaveReportModal
        visible={isSaveModalVisible}
        onClose={() => setIsSaveModalVisible(false)}
        onSave={handleConfirmSave}
        defaultName={formMetadata?.displayName || `${config.title} - ${new Date().toLocaleDateString()}`}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  keyboardView: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9FA' },
  loadingText: { marginTop: 12, fontSize: 16, color: '#8E8E93' },
  formHeader: { backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E5E5E7' },
  formHeaderTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  closeButton: { padding: 4 },
  formHeaderTitle: { fontSize: 16, fontWeight: '600', color: '#2C3E50' },
  saveButton: { padding: 4 },
  formTitleContainer: { marginBottom: 12 },
  formTitle: { fontSize: 24, fontWeight: '700', color: '#2C3E50', marginBottom: 4 },
  formSubtitle: { fontSize: 14, color: '#8E8E93' },
  draftBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8, backgroundColor: '#FFF5E6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start' },
  draftText: { fontSize: 12, fontWeight: '600', color: '#F39C12' },
  formProgress: { marginTop: 8 },
  progressText: { fontSize: 12, color: '#8E8E93', marginBottom: 6 },
  progressBar: { height: 4, backgroundColor: '#E5E5E7', borderRadius: 2, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#27AE60', borderRadius: 2 },
  tabsWrapper: { backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E5E5E7' },
  tabScroll: { paddingVertical: 12 },
  tabScrollContent: { paddingHorizontal: 20, gap: 16 },
  tab: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#F8F9FA', minWidth: 100, position: 'relative' },
  activeTab: { backgroundColor: '#E8F4FD' },
  tabContent: { alignItems: 'center', position: 'relative' },
  tabText: { fontSize: 12, color: '#8E8E93', fontWeight: '500', marginTop: 4, textAlign: 'center' },
  activeTabText: { color: '#007AFF', fontWeight: '600' },
  autoSaveContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 8, backgroundColor: '#E8F5E9', gap: 6 },
  autoSaveText: { fontSize: 12, color: '#27AE60' },
  sectionContainer: { paddingHorizontal: 20, paddingTop: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#212529', flex: 1 },
  unknownField: { backgroundColor: '#FFE6E6', padding: 16, borderRadius: 8, marginBottom: 16 },
  previewSection: { backgroundColor: '#E3F2FD', marginTop: 20, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#007AFF', borderStyle: 'dashed' },
  previewHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  previewTitle: { fontSize: 16, fontWeight: '600', color: '#007AFF' },
  previewText: { fontSize: 14, color: '#495057', lineHeight: 22 },
  previewTextEmpty: { fontSize: 14, color: '#6C757D', lineHeight: 22, fontStyle: 'italic' },
  navigationButtons: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 20, gap: 12 },
  navButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10, borderWidth: 1, borderColor: '#007AFF', backgroundColor: '#FFFFFF', gap: 8 },
  navButtonNext: { backgroundColor: '#007AFF', borderColor: '#007AFF', marginLeft: 'auto' },
  navButtonText: { fontSize: 16, color: '#007AFF', fontWeight: '500' },
  navButtonTextNext: { fontSize: 16, color: '#FFFFFF', fontWeight: '500' },
  generateButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#27AE60', borderRadius: 12, paddingVertical: 16, borderWidth: 2, borderColor: '#27AE60', gap: 8, marginLeft: 'auto', paddingHorizontal: 20 },
  generateButtonText: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  disabledButton: { opacity: 0.6 },
  infoCard: { flexDirection: 'row', backgroundColor: '#E8F4FD', marginHorizontal: 20, marginTop: 20, padding: 16, borderRadius: 12, gap: 12 },
  infoText: { flex: 1, fontSize: 14, color: '#4A90E2', lineHeight: 20 },
  saveModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  saveModalContainer: { width: '100%', backgroundColor: 'white', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 5 },
  saveModalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1C1C1E', marginBottom: 16, textAlign: 'center' },
  saveModalLabel: { fontSize: 14, color: '#8E8E93', marginBottom: 8 },
  saveModalInput: { borderWidth: 1, borderColor: '#D1D1D6', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 20 },
  saveModalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  saveModalButton: { paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  saveModalCancelButton: { backgroundColor: '#EFEFF0' },
  saveModalCancelButtonText: { color: '#1C1C1E', fontWeight: '600' },
  saveModalSaveButton: { backgroundColor: '#007AFF' },
  saveModalSaveButtonText: { color: 'white', fontWeight: '600' },

  // Estilos para el checkbox y el mensaje de sección deshabilitada
  sectionToggleCheckbox: {
    marginLeft: 'auto',
    paddingLeft: 10,
  },
  sectionDisabledMessage: {
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E5E5E7',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  sectionDisabledText: {
    fontSize: 14,
    color: '#6C757D',
    textAlign: 'center',
  },
});

export default DynamicFormEngine;
