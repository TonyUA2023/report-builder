// config/inspections/index.ts - UPDATED WITH STRIP FOOTING

import { basementWallsConfig } from './basementWallsConfig';
import { beamsConfig } from './beamsConfig';
import { boringsSoilTestsConfig } from './boringsSoilTestsConfig';
import { cantileveredSlabsBeamsConfig } from './cantileveredSlabsBeamsConfig';
import { coldFormedSteelFramingConfig } from './coldFormedSteelFramingConfig';
import { columnsConfig } from './columnsConfig';
import { combinedFootingConfig } from './combinedFootingConfig';
import { combustibleMaterialsConfig } from './combustibleMaterialsConfig';
import { constructionJointsConfig } from './constructionJointsConfig';
import { coreWallsConfig } from './coreWallsConfig';
import { curtainWallsConfig } from './curtainWallsConfig';
import { drainageSystemsConfig } from './drainageSystemsConfig';
import { dropPanelsConfig } from './dropPanelsConfig';
import { ductworkConfig } from './ductworkConfig';
import { eifsConfig } from './eifsConfig';
import { elevatorPitConfig } from './elevatorPitConfig';
import { emergencyGeneratorsConfig } from './emergencyGeneratorsConfig';
import { energyMeteringSolarReadyConfig } from './energyMeteringSolarReadyConfig';
import { epoxyDowelsConfig } from './epoxyDowelsConfig';
import { fireproofingConfig } from './fireproofingConfig';
import { firestoppingConfig } from './firestoppingConfig';
import { floodproofingConfig } from './floodproofingConfig';
import { footingConfig } from './footingconfig'; // 🆕 NUEVO IMPORT v3 (CORRECTED)
import { gradeBeamsConfig } from './gradeBeamsConfig';
import { hvacSystemControlsConfig } from './hvacSystemControlsConfig';
import { isolatedFootingConfig } from './isolatedFootingConfig';
import { luminousExitConfig } from './luminousExitConfig';
import { masonryCmuSystemsConfig } from './masonryCmuSystemsConfig';
import { matFootingConfig } from './matFootingConfig';
import { mechanicalIndoorUnitsConfig } from './mechanicalIndoorUnitsConfig';
import { mechanicalOutdoorUnitsConfig } from './mechanicalOutdoorUnitsConfig';
import { occupantProtectionPlanConfig } from './occupantProtectionPlanConfig';
import { openWebSteelJoistsConfig } from './openWebSteelJoistsConfig';
import { pierFootingConfig } from './pierFootingConfig';
import { pileCapConfig } from './pileCapConfig'; // 🆕 NUEVO IMPORT v4 (PILE CAP)
import { pileFootingConfig } from './pileFootingConfig';
import { pileGroutingConfig } from './pileGrouting';
import { pipingSystemsConfig } from './pipingSystemsConfig';
import { postInstalledAnchorsConfig } from './postInstalledAnchorsConfig';
import { precastConcreteConfig } from './precastConcreteConfig';
import { prestressedConcreteConfig } from './prestressedConcreteConfig';
import { rampSlabsConfig } from './rampSlabsConfig';
import { rebarPlacementConfig } from './rebarPlacementConfig';
import { retainingWallsConfig } from './retainingWallsConfig';
import { seismicAnchorageConfig } from './seismicAnchorageConfig';
import { shearWallsConfig } from './shearWallsConfig';
import { sheetingShoringBracingConfig } from './sheetingShoringBracingConfig';
import { slabOpeningsConfig } from './slabOpeningsConfig';
import { slabsConfig } from './slabsConfig';
import { slabStructuresConfig } from './slabStructuresConfig';
import { slopedFootingConfig } from './slopedFootingConfig';
import { smokeControlExhaustConfig } from './smokeControlExhaustConfig';
import { soeEnhancedConfig } from './soeConfig';
import { spandrelBeamsConfig } from './spandrelBeamsConfig';
import { sprinklersStandpipesConfig } from './sprinklersStandpipesConfig';
import { staircasesConfig } from './staircasesConfig';
import { steppedFootingConfig } from './steppedFootingConfig';
import { stripFootingConfig } from './stripFootingConfig';
import { structuralSteelWeldingConfig } from './structuralSteelWeldingConfig';
import { subgradeFillCompactionConfig } from './subgradeFillCompactionConfig';
import { tenantProtectionPlanConfig } from './tenantProtectionPlanConfig';
import { tieBeamsConfig } from './tieBeamsConfig';
import { tr1PreliminaryFinalFloorSignoffsConfig } from './tr1PreliminaryFinalFloorSignoffsConfig';
import { tr8InsulationLightingConfig } from './tr8InsulationLightingConfig';
import { InspectionConfig } from './types';
import { underpinningConfig } from './underpinningConfig';
import { ventSystemsConfig } from './ventSystemsConfig';
import { woodFramingTrussesConfig } from './woodFramingTrussesConfig';
/**
 * 🔥 REGISTRO CENTRAL DE TODAS LAS CONFIGURACIONES
 * 
 * Aquí se registran todas las configuraciones de inspección disponibles.
 * Solo las inspecciones registradas aquí podrán usar el motor dinámico.
 */
