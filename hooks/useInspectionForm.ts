import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { GeneralInfoData } from '../components/forms/GeneralInformation';
import { getDefaultGeneralInfo, INSPECTION_ITEMS } from '../constants/FormDefaults';
import FormService, { InspectionForm } from '../services/FormService';

interface UseInspectionFormProps {
  formType: string;
  formId?: string; // For editing existing forms
  defaultInspectionItem?: string;
}

export const useInspectionForm = ({
  formType,
  formId,
  defaultInspectionItem,
}: UseInspectionFormProps) => {
  const [generalInfoData, setGeneralInfoData] = useState<GeneralInfoData>(getDefaultGeneralInfo());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [currentFormId, setCurrentFormId] = useState<string>(formId || '');

  useEffect(() => {
    if (formId) {
      loadFormData(formId);
    } else {
      setGeneralInfoData(prev => ({
        ...prev,
        inspectionItem: defaultInspectionItem || INSPECTION_ITEMS[formType as keyof typeof INSPECTION_ITEMS] || '',
      }));
      loadLastProjectData();
    }
  }, [formId, formType, defaultInspectionItem]);

  const loadFormData = async (id: string) => {
    setIsLoading(true);
    try {
      const form = await FormService.getFormById(id);
      if (form) {
        setGeneralInfoData(form.generalInfo);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load form data');
    } finally {
      setIsLoading(false);
    }
  };

  const loadLastProjectData = async () => {
    try {
      const lastProject = await FormService.getLastProjectData();
      if (lastProject) {
        setGeneralInfoData(prev => ({
          ...prev,
          projectData: {
            address: lastProject.address,
            borough: lastProject.borough,
            state: lastProject.state,
            zip: lastProject.zip,
          },
          contractor: lastProject.contractor,
        }));
      }
    } catch (error) {
      console.error('Error loading last project data:', error);
    }
  };

  const saveForm = async (status: 'draft' | 'completed' = 'completed'): Promise<boolean> => {
    setIsSaving(true);
    try {
      const form: InspectionForm = {
        id: currentFormId || FormService.generateFormId(),
        type: formType,
        generalInfo: generalInfoData,
        status,
        createdAt: currentFormId ? new Date() : new Date(),
        updatedAt: new Date(),
      };

      if (status === 'draft') {
        const draftId = await FormService.saveDraft(form);
        setCurrentFormId(draftId);
        Alert.alert('Success', 'Draft saved successfully!');
      } else {
        await FormService.saveForm(form);
        Alert.alert('Success', 'Inspection saved successfully!');
      }

      return true;
    } catch (error) {
      Alert.alert('Error', 'Failed to save form. Please try again.');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const autoSaveDraft = async () => {
    try {
      const form: Partial<InspectionForm> = {
        id: currentFormId,
        type: formType,
        generalInfo: generalInfoData,
        status: 'draft',
      };
      const draftId = await FormService.saveDraft(form);
      setCurrentFormId(draftId);
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  };

  const resetForm = () => {
    setGeneralInfoData(getDefaultGeneralInfo());
    setErrors({});
    setCurrentFormId('');
    loadLastProjectData();
  };

  const updateGeneralInfo = (data: GeneralInfoData) => {
    setGeneralInfoData(data);
    setErrors({});
  };

  return {
    generalInfoData,
    errors,
    isLoading,
    isSaving,
    currentFormId,
    updateGeneralInfo,
    saveForm,
    autoSaveDraft,
    resetForm,
  };
};