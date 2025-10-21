// =================================================================================
// FILE: app/(tabs)/reports.tsx - MODIFICADO para permitir editar reportes completados
// =================================================================================
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from "expo-file-system/legacy";
import { useFocusEffect, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

// Tipos (Interfaces)
interface ReportItem {
  id: string;
  configId: string;
  title: string;
  displayName: string;
  status: 'draft' | 'completed' | 'emergency-save';
  createdAt: string;
  updatedAt: string;
  pdfPath?: string;
  completionPercentage?: number;
  photoCount?: number;
}

interface FilterOptions {
  status: 'all' | 'draft' | 'completed' | 'emergency-save';
  type: 'all' | string;
  sortBy: 'date' | 'name' | 'status';
  sortOrder: 'asc' | 'desc';
}

const PDF_DIRECTORY = `${FileSystem.documentDirectory}pdfs/`;

// --- COMPONENTE MODAL DE DETALLES (MODIFICADO) ---
const DetailsModal = ({
  visible,
  onClose,
  report,
  onViewPDF,
  onSharePDF,
  onDuplicate,
  onDelete,
  onOpenReport,
  onSaveName,
}: {
  visible: boolean;
  onClose: () => void;
  report: ReportItem | null;
  onViewPDF: (path: string) => void;
  onSharePDF: (path: string) => void;
  onDuplicate: (report: ReportItem) => void;
  onDelete: (id: string) => void;
  onOpenReport: (report: ReportItem) => void;
  onSaveName: (id: string, newName: string) => Promise<void>;
}) => {
  const [isEditingReportName, setIsEditingReportName] = useState(false);
  const [editingName, setEditingName] = useState('');

  useEffect(() => {
    if (report) {
      setEditingName(report.displayName);
      setIsEditingReportName(false); 
    }
  }, [report]);

  if (!report) return null;

  const handleSavePress = async () => {
    if (editingName.trim() && editingName.trim() !== report.displayName) {
      await onSaveName(report.id, editingName.trim());
    }
    setIsEditingReportName(false);
  };

  const handleCancelEdit = () => {
    setEditingName(report.displayName);
    setIsEditingReportName(false);
  };

  // 🔧 FUNCIÓN PARA DETERMINAR EL TEXTO DEL BOTÓN DE EDICIÓN
  const getEditButtonText = (status: string) => {
    switch (status) {
      case 'draft':
      case 'emergency-save':
        return 'Continuar Editando';
      case 'completed':
        return 'Editar Reporte';
      default:
        return 'Editar';
    }
  };

  // 🔧 FUNCIÓN PARA DETERMINAR EL ICONO DEL BOTÓN DE EDICIÓN
  const getEditButtonIcon = (status: string) => {
    switch (status) {
      case 'draft':
      case 'emergency-save':
        return 'create-outline';
      case 'completed':
        return 'pencil-outline';
      default:
        return 'create-outline';
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.detailsModal}>
          <View style={styles.modalHandleBar} />
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Opciones del Reporte</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#555" />
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.detailsContent}>
            <View style={styles.detailsSection}>
              <Text style={styles.detailsLabel}>Nombre del Reporte</Text>
              {isEditingReportName ? (
                <>
                  <TextInput
                    style={styles.detailsValueInputActive}
                    value={editingName}
                    onChangeText={setEditingName}
                    placeholder="Ingrese el nombre del reporte"
                    autoFocus={true}
                  />
                  <View style={styles.editActionsContainer}>
                    <TouchableOpacity style={[styles.editActionButton, styles.cancelButton]} onPress={handleCancelEdit}>
                      <Text style={styles.cancelButtonText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.editActionButton, styles.saveButton]} onPress={handleSavePress}>
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      <Text style={styles.saveButtonText}>Guardar</Text>
                    </TouchableOpacity>
                  </View>
                </>
              ) : (
                <View style={styles.viewNameContainer}>
                  <Text style={styles.detailsValue} numberOfLines={2}>{report.displayName}</Text>
                  <TouchableOpacity style={styles.startEditButton} onPress={() => setIsEditingReportName(true)}>
                    <Ionicons name="pencil" size={14} color="#007AFF" />
                    <Text style={styles.startEditButtonText}>Editar</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
            <View style={styles.detailsGrid}>
                <View style={styles.detailsGridItem}>
                  <Text style={styles.detailsLabel}>Plantilla</Text>
                  <Text style={styles.detailsValue}>{report.title}</Text>
                </View>
                <View style={styles.detailsGridItem}>
                  <Text style={styles.detailsLabel}>Tipo</Text>
                  <Text style={styles.detailsValue}>{report.configId.replace(/-/g, ' ').toUpperCase()}</Text>
                </View>
            </View>
             <View style={styles.detailsGrid}>
                <View style={styles.detailsGridItem}>
                  <Text style={styles.detailsLabel}>Creado</Text>
                  <Text style={styles.detailsValue}>{new Date(report.createdAt).toLocaleString()}</Text>
                </View>
                <View style={styles.detailsGridItem}>
                  <Text style={styles.detailsLabel}>Última Modificación</Text>
                  <Text style={styles.detailsValue}>{new Date(report.updatedAt).toLocaleString()}</Text>
                </View>
            </View>
          </ScrollView>
          <View style={styles.detailsActions}>
            {/* 🔧 BOTÓN DE EDICIÓN SIEMPRE DISPONIBLE */}
            <TouchableOpacity 
              style={[styles.actionButton, styles.continueButton]} 
              onPress={() => { onClose(); onOpenReport(report); }}
            >
              <Ionicons name={getEditButtonIcon(report.status)} size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>{getEditButtonText(report.status)}</Text>
            </TouchableOpacity>

            {/* 🔧 BOTONES DE PDF CON MEJOR LÓGICA */}
            {report.pdfPath ? (
              <>
                <TouchableOpacity style={[styles.actionButton, styles.viewButton]} onPress={() => onViewPDF(report.pdfPath!)}>
                  <Ionicons name="eye-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Ver PDF</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.shareButton]} onPress={() => onSharePDF(report.pdfPath!)}>
                  <Ionicons name="share-social-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.actionButtonText}>Compartir PDF</Text>
                </TouchableOpacity>
              </>
            ) : (
              // 🆕 MOSTRAR MENSAJE SI NO HAY PDF DISPONIBLE
              <View style={styles.noPdfContainer}>
                <Ionicons name="document-outline" size={16} color="#8E8E93" />
                <Text style={styles.noPdfText}>
                  {report.status === 'completed' ? 'PDF no disponible - Edita para regenerar' : 'PDF se generará al completar'}
                </Text>
              </View>
            )}

            <TouchableOpacity style={[styles.actionButton, styles.duplicateButton]} onPress={() => { onClose(); onDuplicate(report); }}>
              <Ionicons name="copy-outline" size={20} color="#007AFF" />
              <Text style={[styles.actionButtonText, { color: '#007AFF' }]}>Duplicar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => onDelete(report.id)}>
              <Ionicons name="trash-outline" size={20} color="#FF3B30" />
              <Text style={[styles.actionButtonText, { color: '#FF3B30' }]}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// --- COMPONENTE PRINCIPAL DE LA PANTALLA (MODIFICADO) ---
export default function ReportsScreen() {
  const router = useRouter();
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [filteredReports, setFilteredReports] = useState<ReportItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const [filters, setFilters] = useState<FilterOptions>({
    status: 'all',
    type: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  useFocusEffect(
    useCallback(() => {
      loadReports();
    }, [])
  );

  useEffect(() => {
    ensurePDFDirectory();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [reports, searchQuery, filters]);

  const ensurePDFDirectory = async () => {
    const dirInfo = await FileSystem.getInfoAsync(PDF_DIRECTORY);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(PDF_DIRECTORY, { intermediates: true });
    }
  };

  const loadReports = async () => {
    if (!isRefreshing) setIsLoading(true);
    try {
      const metadataListJSON = await AsyncStorage.getItem('saved_forms');
      if (!metadataListJSON) {
        setReports([]);
        return;
      }
      const metadataList: any[] = JSON.parse(metadataListJSON);
      const loadedReports: ReportItem[] = await Promise.all(
        metadataList.map(async (meta) => {
          const formDataJSON = await AsyncStorage.getItem(`form_data_${meta.id}`);
          const formData = formDataJSON ? JSON.parse(formDataJSON) : {};
          return {
            id: meta.id,
            configId: meta.configId,
            title: meta.title,
            displayName: meta.displayName || `${meta.title} - ${new Date(meta.createdAt).toLocaleDateString()}`,
            status: meta.status,
            createdAt: meta.createdAt,
            updatedAt: meta.updatedAt,
            pdfPath: meta.pdfPath,
            completionPercentage: calculateCompletionPercentage(formData),
            photoCount: countPhotos(formData),
          };
        })
      );
      await verifyPDFFiles(loadedReports);
      setReports(loadedReports);
    } catch (error) {
      console.error('Error loading reports:', error);
      Alert.alert('Error', 'Failed to load reports');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const verifyPDFFiles = async (reportsList: ReportItem[]) => {
    for (const report of reportsList) {
      if (report.pdfPath) {
        const fileInfo = await FileSystem.getInfoAsync(report.pdfPath);
        if (!fileInfo.exists) {
          report.pdfPath = undefined;
        }
      }
    }
  };

  const calculateCompletionPercentage = (formData: Record<string, any>): number => {
    if (!formData || Object.keys(formData).length === 0) return 0;
    const fields = Object.keys(formData);
    const filledFields = fields.filter(key => {
      const value = formData[key];
      return value !== null && value !== undefined && value !== '' && value !== false;
    });
    return Math.round((filledFields.length / fields.length) * 100) || 0;
  };

  const countPhotos = (formData: Record<string, any>): number => {
    if (!formData) return 0;
    return Object.keys(formData).filter(key => key.endsWith('_photo') && formData[key]).length;
  };

  const applyFilters = () => {
    let filtered = [...reports];
    if (searchQuery.trim()) {
      const lowercasedQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(report =>
        report.displayName.toLowerCase().includes(lowercasedQuery) ||
        report.configId.toLowerCase().includes(lowercasedQuery)
      );
    }
    if (filters.status !== 'all') {
      filtered = filtered.filter(report => report.status === filters.status);
    }
    if (filters.type !== 'all') {
      filtered = filtered.filter(report => report.configId === filters.type);
    }
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'date': comparison = new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(); break;
        case 'name': comparison = a.displayName.localeCompare(b.displayName); break;
        case 'status': comparison = a.status.localeCompare(b.status); break;
      }
      return filters.sortOrder === 'asc' ? -comparison : comparison;
    });
    setFilteredReports(filtered);
  };

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadReports();
  }, []);

  // 🔧 FUNCIÓN MODIFICADA PARA PERMITIR EDITAR TODOS LOS REPORTES
  const handleOpenReport = useCallback((report: ReportItem) => {
    setShowDetailsModal(false);
    
    // ✅ PERMITIR EDITAR CUALQUIER REPORTE, INDEPENDIENTEMENTE DEL STATUS
    router.push({
      pathname: `/forms/dynamic/${report.configId}`,
      params: { 
        reportId: report.id, 
        resumeDraft: 'true',
        // 🆕 PARÁMETRO ADICIONAL PARA INDICAR SI ES UNA REEDICIÓN
        isReEdit: report.status === 'completed' ? 'true' : 'false'
      },
    });
  }, [router]);
  
  const handleMoreOptions = useCallback((report: ReportItem) => {
    setSelectedReport(report);
    setShowDetailsModal(true);
  }, []);

  const handleViewPDF = useCallback(async (pdfPath: string) => {
    try {
      if (!(await FileSystem.getInfoAsync(pdfPath)).exists) {
        Alert.alert('Error', 'PDF file not found.');
        await loadReports();
        return;
      }
      await Sharing.shareAsync(pdfPath, { mimeType: 'application/pdf', dialogTitle: 'View Report' });
    } catch (error) {
      Alert.alert('Error', 'Failed to open PDF.');
    }
  }, []);

  const handleSharePDF = useCallback(async (pdfPath: string) => {
    try {
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Error', 'Sharing is not available on this device.');
        return;
      }
      await Sharing.shareAsync(pdfPath, { mimeType: 'application/pdf', dialogTitle: 'Share Report' });
    } catch (error) {
      Alert.alert('Error', 'Failed to share PDF.');
    }
  }, []);

  const handleDeleteReport = useCallback((reportId: string) => {
    Alert.alert('Eliminar Reporte', '¿Estás seguro de que quieres eliminar permanentemente este reporte?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar', style: 'destructive',
        onPress: async () => {
          try {
            const reportToDelete = reports.find(r => r.id === reportId);
            if (reportToDelete?.pdfPath) {
              await FileSystem.deleteAsync(reportToDelete.pdfPath, { idempotent: true });
            }
            await AsyncStorage.removeItem(`form_data_${reportId}`);
            await AsyncStorage.removeItem(`form_metadata_${reportId}`);
            const formsJSON = await AsyncStorage.getItem('saved_forms');
            if (formsJSON) {
              const forms = JSON.parse(formsJSON).filter((f: any) => f.id !== reportId);
              await AsyncStorage.setItem('saved_forms', JSON.stringify(forms));
            }
            setReports(prev => prev.filter(r => r.id !== reportId));
            setShowDetailsModal(false);
          } catch (error) {
            Alert.alert('Error', 'Failed to delete report.');
          }
        },
      },
    ]);
  }, [reports]);

  const handleDuplicateReport = useCallback(async (report: ReportItem) => {
    try {
      setShowDetailsModal(false);
      const newId = `form_${Date.now()}`;
      const originalFormData = await AsyncStorage.getItem(`form_data_${report.id}`);
      const newMetadata = {
        id: newId,
        configId: report.configId,
        title: report.title,
        displayName: `${report.displayName} (Copia)`,
        status: 'draft' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        pdfPath: undefined,
      };

      await AsyncStorage.setItem(`form_metadata_${newId}`, JSON.stringify(newMetadata));
      await AsyncStorage.setItem(`form_data_${newId}`, originalFormData || '{}');
      const formsJSON = await AsyncStorage.getItem('saved_forms');
      const forms = formsJSON ? JSON.parse(formsJSON) : [];
      forms.push(newMetadata);
      await AsyncStorage.setItem('saved_forms', JSON.stringify(forms));
      await loadReports();
    } catch (error) {
      Alert.alert('Error', 'Failed to duplicate report.');
    }
  }, []);

  const handleSaveDisplayName = useCallback(async (id: string, newName: string) => {
    if (!selectedReport) return;
    try {
      const now = new Date().toISOString();
      const metadataJSON = await AsyncStorage.getItem(`form_metadata_${id}`);
      const formsJSON = await AsyncStorage.getItem('saved_forms');
      if (metadataJSON && formsJSON) {
        const metadata = JSON.parse(metadataJSON);
        metadata.displayName = newName;
        metadata.updatedAt = now;
        const forms = JSON.parse(formsJSON);
        const formIndex = forms.findIndex((f: any) => f.id === id);
        if (formIndex > -1) {
          forms[formIndex].displayName = newName;
          forms[formIndex].updatedAt = now;
        }
        await AsyncStorage.setItem(`form_metadata_${id}`, JSON.stringify(metadata));
        await AsyncStorage.setItem('saved_forms', JSON.stringify(forms));
      }
      
      const updatedReport = {
        ...selectedReport,
        displayName: newName,
        updatedAt: now,
      };

      setReports(prev => prev.map(r => (r.id === id ? updatedReport : r)));
      setSelectedReport(updatedReport);

    } catch (error) {
      Alert.alert('Error', 'Failed to update report name.');
    }
  }, [selectedReport]);

  const getReportIcon = (configId: string, status: string): any => {
    if (status === 'emergency-save') return 'warning';
    const iconMap: Record<string, any> = { 'pile-grouting': 'construct', 'soe': 'layers', 'footing': 'cube' };
    return iconMap[configId] || 'document-text';
  };

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = { 'completed': '#27AE60', 'draft': '#F39C12', 'emergency-save': '#E74C3C' };
    return colorMap[status] || '#8E8E93';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const timeFormat: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
    const time = date.toLocaleTimeString('en-US', timeFormat);
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfYesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (date.getTime() >= startOfToday.getTime()) return `Hoy a las ${time}`;
    if (date.getTime() >= startOfYesterday.getTime()) return `Ayer a las ${time}`;
    return `${date.toLocaleDateString()} a las ${time}`;
  };

  const renderReportItem = ({ item }: { item: ReportItem }) => {
    const statusTextMap: Record<string, string> = { 'draft': 'BORRADOR', 'completed': 'COMPLETADO', 'emergency-save': 'GUARDADO DE EMERGENCIA' };
    const statusColor = getStatusColor(item.status);
    return (
      <TouchableOpacity style={styles.reportCard} onPress={() => handleOpenReport(item)} activeOpacity={0.8}>
        <View style={styles.reportHeader}>
          <View style={[styles.reportIcon, { backgroundColor: statusColor + '20' }]}>
            <Ionicons name={getReportIcon(item.configId, item.status)} size={24} color={statusColor} />
          </View>
          <View style={styles.reportInfo}>
            <Text style={styles.reportTitle} numberOfLines={2}>{item.displayName}</Text>
            <Text style={styles.reportType}>{item.configId.replace(/-/g, ' ').toUpperCase()}</Text>
          </View>
          <TouchableOpacity style={styles.moreButton} onPress={(e) => { e.stopPropagation(); handleMoreOptions(item); }}>
            <Ionicons name="ellipsis-vertical" size={22} color="#8E8E93" />
          </TouchableOpacity>
        </View>
        <View style={styles.reportDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={14} color="#8E8E93" />
            <Text style={styles.detailText}>{formatDate(item.updatedAt)}</Text>
          </View>
          {item.photoCount !== undefined && item.photoCount > 0 && (
            <View style={styles.detailRow}>
              <Ionicons name="camera-outline" size={14} color="#8E8E93" />
              <Text style={styles.detailText}>{item.photoCount} Fotos</Text>
            </View>
          )}
          {/* 🆕 INDICADOR VISUAL PARA REPORTES EDITABLES */}
          <View style={styles.detailRow}>
            <Ionicons name="create-outline" size={14} color="#007AFF" />
            <Text style={[styles.detailText, { color: '#007AFF' }]}>Editable</Text>
          </View>
        </View>
        <View style={styles.reportFooter}>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
            <Text style={[styles.statusText, {color: statusColor}]}>{statusTextMap[item.status]}</Text>
          </View>
          {(item.status === 'draft' || item.status === 'emergency-save') && item.completionPercentage !== undefined && (
            <View style={styles.progressContainer}>
                <Text style={[styles.progressText, { color: statusColor }]}>{item.completionPercentage}%</Text>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${item.completionPercentage}%`, backgroundColor: statusColor }]} />
                </View>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const EmptyView = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="file-tray-stacked-outline" size={80} color="#C7C7CC" />
      <Text style={styles.emptyTitle}>Aún no hay reportes</Text>
      <Text style={styles.emptyText}>Comienza una nueva inspección desde la pantalla de Inicio.</Text>
      <TouchableOpacity style={styles.createButton} onPress={() => router.push('/(tabs)/')}>
        <Ionicons name="add" size={22} color="#FFFFFF" />
        <Text style={styles.createButtonText}>Crear Reporte</Text>
      </TouchableOpacity>
    </View>
  );

  const NoResultsView = () => (
    <View style={styles.noResultsContainer}>
      <Ionicons name="search-circle-outline" size={70} color="#C7C7CC" />
      <Text style={styles.noResultsText}>No se encontraron reportes</Text>
      <Text style={styles.noResultsSubtext}>Intenta ajustar tu búsqueda o filtros.</Text>
    </View>
  );

  if (isLoading && !isRefreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF6B35" />
          <Text style={styles.loadingText}>Cargando Reportes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Reportes</Text>
      </View>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#8E8E93" />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Buscar por nombre o tipo..." 
            value={searchQuery} 
            onChangeText={setSearchQuery} 
            placeholderTextColor="#8E8E93" 
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#C7C7CC" />
            </TouchableOpacity>
          )}
        </View>
      </View>
      {reports.length > 0 && (
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{reports.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{reports.filter(r => r.status === 'draft' || r.status === 'emergency-save').length}</Text>
            <Text style={styles.statLabel}>En Progreso</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{reports.filter(r => r.status === 'completed').length}</Text>
            <Text style={styles.statLabel}>Completados</Text>
          </View>
        </View>
      )}
      {reports.length === 0 ? (
        <EmptyView />
      ) : filteredReports.length === 0 ? (
        <NoResultsView />
      ) : (
        <FlatList 
          data={filteredReports} 
          renderItem={renderReportItem} 
          keyExtractor={item => item.id} 
          contentContainerStyle={styles.listContent} 
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} colors={['#FF6B35']} tintColor="#FF6B35" />
          } 
        />
      )}
      <DetailsModal
        visible={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        report={selectedReport}
        onViewPDF={handleViewPDF}
        onSharePDF={handleSharePDF}
        onDuplicate={handleDuplicateReport}
        onDelete={handleDeleteReport}
        onOpenReport={handleOpenReport}
        onSaveName={handleSaveDisplayName}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F8' },
  header: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 10, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#EAEAEB' },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1C1C1E' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F7F7F8' },
  loadingText: { marginTop: 12, fontSize: 16, color: '#8E8E93' },
  searchContainer: { flexDirection: 'row', padding: 16, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#EAEAEB' },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#EFEFF0', borderRadius: 10, paddingHorizontal: 12, height: 44, gap: 8 },
  searchInput: { flex: 1, fontSize: 16, color: '#1C1C1E' },
  statsBar: { flexDirection: 'row', backgroundColor: '#FFFFFF', paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#EAEAEB' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '600', color: '#1C1C1E' },
  statLabel: { fontSize: 12, color: '#8E8E93', marginTop: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  statDivider: { width: 1, backgroundColor: '#EAEAEB', marginVertical: 4 },
  listContent: { paddingTop: 16, paddingBottom: 40 },
  reportCard: { backgroundColor: '#FFFFFF', marginHorizontal: 16, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#EAEAEB', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12, elevation: 3 },
  reportHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  reportIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  reportInfo: { flex: 1, marginLeft: 12, marginRight: 8 },
  reportTitle: { fontSize: 17, fontWeight: '600', color: '#1C1C1E', marginBottom: 4 },
  reportType: { fontSize: 13, color: '#8E8E93', fontWeight: '500' },
  moreButton: { padding: 8, margin: -8 },
  reportDetails: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F1', marginBottom: 12 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailText: { fontSize: 13, color: '#555' },
  reportFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16, alignSelf: 'flex-start' },
  statusText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  progressContainer: { flex: 1, alignItems: 'flex-end', gap: 4 },
  progressBar: { height: 5, backgroundColor: '#EAEAEB', borderRadius: 2.5, overflow: 'hidden', width: '100%' },
  progressFill: { height: '100%', borderRadius: 2.5 },
  progressText: { fontSize: 12, fontWeight: '600' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  emptyTitle: { fontSize: 22, fontWeight: '600', color: '#1C1C1E', marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 16, color: '#8E8E93', textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  noResultsContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
  noResultsText: { fontSize: 20, fontWeight: '600', color: '#1C1C1E', marginTop: 16, marginBottom: 8 },
  noResultsSubtext: { fontSize: 15, color: '#8E8E93', textAlign: 'center' },
  createButton: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FF6B35', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  createButtonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'flex-end' },
  detailsModal: { backgroundColor: '#F7F7F8', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '90%', paddingBottom: Platform.OS === 'ios' ? 40 : 20 },
  modalHandleBar: { width: 40, height: 5, borderRadius: 2.5, backgroundColor: '#D1D1D6', alignSelf: 'center', marginTop: 8, marginBottom: 12 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1C1C1E' },
  closeButton: { backgroundColor: '#EAEAEB', borderRadius: 15, width: 30, height: 30, justifyContent: 'center', alignItems: 'center' },
  detailsContent: { paddingHorizontal: 20, paddingBottom: 20 },
  detailsSection: { marginBottom: 20, backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#EAEAEB' },
  detailsGrid: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  detailsGridItem: { flex: 1, backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#EAEAEB' },
  detailsLabel: { fontSize: 12, fontWeight: '600', color: '#8E8E93', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 },
  detailsValue: { fontSize: 16, color: '#1C1C1E', flex: 1, lineHeight: 22 },
  viewNameContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  startEditButton: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#E8F4FF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  startEditButtonText: { color: '#007AFF', fontWeight: '600', fontSize: 14 },
  detailsValueInputActive: { fontSize: 16, color: '#1C1C1E', padding: 12, backgroundColor: '#F7F7F8', borderRadius: 8, borderWidth: 1, borderColor: '#007AFF', marginBottom: 12 },
  editActionsContainer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  editActionButton: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, gap: 6 },
  cancelButton: { backgroundColor: '#EFEFF0' },
  cancelButtonText: { color: '#555', fontWeight: '600', fontSize: 14 },
  saveButton: { backgroundColor: '#007AFF' },
  saveButtonText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  detailsActions: { paddingHorizontal: 20, gap: 12, borderTopWidth: 1, borderTopColor: '#EAEAEB', paddingTop: 20 },
  actionButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 14, borderRadius: 12, borderWidth: 1.5 },
  actionButtonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  continueButton: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  viewButton: { backgroundColor: '#27AE60', borderColor: '#27AE60' },
  shareButton: { backgroundColor: '#FF6B35', borderColor: '#FF6B35' },
  duplicateButton: { backgroundColor: 'transparent', borderColor: '#007AFF' },
  deleteButton: { backgroundColor: 'transparent', borderColor: '#FF3B30' },
  
  // 🆕 ESTILOS PARA MENSAJE DE PDF NO DISPONIBLE
  noPdfContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 8, 
    paddingVertical: 16, 
    backgroundColor: '#F8F9FA', 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#E9ECEF' 
  },
  noPdfText: { 
    fontSize: 14, 
    color: '#8E8E93', 
    textAlign: 'center',
    flex: 1,
  },
});