export const INSPECTION_CONFIGS: Record<string, InspectionConfig> = {
  'pile-grouting': pileGroutingConfig,
  'soe': soeEnhancedConfig,
  'underpinning': underpinningConfig, 
  'footing': footingConfig, 
  'pile-cap': pileCapConfig, 
  'strip-footing': stripFootingConfig, 
  'rebar-placement': rebarPlacementConfig,
  'slab-structures': slabStructuresConfig,
  'isolated-footing': isolatedFootingConfig,
  'combined-footing': combinedFootingConfig,
  'sloped-footing': slopedFootingConfig,
  'stepped-footing': steppedFootingConfig,
  'mat-footing': matFootingConfig,
  'pile-footing': pileFootingConfig,
  'pier-footing': pierFootingConfig,
  'grade-beams': gradeBeamsConfig,
  'tie-beams': tieBeamsConfig,
  'columns': columnsConfig,
  'beams': beamsConfig,
  'slabs': slabsConfig,
  'shear-walls': shearWallsConfig,
  'core-walls': coreWallsConfig,
  'retaining-walls': retainingWallsConfig,
  'basement-walls': basementWallsConfig,
  'ramp-slabs': rampSlabsConfig,
  'staircases': staircasesConfig,
  'drop-panels': dropPanelsConfig,
  'cantilevered-slabs': cantileveredSlabsBeamsConfig,
  'spandrel-beams': spandrelBeamsConfig,
  'elevator-pit-walls': elevatorPitConfig,
  'slab-openings': slabOpeningsConfig,
  'construction-joints': constructionJointsConfig,
  'epoxy-dowels': epoxyDowelsConfig,
  'precast-concrete': precastConcreteConfig,
  'prestressed-concrete': prestressedConcreteConfig,
  'structural-steel-welding': structuralSteelWeldingConfig,
  'post-installed-anchors': postInstalledAnchorsConfig,
  'masonry-cmu-systems': masonryCmuSystemsConfig,
  'wood-framing-trusses': woodFramingTrussesConfig,
  'seismic-anchorage': seismicAnchorageConfig,
  'open-web-steel-joists': openWebSteelJoistsConfig,
  'cold-formed-steel-framing': coldFormedSteelFramingConfig,
  'curtain-walls': curtainWallsConfig,
  'eifs': eifsConfig,
  'combustible-materials': combustibleMaterialsConfig,
  'luminous-exit': luminousExitConfig,
  'tenant-protection-plan': tenantProtectionPlanConfig,
  'occupant-protection-plan': occupantProtectionPlanConfig,
  'subgrade-fill-compaction': subgradeFillCompactionConfig,
  'sheeting-shoring-bracing': sheetingShoringBracingConfig,
  'borings-soil-tests': boringsSoilTestsConfig,
  'sprinklers-standpipes': sprinklersStandpipesConfig,
  'smoke-control-exhaust': smokeControlExhaustConfig,
  'emergency-generators': emergencyGeneratorsConfig,
  'firestopping': firestoppingConfig,
  'fireproofing': fireproofingConfig,
  'ductwork': ductworkConfig,
  'mechanical-indoor-units': mechanicalIndoorUnitsConfig,
  'mechanical-outdoor-units': mechanicalOutdoorUnitsConfig,
  'piping-systems': pipingSystemsConfig,
  'drainage-systems': drainageSystemsConfig,
  'vent-systems': ventSystemsConfig,
  'tr8-insulation-lighting-air-sealing': tr8InsulationLightingConfig,
  'hvac-system-controls': hvacSystemControlsConfig,
  'energy-metering-solar-ready': energyMeteringSolarReadyConfig,
  'tr1-preliminary-final-floor-signoffs': tr1PreliminaryFinalFloorSignoffsConfig,
  'floodproofing': floodproofingConfig
};

