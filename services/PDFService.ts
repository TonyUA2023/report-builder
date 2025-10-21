import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { PDFDocument, PDFForm, PDFPage, rgb } from 'pdf-lib';

// ============================================
// CONFIGURACIÓN CORREGIDA - POSICIONES Y ESPACIADO MEJORADOS
// ============================================

// Dimensiones de página A4 en puntos
const PAGE_CONFIG = {
  WIDTH: 595,
  HEIGHT: 842,
};

// 🔥 POSICIONES CORREGIDAS - Imágenes subidas más arriba para evitar tapar el logo
const PHOTO_POSITIONS = {
  // 📝 FILA 1: Descripciones mantenidas
  description1: { x0: 44.18, y0: 720, x1: 291.60, y1: 745 },
  description2: { x0: 301.79, y0: 720, x1: 549.21, y1: 745 },
  
  // 📝 FILA 1: Imágenes subidas 30 puntos más arriba
  image1: { x0: 44.30, y0: 420, x1: 291.69, y1: 718 },  // Subido de 390 a 420
  image2: { x0: 303.69, y0: 420, x1: 551.08, y1: 718 }, // Subido de 390 a 420
  
  // 📝 FILA 2: Descripciones subidas para mantener proporción
  description3: { x0: 44.18, y0: 390, x1: 291.60, y1: 415 },  // Subido de 360 a 390
  description4: { x0: 301.79, y0: 390, x1: 549.21, y1: 415 }, // Subido de 360 a 390
  
  // 📝 FILA 2: Imágenes subidas significativamente para evitar el logo
  image3: { x0: 44.30, y0: 95, x1: 291.69, y1: 388 },   // Subido de 45/358 a 95/388
  image4: { x0: 303.69, y0: 95, x1: 551.08, y1: 388 },  // Subido de 45/358 a 95/388
};

// ESTILOS MEJORADOS - FONDO ROSADO ADAPTATIVO Y MEJOR TIPOGRAFÍA
const STYLES = {
  TITLE_FONT_SIZE: 10,
  VALUE_FONT_SIZE: 9,
  LINE_HEIGHT: 14, // Más espacio entre líneas
  DESCRIPTION_BG_COLOR: rgb(0.97, 0.94, 0.96), // Fondo rosado claro
  TEXT_COLOR: rgb(0.2, 0.2, 0.2),
  VALUE_COLOR: rgb(0.3, 0.3, 0.3),
  PADDING_X: 6, // Padding horizontal
  PADDING_Y: 4, // Padding vertical
  MIN_BOX_HEIGHT: 25, // Altura mínima para el recuadro
};

// Interfaces adaptadas para motor dinámico
interface DynamicPhotoItem {
  id: string;
  uri: string | null;
  title: string;
  value?: string;
}

interface DynamicGeneralInfo {
  departmentName?: string;
  dateOfIssuance?: string;
  numeroDeReporte?: string;
  projectData?: string;
  siteInformation?: string;
  contractor?: string;
  date?: string;
  timeOfArrival?: string;
  timeOfDeparture?: string;
  weather?: string;
  temperature?: string;
  inspectionItem?: string;
  structuralElement?: string;
  checkbox1?: boolean;
  checkbox2?: boolean;
  checkbox3?: boolean;
  checkbox4?: boolean;
  checkbox5?: boolean;
  notes?: string;
  [key: string]: any;
}

class PDFGeneratorService {
  private templatePath: string = '';
  // 🆕 NUEVA PROPIEDAD: Template limpio guardado como bytes
  private cleanTemplateBytes: Uint8Array | null = null;

  /**
   * Inicializa el servicio cargando el template PDF
   */
  async initialize() {
    try {
      const possiblePaths = [
        require('../assets/pdf-templates/inspection-template.pdf')
      ];

      let asset = null;
      let lastError = null;

      for (const path of possiblePaths) {
        try {
          asset = Asset.fromModule(path);
          break;
        } catch (error) {
          lastError = error;
          console.warn(`PDF template not found at path, trying next...`);
        }
      }

      if (!asset) {
        throw new Error(`PDF template not found in any location. Last error: ${lastError?.message}`);
      }

      await asset.downloadAsync();
      this.templatePath = asset.localUri || asset.uri;
      console.log('✅ PDF template loaded successfully');
      console.log('✅ Template path:', this.templatePath);
    } catch (error) {
      console.error('Error loading PDF template:', error);
      throw error;
    }
  }

  /**
   * 🆕 NUEVO MÉTODO: Guarda template limpio antes de modificaciones
   */
  private async saveCleanTemplate(pdfDoc: PDFDocument) {
    if (this.cleanTemplateBytes) {
      console.log('💾 Clean template already saved, reusing...');
      return; // Ya guardado
    }
    
    try {
      console.log('💾 Saving clean template for future page duplications...');
      
      // Crear documento temporal solo con las primeras 2 páginas originales
      const cleanDoc = await PDFDocument.create();
      const originalPages = pdfDoc.getPages();
      
      if (originalPages.length < 2) {
        throw new Error('Template must have at least 2 pages to save clean version');
      }
      
      // Copiar páginas 1 y 2 originales (sin modificaciones)
      const [cleanPage1, cleanPage2] = await cleanDoc.copyPages(pdfDoc, [0, 1]);
      cleanDoc.addPage(cleanPage1);
      cleanDoc.addPage(cleanPage2);
      
      // Guardar bytes del template limpio
      this.cleanTemplateBytes = await cleanDoc.save();
      console.log('✅ Clean template saved successfully - ready for page duplication');
      
    } catch (error) {
      console.error('❌ Error saving clean template:', error);
      throw new Error(`Failed to save clean template: ${error.message}`);
    }
  }

