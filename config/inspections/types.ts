// config/inspections/types.ts - ENHANCED VERSION V2 WITH REPEATABLE SUBSECTIONS

/**
 * Configuración de un campo individual del formulario
 */
export interface FieldConfig {
  /** Identificador único del campo */
  id: string;
  
  /** Tipo de campo que determina cómo se renderiza */
  type: 'text' | 'number' | 'dropdown' | 'checkbox' | 'date' | 'photo' | 'textArea' | 'photoReport' | 'sectionToggle' | 'repeatableGroup' | 'repeatableSubsection';
  
  /** Etiqueta visible del campo */
  label: string;
  
  /** Texto de placeholder para campos de entrada */
  placeholder?: string;
  
  /** Si el campo es obligatorio */
  required?: boolean;
  
  /** Opciones para campos dropdown */
  options?: string[];
  
  /** Reglas de validación */
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    custom?: (value: any) => string | null;
  };
  
  /** Dependencias de otros campos para mostrar/ocultar */
  dependencies?: {
    field: string;
    value: any;
    action: 'show' | 'hide' | 'enable' | 'disable';
  }[];
  
  /** Descripción del campo (usado en fotos y sectionToggle) */
  description?: string;
  
  /** Texto de ayuda adicional */
  helperText?: string;
  
  /** Si el campo debe auto-guardarse */
  autoSave?: boolean;
  
  /** Para sectionToggle: ID de la sección que controla */
  targetSection?: string;

  // 🆕 PROPIEDADES PARA CAMPOS REPETIBLES
  /** Para repeatableGroup: Template de campos que se repiten */
  fieldTemplate?: FieldConfig[];
  
  /** Para repeatableGroup: Texto del botón para agregar items */
  addButtonText?: string;
  
  /** Para repeatableGroup: Número mínimo de items */
  minItems?: number;
  
  /** Para repeatableGroup: Número máximo de items */
  maxItems?: number;
  
  /** Para repeatableGroup: Si debe expandir automáticamente con el primer item */
  autoExpand?: boolean;

  // 🆕 NUEVAS PROPIEDADES PARA SUBSECCIONES REPETIBLES
  /** Para repeatableSubsection: Array de subsecciones configurables */
  subsections?: RepeatableSubsectionConfig[];
}

/**
 * 🆕 NUEVA INTERFACE: Configuración de una subsección repetible
 */
export interface RepeatableSubsectionConfig {
  /** Identificador único de la subsección */
  id: string;
  
  /** Título de la subsección */
  title: string;
  
  /** Si la subsección está habilitada inicialmente */
  initiallyEnabled?: boolean;
  
  /** Campos dentro de esta subsección */
  fields: FieldConfig[];
  
  /** Template para generar narrativa específica de esta subsección */
  narrativeTemplate?: (data: Record<string, any>) => string;
  
  /** Descripción de la subsección */
  description?: string;
  
  /** Mensaje de advertencia al habilitar */
  enableWarning?: string;
  
  /** Mensaje de advertencia al deshabilitar */
  disableWarning?: string;
}

/**
 * Configuración de una sección del formulario
 */
export interface SectionConfig {
  /** Identificador único de la sección */
  id: string;
  
  /** Título de la sección */
  title: string;
  
  /** Nombre del icono */
  icon: string;
  
  /** Tipo de librería de iconos */
  iconType?: 'ion' | 'material' | 'fa5';
  
  /** Array de campos en esta sección */
  fields: FieldConfig[];
  
  /** Template para generar texto narrativo */
  narrativeTemplate?: string | ((data: Record<string, any>) => string);
  
  /** Si la sección puede ser habilitada/deshabilitada por el usuario */
  isConditional?: boolean;
  
  /** Estado inicial de habilitación (por defecto true si no se especifica) */
  initiallyEnabled?: boolean;
  
  /** Mensaje de confirmación al deshabilitar (opcional) */
  disableWarning?: string;
  
  /** Mensaje de confirmación al habilitar (opcional) */
  enableWarning?: string;
}

/**
 * Configuración completa de una inspección
 */
export interface InspectionConfig {
  /** Identificador único de la inspección */
  id: string;
  
  /** Título principal de la inspección */
  title: string;
  
  /** Subtítulo opcional */
  subtitle?: string;
  
  /** Item de inspección por defecto */
  defaultInspectionItem?: string;
  
  /** Array de secciones del formulario */
  sections: SectionConfig[];
  
  /** Template PDF a utilizar */
  pdfTemplate?: string;
  
  /** Mapeo de campos de foto a IDs del PDF */
  photoMappings?: Record<string, string>;
}

// 🆕 INTERFACES PARA CAMPOS REPETIBLES (MANTENIDAS)

/**
 * Estructura de datos para un item repetible
 */
