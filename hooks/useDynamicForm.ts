// hooks/useDynamicForm.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { FormStats, InspectionConfig } from '../config/inspections/types';

interface FormMetadata {
  id: string;
  title: string; 
  displayName: string; 
  configId: string;
  status: 'draft' | 'completed' | 'emergency-save';
  createdAt: string;
  updatedAt: string;
  pdfPath?: string;
}

export const useDynamicForm = (config: InspectionConfig, reportId?: string) => {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [formId, setFormId] = useState<string>('');
  const [formMetadata, setFormMetadata] = useState<FormMetadata | null>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const initialized = useRef(false);
  const lastAutoSave = useRef<number>(0);
  const appState = useRef(AppState.currentState);

  const generateEmptyFormData = useCallback((): Record<string, any> => {
    const emptyData: Record<string, any> = {};
    
    config.sections.forEach(section => {
      // Añadir el estado de habilitado para cada sección
      emptyData[`section_${section.id}_enabled`] = section.initiallyEnabled ?? true;

      section.fields.forEach(field => {
        switch (field.type) {
          case 'text':
          case 'textArea':
          case 'number':
            emptyData[field.id] = '';
            break;
          case 'dropdown':
          case 'date':
          case 'photo':
            emptyData[field.id] = null;
            break;
          case 'checkbox':
          case 'sectionToggle':
            emptyData[field.id] = false;
            break;
          default:
            emptyData[field.id] = null;
            break;
        }
      });
    });
    
    return emptyData;
  }, [config]);

  const createNewForm = useCallback(() => {
    const emptyData = generateEmptyFormData();
    const newFormId = `form_${Date.now()}`;
    const now = new Date();
    
    setFormData(emptyData);
    setFormId(newFormId);
    setFormMetadata({
      id: newFormId,
      title: config.title,
      displayName: `${config.title} - ${now.toLocaleDateString()}`,
      configId: config.id,
      status: 'draft',
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });
    console.log('🆕 Creating new form with section enabled states.');
  }, [config, generateEmptyFormData]);

  const initializeForm = useCallback(async () => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      setIsLoading(true);

      if (reportId) {
        console.log('🔄 Loading existing report:', reportId);
        
        const savedData = await AsyncStorage.getItem(`form_data_${reportId}`);
        const savedMetadata = await AsyncStorage.getItem(`form_metadata_${reportId}`);
        
        if (savedData && savedMetadata) {
          const parsedData = JSON.parse(savedData);
          const parsedMetadata = JSON.parse(savedMetadata);
          
          // Asegurarse de que los estados de habilitado existan
          let needsUpdate = false;
          config.sections.forEach(section => {
            const enabledKey = `section_${section.id}_enabled`;
            if (parsedData[enabledKey] === undefined) {
              parsedData[enabledKey] = section.initiallyEnabled ?? true;
              needsUpdate = true;
            }
          });

          if(needsUpdate) console.log("Updated old form data with section enabled states.");

          setFormData(parsedData);
          setFormMetadata(parsedMetadata);
          setFormId(reportId);
        } else {
          console.log('⚠️ Report ID provided but no saved data found, creating new form');
          createNewForm();
        }
      } else {
        createNewForm();
      }
    } catch (error) {
      console.error('❌ Error initializing form:', error);
      createNewForm();
    } finally {
      setIsLoading(false);
    }
  }, [reportId, createNewForm, config.sections]);

  const updateField = useCallback((fieldId: string, value: any) => {
    console.log(`📝 Updating field ${fieldId}:`, value);
    
    setFormData(prevData => ({ ...prevData, [fieldId]: value }));

    if (errors[fieldId]) {
      setErrors(prevErrors => {
        const newErrors = { ...prevErrors };
        delete newErrors[fieldId];
        return newErrors;
      });
    }
  }, [errors]);

  const validateField = useCallback((fieldId: string, value: any): string | null => {
    const field = config.sections
      .flatMap(section => section.fields)
      .find(f => f.id === fieldId);

    if (!field) return null;

    if (field.required) {
      if (value === null || value === undefined || value === '') {
        return `${field.label} is required`;
      }
      if (field.type === 'checkbox' && value === false) {
        return `${field.label} must be checked`;
      }
    }

    if (field.validation) {
      if (field.type === 'number' && value !== '' && value !== null) {
        const numValue = Number(value);
        if (isNaN(numValue)) {
          return `${field.label} must be a valid number`;
        }
        if (field.validation.min !== undefined && numValue < field.validation.min) {
          return `${field.label} must be at least ${field.validation.min}`;
        }
        if (field.validation.max !== undefined && numValue > field.validation.max) {
          return `${field.label} must be at most ${field.validation.max}`;
        }
      }
      if (field.validation.pattern && value && typeof value === 'string') {
        const regex = new RegExp(field.validation.pattern);
        if (!regex.test(value)) {
          return `${field.label} format is invalid`;
        }
      }
      if (field.validation.custom) {
        const customError = field.validation.custom(value);
        if (customError) return customError;
      }
    }

    return null;
  }, [config]);

  const validateSection = useCallback((sectionIndex?: number): boolean => {
    const sectionsToValidate = sectionIndex !== undefined 
      ? [config.sections[sectionIndex]] 
      : config.sections;

    let hasErrors = false;
    const newErrors: Record<string, string> = { ...errors };

    sectionsToValidate.forEach(section => {
      // Solo validar los campos de una sección si está habilitada
      const isEnabled = formData[`section_${section.id}_enabled`];
      if (!isEnabled) return;

      section.fields.forEach(field => {
        if (field.dependencies) {
          const shouldShow = field.dependencies.every(dep => {
            const dependencyValue = formData[dep.field];
            return dep.action === 'show' ? dependencyValue === dep.value : dependencyValue !== dep.value;
          });
          if (!shouldShow) return;
        }

        const fieldError = validateField(field.id, formData[field.id]);
        if (fieldError) {
          newErrors[field.id] = fieldError;
          hasErrors = true;
        } else {
          delete newErrors[field.id];
        }
      });
    });

    setErrors(newErrors);
    setIsValid(!hasErrors);
    return !hasErrors;
  }, [config, formData, errors, validateField]);

  const generateNarrative = useCallback((sectionIndex: number): string => {
    const section = config.sections[sectionIndex];
    const isEnabled = formData[`section_${section.id}_enabled`];

    // Si la sección no está habilitada, no se genera su narrativa
    if (!isEnabled) {
      return '';
    }

    if (!section.narrativeTemplate) return '';

    if (typeof section.narrativeTemplate === 'function') {
      return section.narrativeTemplate(formData);
    }

    return section.narrativeTemplate;
  }, [config, formData]);

  // IMPORTANTE: Definir saveForm ANTES de usarlo en useEffect
  const saveForm = useCallback(async (
    status: 'draft' | 'completed' | 'emergency-save', 
    options?: { pdfPath?: string; displayName?: string }
  ): Promise<boolean> => {
    if (!formId || !formMetadata) return false;

    try {
      setIsSaving(true);
      
      const updatedMetadata: FormMetadata = {
        ...formMetadata,
        status,
        updatedAt: new Date().toISOString(),
        ...options,
      };

      await AsyncStorage.setItem(`form_data_${formId}`, JSON.stringify(formData));
      await AsyncStorage.setItem(`form_metadata_${formId}`, JSON.stringify(updatedMetadata));
      
      const existingFormsJSON = await AsyncStorage.getItem('saved_forms');
      const formsList = existingFormsJSON ? JSON.parse(existingFormsJSON) : [];
      
      const existingFormIndex = formsList.findIndex((f: FormMetadata) => f.id === formId);
      if (existingFormIndex >= 0) {
        formsList[existingFormIndex] = updatedMetadata;
      } else {
        formsList.push(updatedMetadata);
      }
      
      await AsyncStorage.setItem('saved_forms', JSON.stringify(formsList));
      
      setFormMetadata(updatedMetadata);
      console.log(`✅ Form saved as ${status} with name "${updatedMetadata.displayName}":`, formId);
      
      return true;
    } catch (error) {
      console.error('❌ Error saving form:', error);
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [formId, formData, formMetadata]);

  const autoSaveDraft = useCallback(async () => {
    const now = Date.now();
    if (now - lastAutoSave.current < 30000) return;
    
    lastAutoSave.current = now;
    
    if (formId && Object.keys(formData).length > 0) {
      console.log('💾 Auto-saving draft...');
      await saveForm('draft');
    }
  }, [formId, formData, saveForm]);

  const resetForm = useCallback(() => {
    const emptyData = generateEmptyFormData();
    setFormData(emptyData);
    setErrors({});
    setCurrentSection(0);
    setIsValid(false);
  }, [generateEmptyFormData]);

  const deleteForm = useCallback(async (): Promise<boolean> => {
    if (!formId) return false;

    try {
      await AsyncStorage.removeItem(`form_data_${formId}`);
      await AsyncStorage.removeItem(`form_metadata_${formId}`);
      
      const existingForms = await AsyncStorage.getItem('saved_forms');
      if (existingForms) {
        const formsList = JSON.parse(existingForms);
        const filteredForms = formsList.filter((f: FormMetadata) => f.id !== formId);
        await AsyncStorage.setItem('saved_forms', JSON.stringify(filteredForms));
      }
      
      console.log('🗑️ Form deleted:', formId);
      return true;
    } catch (error) {
      console.error('❌ Error deleting form:', error);
      return false;
    }
  }, [formId]);

  const getFormStats = useCallback((): FormStats => {
    const allFields = config.sections.flatMap(section => section.fields);
    const photoFields = allFields.filter(field => field.type === 'photo');
    
    const filledFields = allFields.filter(field => {
      const value = formData[field.id];
      if (field.type === 'checkbox') return value === true;
      return value !== null && value !== undefined && value !== '';
    }).length;
    
    const capturedPhotos = photoFields.filter(field => {
      const value = formData[field.id];
      return value !== null && value !== undefined;
    }).length;

    return {
      totalFields: allFields.length,
      filledFields,
      totalPhotos: photoFields.length,
      capturedPhotos,
      completionPercentage: allFields.length > 0 ? (filledFields / allFields.length) * 100 : 0,
      photoCompletionPercentage: photoFields.length > 0 ? (capturedPhotos / photoFields.length) * 100 : 0
    };
  }, [config, formData]);

  // useEffect para inicializar el formulario
  useEffect(() => {
    initializeForm();
  }, [initializeForm]);

  // useEffect para el manejo del estado de la app (AHORA saveForm está definido antes)
  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/active|foreground/) &&
        (nextAppState === 'inactive' || nextAppState === 'background')
      ) {
        console.log('App has gone to the background! Triggering emergency save.');
        if (formId && Object.keys(formData).length > 0) {
          saveForm('emergency-save');
        }
      }
      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [formId, formData, saveForm]);

  return {
    formData,
    formId,
    formMetadata,
    currentSection,
    errors,
    isLoading,
    isSaving,
    isValid,
    updateField,
    setCurrentSection,
    generateNarrative,
    validateField,
    validateSection,
    saveForm,
    autoSaveDraft,
    resetForm,
    deleteForm,
    getFormStats
  };
};