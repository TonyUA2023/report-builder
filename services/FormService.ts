import AsyncStorage from '@react-native-async-storage/async-storage';
import { GeneralInfoData } from '../components/forms/GeneralInformation';
import { FormData, InspectionConfig } from '../config/inspections/types';

// Storage keys
const STORAGE_KEYS = {
  FORMS: 'inspection_forms',
  DRAFTS: 'inspection_drafts',
  LAST_PROJECT: 'last_project_data',
  // 🆕 Nuevas claves para motor dinámico
  DYNAMIC_DRAFTS: 'dynamic_form_drafts',
  DYNAMIC_COMPLETED: 'dynamic_form_completed',
  DYNAMIC_AUTO_SAVE: 'dynamic_form_autosave',
};

export interface InspectionForm {
  id: string;
  type: string;
  generalInfo: GeneralInfoData;
  status: 'draft' | 'completed' | 'submitted';
  createdAt: Date;
  updatedAt: Date;
  additionalData?: Record<string, any>; // For form-specific data
}

export interface ProjectData {
  projectName: string;
  address: string;
  borough: string;
  state: string;
  zip: string;
  contractor: string;
}

class FormService {
  // ============================================
  // MÉTODOS LEGACY (MANTENIDOS SIN CAMBIOS)
  // ============================================