export interface RepeatableItem {
  /** ID único del item dentro del grupo */
  id: string;
  
  /** Índice del item en el array */
  index: number;
  
  /** Datos del item */
  data: Record<string, any>;
  
  /** Si el item está expandido (mostrando campos) */
  expanded?: boolean;
  
  /** Título personalizado del item */
  title?: string;
}

/**
 * Estructura de datos para un grupo repetible
 */
export interface RepeatableGroupData {
  /** ID del grupo */
  groupId: string;
  
  /** Array de items en el grupo */
  items: RepeatableItem[];
  
  /** Índice del siguiente item a crear */
  nextIndex: number;
  
  /** Si el grupo está en modo de edición */
  editMode?: boolean;
}

/**
 * 🆕 NUEVA INTERFACE: Estructura de datos para subsecciones repetibles
 */
export interface RepeatableSubsectionData {
  /** ID de las subsecciones */
  subsectionId: string;
  
  /** Estados de habilitación de cada subsección */
  enabledSubsections: Record<string, boolean>;
  
  /** Datos de cada subsección */
  subsectionData: Record<string, any>;
  
  /** Metadatos de configuración */
  metadata?: {
    totalSubsections: number;
    activeSubsections: number;
    lastModified: Date;
  };
}

/**
 * Props para el componente de campo repetible
 */
export interface RepeatableFieldProps {
  field: FieldConfig;
  value: RepeatableGroupData;
  error?: string;
  onValueChange: (value: RepeatableGroupData) => void;
  formData: Record<string, any>;
}

/**
 * 🆕 NUEVA INTERFACE: Props para el componente de subsección repetible
 */
export interface RepeatableSubsectionProps {
  field: FieldConfig;
  value: RepeatableSubsectionData;
  error?: string;
  onValueChange: (value: RepeatableSubsectionData) => void;
  formData: Record<string, any>;
}

/**
 * Datos de un formulario guardado (actualizado)
 */
export interface FormData {
  /** ID único del formulario */
  id: string;
  
  /** Tipo de inspección */
  type: string;
  
  /** Título del formulario */
  title: string;
  
  /** Datos del formulario (incluyendo campos repetibles y subsecciones) */
  formData: Record<string, any>;
  
  /** Estado del formulario */
  status: 'draft' | 'completed';
  
  /** Fecha de creación */
  createdAt?: Date;
  
  /** Fecha de última actualización */
  updatedAt: Date;
  
  /** Configuración utilizada */
  config: InspectionConfig;
  
  /** Metadata de campos repetibles */
  repeatableGroups?: Record<string, RepeatableGroupData>;
  
  /** 🆕 Metadata de subsecciones repetibles */
  repeatableSubsections?: Record<string, RepeatableSubsectionData>;
}

/**
 * Resultado de validación de un campo
 */
export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Props para componentes de campo
 */
export interface FieldComponentProps<T = any> {
  field: FieldConfig;
  value: T;
  error?: string;
  onValueChange: (value: T) => void;
  formData?: Record<string, any>;
}

/**
 * Estados de carga del formulario
 */
export interface FormState {
  isLoading: boolean;
  isSaving: boolean;
  isValid: boolean;
  currentSection: number;
  formData: Record<string, any>;
  errors: Record<string, string>;
  
  /** Estado de grupos repetibles */
  repeatableGroups?: Record<string, RepeatableGroupData>;
  
  /** 🆕 Estado de subsecciones repetibles */
  repeatableSubsections?: Record<string, RepeatableSubsectionData>;
}

/**
 * Estadísticas del formulario (actualizado)
 */
export interface FormStats {
  totalFields: number;
  filledFields: number;
  totalPhotos: number;
  capturedPhotos: number;
  completionPercentage: number;
  photoCompletionPercentage: number;
  
  /** Estadísticas de campos repetibles */
  repeatableItems?: number;
  filledRepeatableItems?: number;
  
  /** 🆕 Estadísticas de subsecciones repetibles */
  totalSubsections?: number;
  activeSubsections?: number;
  subsectionCompletionPercentage?: number;
}

/**
 * 🆕 NUEVA INTERFACE: Utilidades para validación de subsecciones
 */
export interface SubsectionValidationResult {
  isValid: boolean;
  subsectionId: string;
  errors: string[];
  warnings: string[];
  completionPercentage: number;
}

/**
 * 🆕 NUEVA INTERFACE: Contexto de renderizado para subsecciones
 */
export interface SubsectionRenderContext {
  parentSectionId: string;
  subsectionConfig: RepeatableSubsectionConfig;
  isEnabled: boolean;
  data: Record<string, any>;
  onToggle: (enabled: boolean) => void;
  onDataChange: (data: Record<string, any>) => void;
}