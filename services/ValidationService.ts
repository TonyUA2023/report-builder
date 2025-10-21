// services/ValidationService.ts

import { FieldConfig } from '../config/inspections/types';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class ValidationService {
  /**
   * Validar un campo individual
   */
  static validateField(field: FieldConfig, value: any): ValidationResult {
    // Validación de campos requeridos
    if (field.required && this.isEmpty(value)) {
      return {
        isValid: false,
        error: `${field.label} is required`
      };
    }

    // Si el campo está vacío y no es requerido, es válido
    if (this.isEmpty(value)) {
      return { isValid: true };
    }

    // Validaciones específicas por tipo de campo
    switch (field.type) {
      case 'text':
      case 'textArea':
        return this.validateText(field, value);
      
      case 'number':
        return this.validateNumber(field, value);
      
      case 'dropdown':
        return this.validateDropdown(field, value);
      
      case 'checkbox':
        return this.validateCheckbox(field, value);
      
      case 'date':
        return this.validateDate(field, value);
      
      case 'photo':
        return this.validatePhoto(field, value);
      
      default:
        return { isValid: true };
    }
  }

  /**
   * Validar campo de texto
   */
  private static validateText(field: FieldConfig, value: string): ValidationResult {
    if (!field.validation) {
      return { isValid: true };
    }

    // Validar longitud mínima
    if (field.validation.min && value.length < field.validation.min) {
      return {
        isValid: false,
        error: `${field.label} must be at least ${field.validation.min} characters`
      };
    }

    // Validar longitud máxima
    if (field.validation.max && value.length > field.validation.max) {
      return {
        isValid: false,
        error: `${field.label} must be no more than ${field.validation.max} characters`
      };
    }

    // Validar patrón
    if (field.validation.pattern) {
      const regex = new RegExp(field.validation.pattern);
      if (!regex.test(value)) {
        return {
          isValid: false,
          error: `${field.label} format is invalid`
        };
      }
    }

    // Validación personalizada
    if (field.validation.custom) {
      const customError = field.validation.custom(value);
      if (customError) {
        return {
          isValid: false,
          error: customError
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Validar campo numérico
   */
  private static validateNumber(field: FieldConfig, value: string | number): ValidationResult {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;

    // Verificar si es un número válido
    if (isNaN(numValue)) {
      return {
        isValid: false,
        error: `${field.label} must be a valid number`
      };
    }

    if (!field.validation) {
      return { isValid: true };
    }

    // Validar valor mínimo
    if (field.validation.min !== undefined && numValue < field.validation.min) {
      return {
        isValid: false,
        error: `${field.label} must be at least ${field.validation.min}`
      };
    }

    // Validar valor máximo
    if (field.validation.max !== undefined && numValue > field.validation.max) {
      return {
        isValid: false,
        error: `${field.label} must be no more than ${field.validation.max}`
      };
    }

    // Validación personalizada
    if (field.validation.custom) {
      const customError = field.validation.custom(numValue);
      if (customError) {
        return {
          isValid: false,
          error: customError
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Validar campo dropdown
   */
  private static validateDropdown(field: FieldConfig, value: string): ValidationResult {
    // Verificar si el valor está en las opciones disponibles
    if (field.options && !field.options.includes(value)) {
      return {
        isValid: false,
        error: `Please select a valid option for ${field.label}`
      };
    }

    return { isValid: true };
  }

  /**
   * Validar campo checkbox
   */
  private static validateCheckbox(field: FieldConfig, value: boolean): ValidationResult {
    // Para checkboxes requeridos, el valor debe ser true
    if (field.required && !value) {
      return {
        isValid: false,
        error: `${field.label} must be checked`
      };
    }

    return { isValid: true };
  }

  /**
   * Validar campo de fecha
   */
  private static validateDate(field: FieldConfig, value: string): ValidationResult {
    const date = new Date(value);

    // Verificar si es una fecha válida
    if (isNaN(date.getTime())) {
      return {
        isValid: false,
        error: `${field.label} must be a valid date`
      };
    }

    // Validaciones adicionales para fechas
    if (field.validation?.custom) {
      const customError = field.validation.custom(date);
      if (customError) {
        return {
          isValid: false,
          error: customError
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Validar campo de foto
   */
  private static validatePhoto(field: FieldConfig, value: string | null): ValidationResult {
    // Si es requerido y no hay foto
    if (field.required && !value) {
      return {
        isValid: false,
        error: `${field.label} is required`
      };
    }

    // Verificar formato de imagen si hay valor
    if (value && !this.isValidImageUri(value)) {
      return {
        isValid: false,
        error: `${field.label} must be a valid image`
      };
    }

    return { isValid: true };
  }

  /**
   * Verificar si un valor está vacío
   */
  private static isEmpty(value: any): boolean {
    return value === null || 
           value === undefined || 
           value === '' || 
           (Array.isArray(value) && value.length === 0);
  }

  /**
   * Verificar si una URI es una imagen válida
   */
  private static isValidImageUri(uri: string): boolean {
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'];
    const lowercaseUri = uri.toLowerCase();
    
    return validExtensions.some(ext => lowercaseUri.includes(ext)) ||
           uri.startsWith('file://') ||
           uri.startsWith('content://') ||
           uri.startsWith('data:image/');
  }

  /**
   * Validar formulario completo
   */
  static validateForm(
    fields: FieldConfig[], 
    formData: Record<string, any>,
    shouldValidateField: (field: FieldConfig) => boolean = () => true
  ): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};
    let isValid = true;

    fields.forEach(field => {
      if (shouldValidateField(field)) {
        const fieldValue = formData[field.id];
        const validation = this.validateField(field, fieldValue);
        
        if (!validation.isValid && validation.error) {
          errors[field.id] = validation.error;
          isValid = false;
        }
      }
    });

    return { isValid, errors };
  }

  /**
   * Validaciones personalizadas comunes
   */
  static commonValidators = {
    /**
     * Validador de email
     */
    email: (value: string): string | null => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value) ? null : 'Please enter a valid email address';
    },

    /**
     * Validador de teléfono
     */
    phone: (value: string): string | null => {
      const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
      return phoneRegex.test(value) ? null : 'Please enter a valid phone number';
    },

    /**
     * Validador de URL
     */
    url: (value: string): string | null => {
      try {
        new URL(value);
        return null;
      } catch {
        return 'Please enter a valid URL';
      }
    },

    /**
     * Validador de fecha no futura
     */
    pastDate: (value: Date): string | null => {
      const today = new Date();
      today.setHours(23, 59, 59, 999); // Final del día
      
      return value <= today ? null : 'Date cannot be in the future';
    },

    /**
     * Validador de fecha no pasada
     */
    futureDate: (value: Date): string | null => {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Inicio del día
      
      return value >= today ? null : 'Date cannot be in the past';
    },

    /**
     * Validador de rango de edad
     */
    ageRange: (min: number, max: number) => (value: Date): string | null => {
      const today = new Date();
      const age = today.getFullYear() - value.getFullYear();
      const monthDiff = today.getMonth() - value.getMonth();
      
      const actualAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < value.getDate()) 
        ? age - 1 
        : age;
      
      if (actualAge < min || actualAge > max) {
        return `Age must be between ${min} and ${max} years`;
      }
      
      return null;
    },

    /**
     * Validador de código postal
     */
    zipCode: (value: string): string | null => {
      const zipRegex = /^\d{5}(-\d{4})?$/;
      return zipRegex.test(value) ? null : 'Please enter a valid ZIP code (12345 or 12345-6789)';
    },

    /**
     * Validador de dimensiones mínimas para fotos
     */
    minimumDimensions: (minWidth: number, minHeight: number) => 
      async (imageUri: string): Promise<string | null> => {
        return new Promise((resolve) => {
          const image = new Image();
          image.onload = () => {
            if (image.width < minWidth || image.height < minHeight) {
              resolve(`Image must be at least ${minWidth}x${minHeight} pixels`);
            } else {
              resolve(null);
            }
          };
          image.onerror = () => resolve('Invalid image file');
          image.src = imageUri;
        });
      },

    /**
     * Validador de tamaño máximo de archivo
     */
    maxFileSize: (maxSizeMB: number) => (fileUri: string): string | null => {
      // Esta validación sería implementada dependiendo de cómo se maneja el tamaño de archivos
      // En React Native, necesitarías usar una librería como react-native-fs
      return null; // Placeholder
    }
  };

  /**
   * Crear validaciones combinadas
   */
  static combineValidators(...validators: Array<(value: any) => string | null>) {
    return (value: any): string | null => {
      for (const validator of validators) {
        const error = validator(value);
        if (error) return error;
      }
      return null;
    };
  }

  /**
   * Validación condicional
   */
  static conditionalValidator(
    condition: (formData: Record<string, any>) => boolean,
    validator: (value: any) => string | null,
    formData: Record<string, any>
  ) {
    return (value: any): string | null => {
      if (condition(formData)) {
        return validator(value);
      }
      return null;
    };
  }
}