/**
 * Obtener configuración de inspección por ID
 * @param inspectionId - ID de la inspección
 * @returns Configuración de la inspección o null si no existe
 */
export const getInspectionConfig = (inspectionId: string): InspectionConfig | null => {
  const config = INSPECTION_CONFIGS[inspectionId];
  
  if (!config) {
    console.warn(`⚠️ Inspection configuration not found: ${inspectionId}`);
    console.log(`📋 Available configurations: ${Object.keys(INSPECTION_CONFIGS).join(', ')}`);
    return null;
  }
  
  return config;
};

/**
 * Obtener lista de todas las inspecciones disponibles
 * @returns Array de todas las configuraciones disponibles
 */
export const getAvailableInspections = (): InspectionConfig[] => {
  return Object.values(INSPECTION_CONFIGS);
};

/**
 * Verificar si una inspección está disponible en el motor dinámico
 * @param inspectionId - ID de la inspección
 * @returns true si la inspección está disponible
 */
export const isInspectionAvailable = (inspectionId: string): boolean => {
  return inspectionId in INSPECTION_CONFIGS;
};

/**
 * Obtener lista de IDs de inspecciones disponibles
 * @returns Array de IDs disponibles
 */
export const getAvailableInspectionIds = (): string[] => {
  return Object.keys(INSPECTION_CONFIGS);
};

/**
 * Verificar si todas las inspecciones están configuradas
 * @param requiredInspections - Lista de inspecciones requeridas
 * @returns Objeto con estado de cada inspección
 */
export const checkInspectionAvailability = (requiredInspections: string[]) => {
  const availability: Record<string, boolean> = {};
  
  requiredInspections.forEach(id => {
    availability[id] = isInspectionAvailable(id);
  });
  
  return availability;
};

/**
 * 🆕 NUEVA FUNCIÓN: Validar configuración de campos repetibles
 * @param config - Configuración a validar
 * @returns Lista de errores encontrados
 */
export const validateRepeatableFields = (config: InspectionConfig): string[] => {
  const errors: string[] = [];
  
  config.sections.forEach((section, sectionIndex) => {
    section.fields.forEach((field, fieldIndex) => {
      if (field.type === 'repeatableGroup') {
        const fieldPath = `Section ${sectionIndex + 1} -> Field ${fieldIndex + 1} (${field.id})`;
        
        // Validar que tenga fieldTemplate
        if (!field.fieldTemplate || field.fieldTemplate.length === 0) {
          errors.push(`${fieldPath}: repeatableGroup must have fieldTemplate`);
        }
        
        // Validar límites
        if (field.minItems !== undefined && field.maxItems !== undefined) {
          if (field.minItems > field.maxItems) {
            errors.push(`${fieldPath}: minItems (${field.minItems}) cannot be greater than maxItems (${field.maxItems})`);
          }
        }
        
        // Validar que no hay campos repetibles anidados
        field.fieldTemplate?.forEach((templateField, templateIndex) => {
          if (templateField.type === 'repeatableGroup') {
            errors.push(`${fieldPath} -> Template Field ${templateIndex + 1}: Nested repeatableGroup fields are not supported`);
          }
        });
      }
    });
  });
  
  return errors;
};

/**
 * 📊 ESTADÍSTICAS DEL MOTOR DINÁMICO (ACTUALIZADO)
 */
export const getDynamicEngineStats = () => {
  const totalConfigured = Object.keys(INSPECTION_CONFIGS).length;
  const availableInspections = getAvailableInspectionIds();
  
  // 🆕 Contar campos repetibles
  let totalRepeatableFields = 0;
  Object.values(INSPECTION_CONFIGS).forEach(config => {
    config.sections.forEach(section => {
      section.fields.forEach(field => {
        if (field.type === 'repeatableGroup') {
          totalRepeatableFields++;
        }
      });
    });
  });
  
  return {
    totalConfigured,
    availableInspections,
    totalRepeatableFields, // 🆕 NUEVA ESTADÍSTICA
    isFullyMigrated: totalConfigured >= 8, // 🔄 ACTUALIZADO: Ahora tenemos 8 configuraciones
    migrationProgress: Math.round((totalConfigured / 8) * 100), // 🔄 ACTUALIZADO
  };
};

