import { GeneralInfoData } from '../components/forms/GeneralInformation';

const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
};

const formatTemperature = (temp: string, isFahrenheit: boolean): string => {
  if (!temp) return '';
  return `${temp}° ${isFahrenheit ? 'F' : 'C'}`;
};

// Mapeo actualizado con los nombres EXACTOS de los campos del PDF
export function formatDataForPDF(data: GeneralInfoData): Record<string, string> {
  // Construir la dirección completa
  const fullAddress = [
    data.projectData.address?.trim(),
    data.projectData.borough?.trim(),
    data.projectData.state?.trim(),
    data.projectData.zip?.trim()
  ].filter(Boolean).join(', ');

  return {
    // === CAMPOS DE TEXTO ===
    
    // Proyecto - hay dos campos relacionados
    'DeptProject': fullAddress,
    'PROJECT DATA': fullAddress, // Campo duplicado con el mismo contenido
    
    // Información del sitio
    'SITE INFORMATION': data.siteInformation?.trim() || '',
    'DeptInformation': data.siteInformation?.trim() || '', // Campo duplicado
    
    // Contratista - hay dos campos con nombres diferentes
    'CONTRACTOR': data.contractor?.trim() || '',
    'DeptContractor': data.contractor?.trim() || '', // Campo duplicado
    
    // Fechas
    'Date': formatDate(data.date),
    'DateIssuance': formatDate(data.dateOfIssuance),
    
    // Temperatura
    'Temp': data.temperature ? formatTemperature(data.temperature, data.fahrenheit) : '',
    
    // Inspección
    'InspectionItem': data.inspectionItem?.trim() || '',
    'StructuralElement': data.structuralElement?.trim() || '',
    'ReportNumber': data.specialInspectionReference?.trim() || '',
    
    // Notas - se manejará por separado en fillNotes
    'Notes': '', // Se maneja en fillNotes con generateNotesContent
  };
}

export function getCheckboxStates(data: GeneralInfoData): Record<string, boolean> {
  return {
    // IMPORTANTE: El primer checkbox es minúscula
    'box1': !!data.deviationsFromPlans,
    'Box2': !!data.unexpectedSoil,
    'Box3': !!data.improperCompaction,
    'Box4': !!data.rebarPlacementIssues,
    'Box5': !!data.shearKeyIssues,
    'Box6': !!data.unsafeConditions,
  };
}

// Nueva función para manejar los campos dropdown
export function getDropdownValues(data: GeneralInfoData): Record<string, string> {
  return {
    // Tiempos - deben coincidir exactamente con las opciones del PDF
    'Time1': data.timeOfArrival || '', // Formato: "8:00 am", "9:00 am", etc.
    'Time2': data.timeOfDeparture || '', // Formato: "9:00 am", "10:00 am", etc.
    
    // Clima - debe ser exactamente uno de: Cloudy, Fair, Rainy, Sunny
    'Weather': data.weather || '',
    
    // DepartmentName - este es más complejo, parece ser una dirección predefinida
    'DepartmentName': '', 
  };
}

// Función mejorada para generar el contenido de Notes
export function generateNotesContent(
  data: GeneralInfoData, 
  additionalNotes?: string
): string {
  const notes: string[] = [];
  
  // 1. Primero agregamos las notas adicionales (que incluyen Scope y Secant Piles)
  if (additionalNotes && additionalNotes.trim()) {
    notes.push(additionalNotes.trim());
  }
  
  // 2. Agregar separador si hay contenido previo
  if (notes.length > 0) {
    notes.push(''); // Línea vacía
    notes.push('---'); // Separador visual
    notes.push(''); // Línea vacía
  }
  
  // 3. Agregar información adicional del formulario general
  notes.push('ADDITIONAL INFORMATION:');
  
  if (data.specialInspectionAgency) {
    notes.push(`Special Inspection Agency: ${data.specialInspectionAgency}`);
  }
  
  if (data.structureArea) {
    notes.push(`Structure/Area: ${data.structureArea}`);
  }
  
  // 4. Agregar observaciones de los checkboxes marcados
  const observations: string[] = [];
  
  if (data.deviationsFromPlans) {
    observations.push('Deviations from approved plans observed');
  }
  if (data.unexpectedSoil) {
    observations.push('Unexpected soil conditions encountered');
  }
  if (data.improperCompaction) {
    observations.push('Improper compaction detected');
  }
  if (data.rebarPlacementIssues) {
    observations.push('Rebar placement issues identified');
  }
  if (data.shearKeyIssues) {
    observations.push('Shear key issues found');
  }
  if (data.unsafeConditions) {
    observations.push('Unsafe conditions observed');
  }
  
  if (observations.length > 0) {
    notes.push('');
    notes.push('OBSERVATIONS:');
    observations.forEach(obs => notes.push(`• ${obs}`));
  }
  
  // Unir todas las notas con saltos de línea
  return notes.join('\n');
}