  // Generate unique ID for forms
  generateFormId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `FORM-${timestamp}-${random}`;
  }

  // Save form data
  async saveForm(form: InspectionForm): Promise<void> {
    try {
      const formsJson = await AsyncStorage.getItem(STORAGE_KEYS.FORMS);
      const forms = formsJson ? JSON.parse(formsJson) : {};
      
      forms[form.id] = {
        ...form,
        updatedAt: new Date().toISOString(),
      };
      
      await AsyncStorage.setItem(STORAGE_KEYS.FORMS, JSON.stringify(forms));
      
      // Save project data for quick access
      await this.saveLastProjectData({
        projectName: form.generalInfo.field,
        address: form.generalInfo.projectData.address,
        borough: form.generalInfo.projectData.borough,
        state: form.generalInfo.projectData.state,
        zip: form.generalInfo.projectData.zip,
        contractor: form.generalInfo.contractor,
      });
    } catch (error) {
      console.error('Error saving form:', error);
      throw error;
    }
  }

  // Save draft
  async saveDraft(form: Partial<InspectionForm>): Promise<string> {
    try {
      const draftsJson = await AsyncStorage.getItem(STORAGE_KEYS.DRAFTS);
      const drafts = draftsJson ? JSON.parse(draftsJson) : {};
      
      const draftId = form.id || this.generateFormId();
      drafts[draftId] = {
        ...form,
        id: draftId,
        status: 'draft',
        updatedAt: new Date().toISOString(),
      };
      
      await AsyncStorage.setItem(STORAGE_KEYS.DRAFTS, JSON.stringify(drafts));
      return draftId;
    } catch (error) {
      console.error('Error saving draft:', error);
      throw error;
    }
  }

  // Get all forms
  async getAllForms(): Promise<InspectionForm[]> {
    try {
      const formsJson = await AsyncStorage.getItem(STORAGE_KEYS.FORMS);
      const forms = formsJson ? JSON.parse(formsJson) : {};
      
      return Object.values(forms).sort((a: any, b: any) => 
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    } catch (error) {
      console.error('Error getting forms:', error);
      return [];
    }
  }

  // Get form by ID
  async getFormById(id: string): Promise<InspectionForm | null> {
    try {
      const formsJson = await AsyncStorage.getItem(STORAGE_KEYS.FORMS);
      const forms = formsJson ? JSON.parse(formsJson) : {};
      return forms[id] || null;
    } catch (error) {
      console.error('Error getting form:', error);
      return null;
    }
  }

  // Get forms by type
  async getFormsByType(type: string): Promise<InspectionForm[]> {
    try {
      const allForms = await this.getAllForms();
      return allForms.filter(form => form.type === type);
    } catch (error) {
      console.error('Error getting forms by type:', error);
      return [];
    }
  }

  // Save last project data for auto-fill
  async saveLastProjectData(projectData: ProjectData): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.LAST_PROJECT,
        JSON.stringify(projectData)
      );
    } catch (error) {
      console.error('Error saving last project data:', error);
    }
  }

  // Get last project data
  async getLastProjectData(): Promise<ProjectData | null> {
    try {
      const dataJson = await AsyncStorage.getItem(STORAGE_KEYS.LAST_PROJECT);
      return dataJson ? JSON.parse(dataJson) : null;
    } catch (error) {
      console.error('Error getting last project data:', error);
      return null;
    }
  }

  // Delete form
  async deleteForm(id: string): Promise<void> {
    try {
      const formsJson = await AsyncStorage.getItem(STORAGE_KEYS.FORMS);
      const forms = formsJson ? JSON.parse(formsJson) : {};
      
      delete forms[id];
      
      await AsyncStorage.setItem(STORAGE_KEYS.FORMS, JSON.stringify(forms));
    } catch (error) {
      console.error('Error deleting form:', error);
      throw error;
    }
  }

  // Export form data (for PDF generation or sharing)
  async exportFormData(id: string): Promise<InspectionForm | null> {
    try {
      const form = await this.getFormById(id);
      if (!form) return null;

      // Format dates for export
      const exportData = {
        ...form,
        generalInfo: {
          ...form.generalInfo,
          date: new Date(form.generalInfo.date).toLocaleDateString(),
          timeOfArrival: new Date(form.generalInfo.timeOfArrival).toLocaleTimeString(),
          timeOfDeparture: new Date(form.generalInfo.timeOfDeparture).toLocaleTimeString(),
          dateOfIssuance: new Date(form.generalInfo.dateOfIssuance).toLocaleDateString(),
        },
      };

      return exportData as InspectionForm;
    } catch (error) {
      console.error('Error exporting form data:', error);
      return null;
    }
  }

  // Get forms statistics
  async getFormsStatistics(): Promise<{
    total: number;
    completed: number;
    drafts: number;
    byType: Record<string, number>;
  }> {
    try {
      const forms = await this.getAllForms();
      const draftsJson = await AsyncStorage.getItem(STORAGE_KEYS.DRAFTS);
      const drafts = draftsJson ? JSON.parse(draftsJson) : {};

      const stats = {
        total: forms.length + Object.keys(drafts).length,
        completed: forms.filter(f => f.status === 'completed').length,
        drafts: Object.keys(drafts).length,
        byType: {} as Record<string, number>,
      };

      forms.forEach(form => {
        stats.byType[form.type] = (stats.byType[form.type] || 0) + 1;
      });

      return stats;
    } catch (error) {
      console.error('Error getting statistics:', error);
      return {
        total: 0,
        completed: 0,
        drafts: 0,
        byType: {},
      };
    }
  }

  // ============================================
  // 🆕 MÉTODOS PARA MOTOR DINÁMICO
  // ============================================

  /**
   * Obtener borrador de un formulario dinámico específico
   * @param inspectionType - Tipo de inspección (e.g., 'pile-grouting')
   * @returns Datos del borrador o null si no existe
   */
  async getFormDraft(inspectionType: string): Promise<Record<string, any> | null> {
    try {
      const key = `${STORAGE_KEYS.DYNAMIC_DRAFTS}:${inspectionType}`;
      const draftData = await AsyncStorage.getItem(key);
      
      if (draftData) {
        const parsed = JSON.parse(draftData);
        console.log(`✓ Dynamic draft loaded for ${inspectionType}:`, Object.keys(parsed).length, 'fields');
        return parsed;
      }
      
      console.log(`ℹ️ No dynamic draft found for ${inspectionType}`);
      return null;
    } catch (error) {
      console.error('Error loading dynamic form draft:', error);
      return null;
    }
  }

  /**
   * Guardar borrador de formulario dinámico
   * @param inspectionType - Tipo de inspección
   * @param formData - Datos del formulario
   */
  async saveFormDraft(inspectionType: string, formData: Record<string, any>): Promise<boolean> {
    try {
      const key = `${STORAGE_KEYS.DYNAMIC_DRAFTS}:${inspectionType}`;
      const dataToSave = {
        ...formData,
        lastSaved: new Date().toISOString(),
        status: 'draft'
      };
      
      await AsyncStorage.setItem(key, JSON.stringify(dataToSave));
      console.log(`✓ Dynamic draft saved for ${inspectionType}`);
      return true;
    } catch (error) {
      console.error('Error saving dynamic form draft:', error);
      return false;
    }
  }

  /**
   * Auto-guardar borrador (llamado automáticamente)
   * @param inspectionType - Tipo de inspección
   * @param formData - Datos del formulario
   */
  async autoSaveFormDraft(inspectionType: string, formData: Record<string, any>): Promise<boolean> {
    try {
      // Solo auto-guardar si hay datos significativos
      const hasSignificantData = Object.values(formData).some(value => 
        value !== null && value !== undefined && value !== ''
      );
      
      if (!hasSignificantData) {
        return false;
      }

      const key = `${STORAGE_KEYS.DYNAMIC_AUTO_SAVE}:${inspectionType}`;
      const dataToSave = {
        ...formData,
        lastAutoSaved: new Date().toISOString(),
        status: 'auto-draft'
      };
      
      await AsyncStorage.setItem(key, JSON.stringify(dataToSave));
      console.log(`🔄 Auto-saved dynamic draft for ${inspectionType}`);
      return true;
    } catch (error) {
      console.error('Error auto-saving dynamic form draft:', error);
      return false;
    }
  }

  /**
   * Guardar formulario dinámico completado
   * @param formData - Datos completos del formulario
   * @param config - Configuración de la inspección
   */
  async saveCompletedForm(
    formData: Record<string, any>, 
    config: InspectionConfig
  ): Promise<string | null> {
    try {
      const formId = this.generateDynamicFormId(config.id);
      const completedForm: FormData = {
        id: formId,
        type: config.id,
        title: config.title,
        formData: formData,
        status: 'completed',
        createdAt: formData.createdAt ? new Date(formData.createdAt) : new Date(),
        updatedAt: new Date(),
        config: config
      };

      // Guardar formulario individual
      const formKey = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:${formId}`;
      await AsyncStorage.setItem(formKey, JSON.stringify(completedForm));

      // Actualizar índice de formularios completados
      await this.updateDynamicCompletedFormsIndex(formId, config.id);

      // Limpiar borradores relacionados
      await this.clearDynamicDrafts(config.id);

      console.log(`✓ Dynamic completed form saved with ID: ${formId}`);
      return formId;
    } catch (error) {
      console.error('Error saving dynamic completed form:', error);
      return null;
    }
  }

  /**
   * Obtener formulario dinámico completado por ID
   */
  async getDynamicCompletedForm(formId: string): Promise<FormData | null> {
    try {
      const key = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:${formId}`;
      const formData = await AsyncStorage.getItem(key);
      
      if (formData) {
        return JSON.parse(formData);
      }
      
      return null;
    } catch (error) {
      console.error('Error loading dynamic completed form:', error);
      return null;
    }
  }

  /**
   * Obtener lista de formularios dinámicos completados
   */
  async getDynamicCompletedForms(): Promise<FormData[]> {
    try {
      const indexKey = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:index`;
      const indexData = await AsyncStorage.getItem(indexKey);
      
      if (!indexData) {
        return [];
      }

      const formIds: string[] = JSON.parse(indexData);
      const forms: FormData[] = [];

      for (const formId of formIds) {
        const form = await this.getDynamicCompletedForm(formId);
        if (form) {
          forms.push(form);
        }
      }

      return forms.sort((a, b) => 
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
    } catch (error) {
      console.error('Error loading dynamic completed forms:', error);
      return [];
    }
  }

  /**
   * Limpiar borradores dinámicos de un tipo de inspección
   */
  async clearDynamicDrafts(inspectionType: string): Promise<void> {
    try {
      const draftKey = `${STORAGE_KEYS.DYNAMIC_DRAFTS}:${inspectionType}`;
      const autoSaveKey = `${STORAGE_KEYS.DYNAMIC_AUTO_SAVE}:${inspectionType}`;
      
      await AsyncStorage.multiRemove([draftKey, autoSaveKey]);
      console.log(`🗑️ Dynamic drafts cleared for ${inspectionType}`);
    } catch (error) {
      console.error('Error clearing dynamic drafts:', error);
    }
  }

  /**
   * Eliminar formulario dinámico completado
   */
  async deleteDynamicCompletedForm(formId: string): Promise<boolean> {
    try {
      const formKey = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:${formId}`;
      await AsyncStorage.removeItem(formKey);
      
      // Actualizar índice
      await this.removeFromDynamicCompletedFormsIndex(formId);
      
      console.log(`🗑️ Dynamic completed form deleted: ${formId}`);
      return true;
    } catch (error) {
      console.error('Error deleting dynamic completed form:', error);
      return false;
    }
  }

  /**
   * Obtener estadísticas combinadas de ambos sistemas
   */
  async getCombinedStorageStats(): Promise<{
    legacy: {
      totalDrafts: number;
      totalCompleted: number;
    };
    dynamic: {
      totalDrafts: number;
      totalCompleted: number;
    };
    storageUsed: string;
  }> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      
      // Estadísticas legacy
      const legacyStats = await this.getFormsStatistics();
      
      // Estadísticas dinámicas
      const dynamicDraftKeys = allKeys.filter(key => key.startsWith(STORAGE_KEYS.DYNAMIC_DRAFTS));
      const dynamicCompletedKeys = allKeys.filter(key => 
        key.startsWith(STORAGE_KEYS.DYNAMIC_COMPLETED) && !key.endsWith(':index')
      );
      
      // Calcular uso de almacenamiento
      const formKeys = allKeys.filter(key => key.startsWith('inspection_') || key.startsWith('dynamic_form_'));
      let totalSize = 0;
      for (const key of formKeys) {
        try {
          const data = await AsyncStorage.getItem(key);
          if (data) {
            totalSize += data.length;
          }
        } catch (error) {
          // Ignorar errores individuales
        }
      }

      return {
        legacy: {
          totalDrafts: legacyStats.drafts,
          totalCompleted: legacyStats.completed,
        },
        dynamic: {
          totalDrafts: dynamicDraftKeys.length,
          totalCompleted: dynamicCompletedKeys.length,
        },
        storageUsed: this.formatBytes(totalSize)
      };
    } catch (error) {
      console.error('Error getting combined storage stats:', error);
      return {
        legacy: { totalDrafts: 0, totalCompleted: 0 },
        dynamic: { totalDrafts: 0, totalCompleted: 0 },
        storageUsed: '0 B'
      };
    }
  }

  // ============================================
  // 🔧 MÉTODOS PRIVADOS PARA MOTOR DINÁMICO
  // ============================================

  private generateDynamicFormId(inspectionType: string): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `DYNAMIC-${inspectionType.toUpperCase()}-${timestamp}-${random}`;
  }

  private async updateDynamicCompletedFormsIndex(formId: string, inspectionType: string): Promise<void> {
    try {
      const indexKey = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:index`;
      const indexData = await AsyncStorage.getItem(indexKey);
      
      let formIds: string[] = indexData ? JSON.parse(indexData) : [];
      
      if (!formIds.includes(formId)) {
        formIds.unshift(formId); // Agregar al inicio
        await AsyncStorage.setItem(indexKey, JSON.stringify(formIds));
      }
    } catch (error) {
      console.error('Error updating dynamic completed forms index:', error);
    }
  }

  private async removeFromDynamicCompletedFormsIndex(formId: string): Promise<void> {
    try {
      const indexKey = `${STORAGE_KEYS.DYNAMIC_COMPLETED}:index`;
      const indexData = await AsyncStorage.getItem(indexKey);
      
      if (indexData) {
        let formIds: string[] = JSON.parse(indexData);
        formIds = formIds.filter(id => id !== formId);
        await AsyncStorage.setItem(indexKey, JSON.stringify(formIds));
      }
    } catch (error) {
      console.error('Error removing from dynamic completed forms index:', error);
    }
  }

  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    
    return `${Math.round(bytes / Math.pow(1024, i) * 100) / 100} ${sizes[i]}`;
  }

  // ============================================
  // 🧹 MÉTODOS DE LIMPIEZA GENERAL
  // ============================================

  /**
   * Limpiar todos los datos (legacy + dinámico)
   */
  async clearAllData(): Promise<boolean> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const allFormKeys = allKeys.filter(key => 
        key.startsWith('inspection_') || key.startsWith('dynamic_form_')
      );
      
      if (allFormKeys.length > 0) {
        await AsyncStorage.multiRemove(allFormKeys);
        console.log(`🗑️ Cleared all form data (${allFormKeys.length} items)`);
      }
      
      return true;
    } catch (error) {
      console.error('Error clearing all form data:', error);
      return false;
    }
  }

  /**
   * Migrar datos legacy al sistema dinámico (si es necesario)
   */
  async migrateLegacyToDynamic(): Promise<boolean> {
    try {
      console.log('🔄 Starting legacy to dynamic migration...');
      // Implementar lógica de migración si es necesario
      // Por ahora, solo mantener ambos sistemas funcionando
      return true;
    } catch (error) {
      console.error('Error during migration:', error);
      return false;
    }
  }
}

export default new FormService();