  /**
   * 🔄 MÉTODO COMPLETAMENTE REESCRITO: Usa template limpio para duplicación
   */
  private async duplicateTemplatePage(
    pdfDoc: PDFDocument,
    templatePage: PDFPage,
    newPageNumber: number
  ): Promise<PDFPage> {
    try {
      console.log(`📄 Starting duplication of CLEAN template for page ${newPageNumber}...`);
      
      if (!this.cleanTemplateBytes) {
        throw new Error('Clean template not available - must call saveCleanTemplate first');
      }
      
      // 🆕 CARGAR TEMPLATE LIMPIO DESDE BYTES GUARDADOS
      const cleanDoc = await PDFDocument.load(this.cleanTemplateBytes);
      const cleanPages = cleanDoc.getPages();
      
      if (cleanPages.length < 2) {
        throw new Error('Clean template must have at least 2 pages');
      }
      
      // Copiar SOLO la página 2 limpia (índice 1) - SIN CONTENIDO DINÁMICO
      const [cleanPage2] = await pdfDoc.copyPages(cleanDoc, [1]);
      const newPage = pdfDoc.addPage(cleanPage2);
      
      console.log(`✅ Successfully duplicated CLEAN template as page ${newPageNumber}`);
      console.log(`📊 New page dimensions: ${newPage.getWidth()}x${newPage.getHeight()}`);
      
      return newPage;
      
    } catch (error) {
      console.error('❌ Error duplicating clean template, trying fallback method:', error);
      
      try {
        return await this.duplicateTemplatePageFallback(pdfDoc, templatePage, newPageNumber);
      } catch (fallbackError) {
        console.error('❌ Fallback duplication also failed:', fallbackError);
        console.warn('⚠️ Using basic page creation as last resort');
        const newPage = pdfDoc.addPage([PAGE_CONFIG.WIDTH, PAGE_CONFIG.HEIGHT]);
        this.addBasicPageFormat(newPage, newPageNumber);
        return newPage;
      }
    }
  }

  /**
   * 🔄 MÉTODO MEJORADO: Duplicación manual de página si copyPages falla
   */
  private async duplicateTemplatePageFallback(
    pdfDoc: PDFDocument,
    templatePage: PDFPage,
    newPageNumber: number
  ): Promise<PDFPage> {
    console.log(`🔄 Using fallback method to duplicate template page...`);
    
    const { width, height } = templatePage.getSize();
    const newPage = pdfDoc.addPage([width, height]);
    
    try {
      // Intentar usar el template limpio si está disponible
      if (this.cleanTemplateBytes) {
        const cleanDoc = await PDFDocument.load(this.cleanTemplateBytes);
        const tempPdfBytes = await cleanDoc.save();
        const embeddedPdf = await pdfDoc.embedPdf(tempPdfBytes, [1]); // Página 2 (índice 1)
        
        newPage.drawPage(embeddedPdf[0], {
          x: 0,
          y: 0,
          width: width,
          height: height,
        });
        
        console.log(`✅ Successfully duplicated template content using clean template embed method`);
      } else {
        throw new Error('Clean template not available for fallback');
      }
    } catch (embedError) {
      console.warn('⚠️ Could not embed clean template content, adding basic format:', embedError);
      this.addBasicPageFormat(newPage, newPageNumber);
    }
    
    return newPage;
  }