/**
 * 🔧 UTILIDADES DE DESARROLLO (ACTUALIZADAS)
 */
export const devUtils = {
  /**
   * Listar todas las configuraciones con detalles
   */
  listAllConfigurations: () => {
    console.log('📋 Available Dynamic Inspection Configurations:');
    Object.entries(INSPECTION_CONFIGS).forEach(([id, config]) => {
      const repeatableFields = config.sections.reduce((count, section) => 
        count + section.fields.filter(f => f.type === 'repeatableGroup').length, 0
      );
      
      console.log(`  • ${id}: "${config.title}" (${config.sections.length} sections, ${repeatableFields} repeatable fields)`);
    });
  },
  
  /**
   * Validar una configuración (ACTUALIZADO)
   */
  validateConfiguration: (inspectionId: string) => {
    const config = getInspectionConfig(inspectionId);
    if (!config) return false;
    
    const errors: string[] = [];
    
    // Validar estructura básica
    if (!config.title) errors.push('Missing title');
    if (!config.sections || config.sections.length === 0) errors.push('No sections defined');
    
    // Validar secciones
    config.sections.forEach((section, index) => {
      if (!section.id) errors.push(`Section ${index}: Missing ID`);
      if (!section.title) errors.push(`Section ${index}: Missing title`);
      if (!section.fields || section.fields.length === 0) {
        errors.push(`Section ${index}: No fields defined`);
      }
    });
    
    // 🆕 Validar campos repetibles
    const repeatableErrors = validateRepeatableFields(config);
    errors.push(...repeatableErrors);
    
    if (errors.length > 0) {
      console.error(`❌ Configuration errors for ${inspectionId}:`, errors);
      return false;
    }
    
    console.log(`✅ Configuration valid for ${inspectionId}`);
    return true;
  },
  
  /**
   * Obtener estadísticas de una configuración (ACTUALIZADO)
   */
  getConfigurationStats: (inspectionId: string) => {
    const config = getInspectionConfig(inspectionId);
    if (!config) return null;
    
    const totalFields = config.sections.reduce((total, section) => 
      total + section.fields.length, 0
    );
    
    const photoFields = config.sections.reduce((total, section) => 
      total + section.fields.filter(field => field.type === 'photo').length, 0
    );
    
    const requiredFields = config.sections.reduce((total, section) => 
      total + section.fields.filter(field => field.required).length, 0
    );
    
    // 🆕 Estadísticas de campos repetibles
    const repeatableFields = config.sections.reduce((total, section) => 
      total + section.fields.filter(field => field.type === 'repeatableGroup').length, 0
    );
    
    const totalRepeatableSubfields = config.sections.reduce((total, section) => {
      return total + section.fields.reduce((subtotal, field) => {
        if (field.type === 'repeatableGroup' && field.fieldTemplate) {
          return subtotal + field.fieldTemplate.length;
        }
        return subtotal;
      }, 0);
    }, 0);
    
    return {
      sections: config.sections.length,
      totalFields,
      photoFields,
      requiredFields,
      repeatableFields, // 🆕 NUEVA ESTADÍSTICA
      totalRepeatableSubfields, // 🆕 NUEVA ESTADÍSTICA
      hasNarrativeTemplates: config.sections.some(s => s.narrativeTemplate),
      hasPhotoMappings: !!config.photoMappings,
    };
  }
};

// 🚀 Auto-ejecutar utilidades en desarrollo
if (__DEV__) {
  // Mostrar estadísticas al cargar
  const stats = getDynamicEngineStats();
  console.log(`🚀 Dynamic Engine: ${stats.totalConfigured} configurations loaded (${stats.migrationProgress}% migration)`);
  
  // 🆕 Validar configuraciones con campos repetibles
  Object.keys(INSPECTION_CONFIGS).forEach(id => {
    const errors = validateRepeatableFields(INSPECTION_CONFIGS[id]);
    if (errors.length > 0) {
      console.warn(`⚠️ Repeatable field validation errors in ${id}:`, errors);
    }
  });
}