  /**
   * Genera PDF desde motor dinámico
   */
  async generateDynamicPDF(
    formData: Record<string, any>,
    config: { title: string; id: string },
    narrativeText?: string,
    outputFileName?: string
  ): Promise<string> {
    try {
      console.log('🎯 Starting dynamic PDF generation...');
      console.log('📊 Form data keys:', Object.keys(formData));
      
      if (!this.templatePath) {
        await this.initialize();
      }

      const templateBytes = await FileSystem.readAsStringAsync(this.templatePath, {
        encoding: FileSystem.EncodingType.Base64,
      });
      const pdfDoc = await PDFDocument.load(templateBytes);
      const form = pdfDoc.getForm();

      const generalInfo = this.mapDynamicToGeneralInfo(formData);

      await this.fillDynamicFormFields(form, generalInfo, formData);
      await this.fillDynamicNotes(form, generalInfo, narrativeText, config);

      // 🔥 EXTRACCIÓN MEJORADA: Sin restricción de datos, incluye todas las fotos
      const photos = this.extractPhotosFromFormData(formData);
      const uniquePhotos = this.removeDuplicatePhotos(photos);
      
      if (uniquePhotos.length > 0) {
        await this.embedDynamicPhotos(pdfDoc, uniquePhotos, formData);
      }

      const pdfBytes = await pdfDoc.save();
      const pdfBase64 = this.uint8ArrayToBase64(pdfBytes);

      const fileName = outputFileName || `${config.id}_${Date.now()}.pdf`;
      const outputPath = `${FileSystem.documentDirectory}${fileName}`;

      await FileSystem.writeAsStringAsync(outputPath, pdfBase64, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // 🆕 LIMPIAR RECURSOS AL FINAL
      this.cleanupResources();

      console.log('✅ Dynamic PDF generated successfully:', fileName);
      return outputPath;

    } catch (error) {
      // 🆕 LIMPIAR RECURSOS EN CASO DE ERROR
      this.cleanupResources();
      console.error('❌ Error generating dynamic PDF:', error);
      throw error;
    }
  }

  /**
   * 🆕 Elimina fotos duplicadas basándose en URI y contenido
   */
  private removeDuplicatePhotos(photos: DynamicPhotoItem[]): DynamicPhotoItem[] {
    const seen = new Map<string, DynamicPhotoItem>();
    const uniquePhotos: DynamicPhotoItem[] = [];

    photos.forEach(photo => {
      if (!photo.uri || photo.uri.trim() === '') {
        return; // Saltar fotos sin URI válido
      }

      // Usar URI como clave única principal
      const key = photo.uri;
      
      if (!seen.has(key)) {
        seen.set(key, photo);
        uniquePhotos.push(photo);
        console.log(`✅ Added unique photo: ${photo.id} - ${photo.title}`);
      } else {
        console.log(`⚠️ Duplicate photo skipped: ${photo.id} (same URI as ${seen.get(key)?.id})`);
      }
    });

    console.log(`📸 Filtered ${photos.length} photos down to ${uniquePhotos.length} unique photos`);
    return uniquePhotos;
  }

  /**
   * Mapea datos dinámicos a formato GeneralInfo esperado
   */
  private mapDynamicToGeneralInfo(formData: Record<string, any>): DynamicGeneralInfo {
    const formatDate = (dateString: string): string => {
      if (!dateString) return '';
      if (dateString.includes('/')) {
        // Already in d/m/yyyy format
        const [day, month, year] = dateString.split('/').map(Number);
        return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
      }
      // Handle other formats (e.g., ISO) as fallback
      const date = new Date(dateString);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    return {
      departmentName: formData.departmentName || '',
      dateOfIssuance: formatDate(formData.dateOfIssuance || ''),
      numeroDeReporte: formData.numeroDeReporte || '',
      projectData: formData.projectData || '',
      siteInformation: formData.siteInformation || '',
      contractor: formData.contractor || '',
      date: formatDate(formData.date || new Date().toISOString()),
      timeOfArrival: formData.timeOfArrival || '',
      timeOfDeparture: formData.timeOfDeparture || '',
      weather: formData.weather || '',
      temperature: formData.temperature || '',
      inspectionItem: formData.inspectionItem || '',
      structuralElement: formData.structuralElement || '',
      checkbox1: formData.checkbox1 || false,
      checkbox2: formData.checkbox2 || false,
      checkbox3: formData.checkbox3 || false,
      checkbox4: formData.checkbox4 || false,
      checkbox5: formData.checkbox5 || false,
    };
  }

  /**
   * Llena campos del formulario PDF con datos dinámicos
   */
  private async fillDynamicFormFields(
    form: PDFForm, 
    generalInfo: DynamicGeneralInfo,
    formData: Record<string, any>
  ) {
    const fieldMappings: Record<string, any> = {
      'departmentName': generalInfo.departmentName,
      'DateIssuance': generalInfo.dateOfIssuance,
      'ReportNumber': generalInfo.numeroDeReporte,
      'DeptProject': generalInfo.projectData,
      'DeptInformation': generalInfo.siteInformation,
      'DeptContractor': generalInfo.contractor,
      'Date': generalInfo.date,
      'Time1': generalInfo.timeOfArrival,
      'Time2': generalInfo.timeOfDeparture,
      'Weather': generalInfo.weather,
      'Temp': generalInfo.temperature,
      'InspectionItem': generalInfo.inspectionItem,
      'StructuralElement': generalInfo.structuralElement,
      'RevFooter': formData.revision || '',
      'inspectorFooter': formData.inspectorFooter || '',
      'supervisorFooter': formData.supervisorFooter || '',
      'DateFooter': formData.date || '',
    };

    for (const [fieldName, value] of Object.entries(fieldMappings)) {
      try {
        const field = form.getTextField(fieldName);
        if (field && value) {
          field.setText(String(value));
          console.log(`✅ Filled field ${fieldName}: ${value}`);
        }
      } catch (error) {
        console.warn(`Field ${fieldName} not found in PDF form`);
      }
    }

    const dropdownMappings: Record<string, any> = {
      'Weather': generalInfo.weather,
      'Time1': generalInfo.timeOfArrival,
      'Time2': generalInfo.timeOfDeparture,
    };

    for (const [fieldName, value] of Object.entries(dropdownMappings)) {
      if (!value) continue;
      
      try {
        const dropdown = form.getDropdown(fieldName);
        if (dropdown) {
          const options = dropdown.getOptions();
          if (options.includes(String(value))) {
            dropdown.select(String(value));
            console.log(`✅ Selected dropdown ${fieldName}: ${value}`);
          }
        }
      } catch (error) {
        console.warn(`Dropdown ${fieldName} not found or error:`, error);
      }
    }

    const checkboxMappings: Record<string, boolean> = {
      'box1': generalInfo.checkbox1 || false,
      'box2': generalInfo.checkbox2 || false,
      'box4': generalInfo.checkbox3 || false,
      'box5': generalInfo.checkbox4 || false,
      'box6': generalInfo.checkbox5 || false,
    };

    for (const [fieldName, isChecked] of Object.entries(checkboxMappings)) {
      try {
        const checkbox = form.getCheckBox(fieldName);
        if (checkbox) {
          if (isChecked) {
            checkbox.check();
          } else {
            checkbox.uncheck();
          }
          console.log(`✅ Set checkbox ${fieldName}: ${isChecked}`);
        }
      } catch (error) {
        console.warn(`Checkbox ${fieldName} not found in PDF form`);
      }
    }
  }

  /**
   * Llena campo de notas con narrativa dinámica
   */
  private async fillDynamicNotes(
    form: PDFForm, 
    generalInfo: DynamicGeneralInfo, 
    narrativeText?: string,
    config?: { title: string; id: string }
  ) {
    try {
      const notesField = form.getTextField('Notes');
      if (notesField && narrativeText) {
        notesField.setText(narrativeText);
        console.log('✅ Notes field filled successfully with narrative text');
      } else if (!notesField) {
        console.warn('⚠️ Notes field not found in PDF template');
      }
    } catch (error) {
      console.error('Error filling notes field:', error);
    }
  }

  /**
   * 🔥 MEJORADO: Extrae TODAS las fotos SIN RESTRICCIONES de datos
   * Incluye fotos aunque no tengan valores asociados
   */
  private extractPhotosFromFormData(formData: Record<string, any>): DynamicPhotoItem[] {
    const photos: DynamicPhotoItem[] = [];
    const processedUris = new Set<string>(); // Para evitar URIs duplicados
    
    console.log('🔍 Starting comprehensive photo extraction...');
    
    // 🆕 Patrón 1: Campos que terminan en '_photo' - SIN RESTRICCIÓN DE VALOR
    Object.entries(formData).forEach(([key, value]) => {
      if (key.endsWith('_photo') && value && typeof value === 'string' && value.startsWith('file://')) {
        const fieldId = key.replace('_photo', '');
        
        // ✅ ELIMINADA RESTRICCIÓN: Ya no requiere que fieldValue tenga contenido
        if (!processedUris.has(value)) {
          const photoItem = this.generatePhotoItem(fieldId, value, formData);
          photos.push(photoItem);
          processedUris.add(value);
          console.log(`✅ Added photo from field: ${fieldId} (value: ${photoItem.value || 'no data'})`);
        }
      }
    });

    // 🆕 Patrón 2: Campos 'photo1', 'photo2', etc. - SIN RESTRICCIÓN
    for (let i = 1; i <= 20; i++) {
      const photoKey = `photo${i}`;
      const descKey = `photoDescription${i}`;
      
      if (formData[photoKey] && typeof formData[photoKey] === 'string' && 
          formData[photoKey].startsWith('file://') && !processedUris.has(formData[photoKey])) {
        
        const photoItem: DynamicPhotoItem = {
          id: photoKey,
          uri: formData[photoKey],
          title: formData[descKey] || `Photo ${i}`,
          value: formData[`photoValue${i}`] || '' // Puede estar vacío
        };
        
        photos.push(photoItem);
        processedUris.add(formData[photoKey]);
        console.log(`✅ Added numbered photo: ${photoKey} (value: ${photoItem.value || 'no data'})`);
      }
    }

    // 🆕 Patrón 3: Campos con estructura específica - SIN RESTRICCIÓN DE VALOR
    const dynamicPhotoFields = [
      'pileType', 'pileDiameter', 'overcutDiameter', 'centerSpacing',
      'drillingMethod', 'groutMaterial', 'groutPressure', 'laggingMaterial',
      'laggingDimension', 'sheetPileType', 'sectionLength', 'wallThickness',
      'embedmentDepth', 'exposedHeight', 'anchorSpacing', 'anchorAngle',
      'concreteStrength', 'steelGrade', 'soilType', 'waterLevel',
      'penetrationDepth' // Agregado campo visible en la imagen
    ];

    dynamicPhotoFields.forEach(fieldId => {
      const photoKey = `${fieldId}_photo`;
      const photoUri = formData[photoKey];
      
      // ✅ ELIMINADA RESTRICCIÓN: Ya no requiere fieldValue con contenido
      if (photoUri && typeof photoUri === 'string' && photoUri.startsWith('file://') && 
          !processedUris.has(photoUri)) {
        const photoItem = this.generatePhotoItem(fieldId, photoUri, formData);
        photos.push(photoItem);
        processedUris.add(photoUri);
        console.log(`✅ Added dynamic field photo: ${fieldId} (value: ${photoItem.value || 'no data'})`);
      }
    });

    console.log(`📸 Total photos extracted: ${photos.length} from ${processedUris.size} unique URIs`);
    return photos;
  }

  /**
   * 🆕 Formatea nombres de campos para mostrar como títulos
   */
  private formatFieldName(fieldName: string): string {
    if (!fieldName) return 'Documentation';
    
    // Convertir camelCase o snake_case a texto legible
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
      .trim();
  }

  /**
   * 🔥 MEJORADO: Genera item de foto con título y valor (incluso si está vacío)
   */
  private generatePhotoItem(fieldId: string, photoUri: string, formData: Record<string, any>): DynamicPhotoItem {
    const fieldValue = formData[fieldId];
    
    // Mapeo expandido de títulos mejorados
    const titleMap: Record<string, string> = {
      'pileType': 'Pile Type',
      'pileDiameter': 'Pile Diameter',
      'overcutDiameter': 'Overcut Diameter',
      'centerSpacing': 'Center-to-Center Spacing',
      'drillingMethod': 'Drilling Method',
      'groutMaterial': 'Grout Material',
      'groutPressure': 'Grout Pressure',
      'laggingMaterial': 'Lagging Material',
      'laggingDimension': 'Lagging Dimension',
      'sheetPileType': 'Sheet Pile Type',
      'sectionLength': 'Section Length',
      'wallThickness': 'Wall Thickness',
      'embedmentDepth': 'Embedment Depth',
      'exposedHeight': 'Exposed Height',
      'anchorSpacing': 'Anchor Spacing',
      'anchorAngle': 'Anchor Angle',
      'concreteStrength': 'Concrete Strength',
      'steelGrade': 'Steel Grade',
      'soilType': 'Soil Type',
      'waterLevel': 'Water Level',
      'penetrationDepth': 'Penetration Depth', // Campo de la imagen
    };
    
    // Obtener título del mapeo o formatear el fieldId
    const title = titleMap[fieldId] || this.formatFieldName(fieldId);
    
    // 🆕 CAMBIO IMPORTANTE: Obtener el valor AUNQUE ESTÉ VACÍO
    let valueText = '';
    if (fieldValue && fieldValue.toString().trim() !== '') {
      valueText = String(fieldValue);
      
      // Agregar unidades si están disponibles
      const unitField = `${fieldId}_unit`;
      if (formData[unitField]) {
        valueText += ` ${formData[unitField]}`;
      }
    }
    // Si no hay valor, valueText queda como string vacío (permitido)
    
    return {
      id: fieldId,
      uri: photoUri,
      title: title,
      value: valueText // Puede estar vacío, no hay problema
    };
  }

  /**
   * 🔄 MÉTODO MODIFICADO: Embebe fotos dinámicas duplicando página 2 LIMPIA
   */
  private async embedDynamicPhotos(
    pdfDoc: PDFDocument, 
    photos: DynamicPhotoItem[],
    formData: Record<string, any>
  ) {
    const pages = pdfDoc.getPages();
    
    if (photos.length === 0) {
      console.log('⚠️ No photos to embed');
      return;
    }

    console.log(`📸 Starting to embed ${photos.length} unique dynamic photos...`);

    if (pages.length < 2) {
      throw new Error('Template PDF must have at least 2 pages. Page 2 is used as photo template.');
    }

    // 🆕 GUARDAR TEMPLATE LIMPIO ANTES DE HACER MODIFICACIONES
    await this.saveCleanTemplate(pdfDoc);

    const templatePageIndex = 1;
    console.log('📄 Using page 2 as template for all photo pages');

    let photoIndex = 0;
    let currentPageIndex = templatePageIndex;

    while (photoIndex < photos.length) {
      let currentPage: PDFPage;
      
      if (currentPageIndex === templatePageIndex) {
        currentPage = pages[templatePageIndex];
        console.log(`📄 Using existing page 2 for first batch of photos`);
      } else {
        // 🔄 USAR NUEVO MÉTODO QUE USA TEMPLATE LIMPIO
        currentPage = await this.duplicateTemplatePage(pdfDoc, pages[templatePageIndex], currentPageIndex + 1);
        console.log(`📄 Duplicated CLEAN page 2 as new page ${currentPageIndex + 1}`);
      }
      
      const photosForThisPage = photos.slice(photoIndex, photoIndex + 4);
      
      for (let i = 0; i < photosForThisPage.length; i++) {
        const photo = photosForThisPage[i];
        if (photo.uri) {
          try {
            await this.embedSingleDynamicPhoto(currentPage, photo, i, pdfDoc);
            console.log(`✅ Photo ${photoIndex + i + 1} embedded: ${photo.id}`);
          } catch (error) {
            console.error(`❌ Error embedding photo ${photo.id}:`, error);
          }
        }
      }
      
      photoIndex += 4;
      currentPageIndex++;
    }

    console.log(`✅ Dynamic photo embedding completed with CLEAN page duplication`);
  }

  /**
   * Agrega formato básico a una página (último recurso)
   */
  private addBasicPageFormat(page: PDFPage, pageNumber: number) {
    page.drawRectangle({
      x: 0,
      y: 0,
      width: PAGE_CONFIG.WIDTH,
      height: PAGE_CONFIG.HEIGHT,
      color: rgb(0.98, 0.98, 0.98),
    });
    
    page.drawText('PHOTO DOCUMENTATION', {
      x: 50,
      y: PAGE_CONFIG.HEIGHT - 40,
      size: 14,
      color: rgb(0.2, 0.2, 0.2),
    });

    page.drawText(`Page ${pageNumber}`, {
      x: PAGE_CONFIG.WIDTH - 80,
      y: PAGE_CONFIG.HEIGHT - 40,
      size: 11,
      color: rgb(0.4, 0.4, 0.4),
    });

    page.drawLine({
      start: { x: 40, y: PAGE_CONFIG.HEIGHT - 60 },
      end: { x: PAGE_CONFIG.WIDTH - 40, y: PAGE_CONFIG.HEIGHT - 60 },
      thickness: 1,
      color: rgb(0.6, 0.6, 0.6),
    });

    page.drawLine({
      start: { x: 40, y: 80 },
      end: { x: PAGE_CONFIG.WIDTH - 40, y: 80 },
      thickness: 1,
      color: rgb(0.6, 0.6, 0.6),
    });

    page.drawText('Special Inspection Report - Dynamic Engine', {
      x: 50,
      y: 50,
      size: 9,
      color: rgb(0.5, 0.5, 0.5),
    });

    const now = new Date();
    const timestamp = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
    page.drawText(`Generated: ${timestamp}`, {
      x: PAGE_CONFIG.WIDTH - 200,
      y: 50,
      size: 9,
      color: rgb(0.5, 0.5, 0.5),
    });
    
    console.log(`✅ Added basic format to page ${pageNumber}`);
  }

  /**
   * Embebe una sola foto dinámica
   */
  private async embedSingleDynamicPhoto(
    page: PDFPage,
    photo: DynamicPhotoItem,
    position: number,
    pdfDoc: PDFDocument
  ) {
    const positions = ['1', '2', '3', '4'];
    const descKey = `description${positions[position]}` as keyof typeof PHOTO_POSITIONS;
    const imageKey = `image${positions[position]}` as keyof typeof PHOTO_POSITIONS;
    
    const descPos = PHOTO_POSITIONS[descKey];
    const imagePos = PHOTO_POSITIONS[imageKey];

    await this.drawDynamicPhotoDescription(page, photo, descPos);
    await this.drawDynamicPhotoImage(pdfDoc, page, photo, imagePos);
  }

  /**
   * 🔥 CENTRADO VERTICAL CORREGIDO: Dibuja título y valor con centrado perfecto
   */
  private async drawDynamicPhotoDescription(
    page: PDFPage,
    photo: DynamicPhotoItem,
    descPos: typeof PHOTO_POSITIONS.description1
  ) {
    const baseWidth = descPos.x1 - descPos.x0;
    const baseHeight = descPos.y1 - descPos.y0;

    // 🆕 LÓGICA MEJORADA: Manejo de línea única vs dos líneas
    let lines: { text: string; fontSize: number; color: any }[] = [];
    
    // Siempre agregar título
    lines.push({
      text: photo.title,
      fontSize: STYLES.TITLE_FONT_SIZE,
      color: STYLES.TEXT_COLOR
    });
    
    // 🔥 NUEVA LÓGICA: Si hay valor Y cabe en una sola línea, concatenar
    if (photo.value && photo.value.trim() !== '') {
      const combinedText = `${photo.title}: ${photo.value}`;
      const combinedWidth = this.estimateTextWidth(combinedText, STYLES.TITLE_FONT_SIZE);
      
      if (combinedWidth <= baseWidth - (STYLES.PADDING_X * 2)) {
        // ✅ Cabe en una línea: reemplazar título con línea combinada
        lines = [{
          text: combinedText,
          fontSize: STYLES.TITLE_FONT_SIZE,
          color: STYLES.TEXT_COLOR
        }];
        console.log(`📝 Combined in single line: ${combinedText}`);
      } else {
        // ✅ No cabe: mantener dos líneas separadas
        lines.push({
          text: photo.value,
          fontSize: STYLES.VALUE_FONT_SIZE,
          color: STYLES.VALUE_COLOR
        });
        console.log(`📝 Using two lines: "${photo.title}" + "${photo.value}"`);
      }
    }

    // 🔥 CALCULAR ALTURA ADAPTATIVA BASADA EN CONTENIDO
    const contentHeight = (lines.length * STYLES.LINE_HEIGHT) + (STYLES.PADDING_Y * 2);
    const finalHeight = Math.max(contentHeight, STYLES.MIN_BOX_HEIGHT);
    
    // Ajustar posición Y si el contenido necesita más espacio
    const adjustedY = descPos.y1 - finalHeight;
    
    // 🔥 DIBUJAR FONDO ROSADO CON ALTURA ADAPTATIVA
    page.drawRectangle({
      x: descPos.x0,
      y: adjustedY,
      width: baseWidth,
      height: finalHeight,
      color: STYLES.DESCRIPTION_BG_COLOR,
    });

    // 🔥 CENTRADO VERTICAL CORREGIDO
    const totalTextHeight = lines.length * STYLES.LINE_HEIGHT;
    const availableSpace = finalHeight - (STYLES.PADDING_Y * 2);
    const verticalOffset = (availableSpace - totalTextHeight) / 2;
    
    // Calcular Y inicial desde la parte superior del recuadro
    let currentY = adjustedY + finalHeight - STYLES.PADDING_Y - verticalOffset - (STYLES.LINE_HEIGHT * 0.8);

    // 🔥 DIBUJAR CADA LÍNEA CENTRADA HORIZONTALMENTE
    lines.forEach((line, index) => {
      // Calcular centrado horizontal
      const textWidth = this.estimateTextWidth(line.text, line.fontSize);
      const centeredX = descPos.x0 + (baseWidth - textWidth) / 2;
      
      // Asegurar que el texto no se salga del recuadro
      const finalX = Math.max(centeredX, descPos.x0 + STYLES.PADDING_X);
      const maxX = descPos.x1 - STYLES.PADDING_X - textWidth;
      
      page.drawText(line.text, {
        x: Math.min(finalX, Math.max(maxX, descPos.x0 + STYLES.PADDING_X)),
        y: currentY,
        size: line.fontSize,
        color: line.color,
      });
      
      // Ajustar Y para la siguiente línea
      currentY -= STYLES.LINE_HEIGHT;
      
      console.log(`✅ Line ${index + 1} positioned at Y: ${currentY + STYLES.LINE_HEIGHT} - "${line.text}"`);
    });

    console.log(`✅ Description drawn with corrected vertical centering: height=${finalHeight}pt`);
  }

  /**
   * Estimación mejorada del ancho de texto
   */
  private estimateTextWidth(text: string, fontSize: number): number {
    // Factor más preciso basado en el tipo de fuente común
    const avgCharWidth = fontSize * 0.5;
    return text.length * avgCharWidth;
  }

  /**
   * Dibuja imagen de foto dinámica con mejor manejo de errores
   */
  private async drawDynamicPhotoImage(
    pdfDoc: PDFDocument,
    page: PDFPage,
    photo: DynamicPhotoItem,
    imagePos: typeof PHOTO_POSITIONS.image1
  ) {
    if (!photo.uri) {
      console.warn(`⚠️ No URI provided for photo: ${photo.id}`);
      return;
    }

    try {
      // Verificar que la URI sea válida
      if (!photo.uri.startsWith('file://')) {
        throw new Error(`Invalid URI format: ${photo.uri}`);
      }

      const imageBytes = await FileSystem.readAsStringAsync(photo.uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      
      if (!imageBytes || imageBytes.length === 0) {
        throw new Error('Empty image data');
      }

      const uint8Array = this.base64ToUint8Array(imageBytes);
      
      let embeddedImage;
      const lowerUri = photo.uri.toLowerCase();
      
      if (lowerUri.endsWith('.jpg') || lowerUri.endsWith('.jpeg')) {
        embeddedImage = await pdfDoc.embedJpg(uint8Array);
      } else if (lowerUri.endsWith('.png')) {
        embeddedImage = await pdfDoc.embedPng(uint8Array);
      } else {
        throw new Error(`Unsupported image format for: ${photo.uri}`);
      }

      const boxWidth = imagePos.x1 - imagePos.x0;
      const boxHeight = imagePos.y1 - imagePos.y0;
      const padding = 4;
      
      const { width: scaledWidth, height: scaledHeight } = this.calculateScaledDimensions(
        embeddedImage.width,
        embeddedImage.height,
        boxWidth - (padding * 2),
        boxHeight - (padding * 2)
      );

      const imageX = imagePos.x0 + (boxWidth - scaledWidth) / 2;
      const imageY = imagePos.y0 + (boxHeight - scaledHeight) / 2;

      page.drawImage(embeddedImage, {
        x: imageX,
        y: imageY,
        width: scaledWidth,
        height: scaledHeight,
      });

      console.log(`✅ Image drawn successfully: ${photo.id} (${scaledWidth.toFixed(1)}x${scaledHeight.toFixed(1)})`);

    } catch (error) {
      console.error(`❌ Error drawing image for ${photo.id}:`, error);
      
      // Dibujar rectángulo de placeholder en caso de error
      const boxWidth = imagePos.x1 - imagePos.x0;
      const boxHeight = imagePos.y1 - imagePos.y0;
      
      // Fondo gris claro
      page.drawRectangle({
        x: imagePos.x0,
        y: imagePos.y0,
        width: boxWidth,
        height: boxHeight,
        color: rgb(0.95, 0.95, 0.95),
      });
      
      // Marco del placeholder
      page.drawRectangle({
        x: imagePos.x0 + 2,
        y: imagePos.y0 + 2,
        width: boxWidth - 4,
        height: boxHeight - 4,
        borderColor: rgb(0.8, 0.8, 0.8),
        borderWidth: 1,
      });
      
      // Texto de error centrado
      const errorText = 'Image Error';
      const textWidth = this.estimateTextWidth(errorText, 12);
      
      page.drawText(errorText, {
        x: imagePos.x0 + (boxWidth - textWidth) / 2,
        y: imagePos.y0 + boxHeight / 2,
        size: 12,
        color: rgb(0.5, 0.5, 0.5),
      });

      // Texto adicional con detalles del error (más pequeño)
      const detailText = photo.id;
      const detailTextWidth = this.estimateTextWidth(detailText, 8);
      
      page.drawText(detailText, {
        x: imagePos.x0 + (boxWidth - detailTextWidth) / 2,
        y: imagePos.y0 + (boxHeight / 2) - 20,
        size: 8,
        color: rgb(0.6, 0.6, 0.6),
      });
    }
  }

  /**
   * 🆕 NUEVO MÉTODO: Limpia recursos para evitar memory leaks
   */
  private cleanupResources() {
    this.cleanTemplateBytes = null;
    console.log('🧹 Cleaned up template resources and memory');
  }

  // ============================================
  // MÉTODOS UTILITARIOS MEJORADOS
  // ============================================

  private calculateScaledDimensions(
    originalWidth: number,
    originalHeight: number,
    maxWidth: number,
    maxHeight: number
  ): { width: number; height: number } {
    // Validar dimensiones de entrada
    if (originalWidth <= 0 || originalHeight <= 0) {
      console.warn('⚠️ Invalid original dimensions, using defaults');
      return { width: maxWidth, height: maxHeight };
    }

    if (maxWidth <= 0 || maxHeight <= 0) {
      console.warn('⚠️ Invalid max dimensions, using original proportions');
      return { width: originalWidth, height: originalHeight };
    }

    const aspectRatio = originalWidth / originalHeight;
    const boxAspectRatio = maxWidth / maxHeight;
    
    let width, height;
    
    if (aspectRatio > boxAspectRatio) {
      // Imagen más ancha que el contenedor - ajustar por ancho
      width = maxWidth;
      height = width / aspectRatio;
    } else {
      // Imagen más alta que el contenedor - ajustar por altura
      height = maxHeight;
      width = height * aspectRatio;
    }
    
    // Asegurar que las dimensiones no sean negativas o cero
    width = Math.max(width, 1);
    height = Math.max(height, 1);
    
    return { width, height };
  }

  private wrapText(text: string, maxWidth: number, fontSize: number): string[] {
    if (!text || text.trim() === '') {
      return [];
    }

    const avgCharWidth = fontSize * 0.5;
    const charsPerLine = Math.floor(maxWidth / avgCharWidth);
    
    if (charsPerLine <= 0) {
      return [text]; // Si no hay espacio, devolver texto completo
    }

    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      
      if (testLine.length <= charsPerLine) {
        currentLine = testLine;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        // Si la palabra sola es muy larga, cortarla
        if (word.length > charsPerLine) {
          let remainingWord = word;
          while (remainingWord.length > charsPerLine) {
            lines.push(remainingWord.substring(0, charsPerLine));
            remainingWord = remainingWord.substring(charsPerLine);
          }
          currentLine = remainingWord;
        } else {
          currentLine = word;
        }
      }
    }
    
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines;
  }

  private base64ToUint8Array(base64: string): Uint8Array {
    try {
      const binary = atob(base64);
      const len = binary.length;
      const buffer = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        buffer[i] = binary.charCodeAt(i);
      }
      return buffer;
    } catch (error) {
      console.error('Error converting base64 to Uint8Array:', error);
      throw new Error('Invalid base64 data');
    }
  }

  private uint8ArrayToBase64(uint8Array: Uint8Array): string {
    try {
      let binary = '';
      const len = uint8Array.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(uint8Array[i]);
      }
      return btoa(binary);
    } catch (error) {
      console.error('Error converting Uint8Array to base64:', error);
      throw new Error('Error converting to base64');
    }
  }

  // ============================================
  // MÉTODOS PÚBLICOS PARA COMPARTIR Y VER PDF
  // ============================================

  async sharePDF(pdfPath: string): Promise<void> {
    try {
      // Verificar que el archivo existe
      const fileInfo = await FileSystem.getInfoAsync(pdfPath);
      if (!fileInfo.exists) {
        throw new Error('PDF file does not exist');
      }

      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync(pdfPath, {
          mimeType: 'application/pdf',
          dialogTitle: 'Share Inspection Report',
        });
        console.log('✅ PDF shared successfully');
      } else {
        throw new Error('Sharing is not available on this device');
      }
    } catch (error) {
      console.error('Error sharing PDF:', error);
      throw error;
    }
  }

  async viewPDF(pdfPath: string): Promise<void> {
    try {
      // Verificar que el archivo existe
      const fileInfo = await FileSystem.getInfoAsync(pdfPath);
      if (!fileInfo.exists) {
        throw new Error('PDF file does not exist');
      }

      await Sharing.shareAsync(pdfPath, {
        mimeType: 'application/pdf',
        dialogTitle: 'View Inspection Report',
        UTI: 'com.adobe.pdf',
      });
      console.log('✅ PDF opened for viewing');
    } catch (error) {
      console.error('Error viewing PDF:', error);
      throw error;
    }
  }
}

export default new PDFGeneratorService();