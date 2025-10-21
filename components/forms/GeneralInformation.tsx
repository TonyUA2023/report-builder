import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export interface GeneralInfoData {
  specialInspectionAgency: string;
  projectData: {
    address: string;
    borough: string;
    state: string;
    zip: string;
  };
  siteInformation: string;
  structureArea: string;
  contractor: string;
  date: Date;
  timeOfArrival: string;
  timeOfDeparture: string;
  weather: string;
  temperature: string;
  fahrenheit: boolean;
  inspectionItem: string;
  structuralElement: string;
  specialInspectionReference: string;
  dateOfIssuance: Date;
  deviationsFromPlans: boolean;
  unexpectedSoil: boolean;
  improperCompaction: boolean;
  rebarPlacementIssues: boolean;
  shearKeyIssues: boolean;
  unsafeConditions: boolean;
}

interface GeneralInformationProps {
  data: GeneralInfoData;
  onChange: (data: GeneralInfoData) => void;
  errors?: Record<string, string>;
}

export const GeneralInformation: React.FC<GeneralInformationProps> = ({
  data,
  onChange,
  errors = {},
}) => {
  const [showDatePicker, setShowDatePicker] = useState<string | null>(null);
  const [showTimeOptionsPicker, setShowTimeOptionsPicker] = useState<string | null>(null);
  const [showWeatherPicker, setShowWeatherPicker] = useState(false);

  // Time options - only full hours from 8:00 am to 4:00 pm
  const timeOptions = [
    '8:00 am',
    '9:00 am',
    '10:00 am',
    '11:00 am',
    '12:00 pm',
    '1:00 pm',
    '2:00 pm',
    '3:00 pm',
    '4:00 pm',
  ];

  // Weather options
  const weatherOptions = ['Cloudy', 'Fair', 'Rainy', 'Sunny'];

  const updateField = (field: keyof GeneralInfoData, value: any) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const updateProjectData = (field: keyof typeof data.projectData, value: string) => {
    onChange({
      ...data,
      projectData: {
        ...data.projectData,
        [field]: value,
      },
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(null);
    }
    
    if (selectedDate && showDatePicker) {
      updateField(showDatePicker as keyof GeneralInfoData, selectedDate);
    }
  };

  const handleNumericInput = (text: string, field: keyof GeneralInfoData) => {
    const numericText = text.replace(/[^0-9]/g, '');
    updateField(field, numericText);
  };

  const renderDatePicker = () => {
    if (!showDatePicker) return null;
    
    const fieldName = showDatePicker as keyof GeneralInfoData;
    const currentDate = data[fieldName] as Date;

    if (Platform.OS === 'ios') {
      return (
        <Modal
          transparent={true}
          animationType="slide"
          visible={!!showDatePicker}
          onRequestClose={() => setShowDatePicker(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setShowDatePicker(null)}>
                  <Text style={styles.modalCancel}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Select Date</Text>
                <TouchableOpacity onPress={() => setShowDatePicker(null)}>
                  <Text style={styles.modalDone}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={currentDate || new Date()}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                style={{ width: '100%', height: 200 }}
                textColor="#000000"
              />
            </View>
          </View>
        </Modal>
      );
    }

    return (
      <DateTimePicker
        value={currentDate || new Date()}
        mode="date"
        display="default"
        onChange={handleDateChange}
      />
    );
  };

  const renderTimeOptionsPicker = () => {
    if (!showTimeOptionsPicker) return null;

    return (
      <Modal
        transparent={true}
        animationType="slide"
        visible={!!showTimeOptionsPicker}
        onRequestClose={() => setShowTimeOptionsPicker(null)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowTimeOptionsPicker(null)}
        >
          <View style={styles.weatherModalContent}>
            <View style={styles.weatherModalHeader}>
              <Text style={styles.modalTitle}>Select Time</Text>
            </View>
            <ScrollView style={styles.optionsScrollView}>
              {timeOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.weatherOption}
                  onPress={() => {
                    updateField(showTimeOptionsPicker as keyof GeneralInfoData, option);
                    setShowTimeOptionsPicker(null);
                  }}
                >
                  <Text style={styles.weatherOptionText}>{option}</Text>
                  {data[showTimeOptionsPicker as keyof GeneralInfoData] === option && (
                    <Ionicons name="checkmark" size={24} color="#007AFF" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity
              style={styles.weatherCancelButton}
              onPress={() => setShowTimeOptionsPicker(null)}
            >
              <Text style={styles.weatherCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  const renderWeatherPicker = () => {
    if (!showWeatherPicker) return null;

    return (
      <Modal
        transparent={true}
        animationType="slide"
        visible={showWeatherPicker}
        onRequestClose={() => setShowWeatherPicker(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowWeatherPicker(false)}
        >
          <View style={styles.weatherModalContent}>
            <View style={styles.weatherModalHeader}>
              <Text style={styles.modalTitle}>Select Weather</Text>
            </View>
            {weatherOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.weatherOption}
                onPress={() => {
                  updateField('weather', option);
                  setShowWeatherPicker(false);
                }}
              >
                <Text style={styles.weatherOptionText}>{option}</Text>
                {data.weather === option && (
                  <Ionicons name="checkmark" size={24} color="#007AFF" />
                )}
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.weatherCancelButton}
              onPress={() => setShowWeatherPicker(false)}
            >
              <Text style={styles.weatherCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="document-text" size={24} color="#007AFF" />
          <Text style={styles.sectionNumber}>General Information</Text>
        </View>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>Section 1</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Special Inspection Agency */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Special Inspection Agency desde atras
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.specialInspectionAgency && styles.inputError]}
            value={data.specialInspectionAgency}
            onChangeText={(text) => updateField('specialInspectionAgency', text)}
            placeholder="Enter agency name"
            placeholderTextColor="#999999"
          />
          {errors.specialInspectionAgency && (
            <Text style={styles.errorText}>{errors.specialInspectionAgency}</Text>
          )}
        </View>

        {/* Project Data */}
        <View style={styles.sectionDivider}>
          <Text style={styles.sectionTitle}>Project Location</Text>
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Project Address
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textArea, errors.address && styles.inputError]}
            value={`${data.projectData.address}${data.projectData.borough ? ', ' + data.projectData.borough : ''}${data.projectData.state ? ', ' + data.projectData.state : ''}${data.projectData.zip ? ' ' + data.projectData.zip : ''}`}
            onChangeText={(text) => {
              // Parse the unified address
              const parts = text.split(',').map(part => part.trim());
              updateProjectData('address', parts[0] || '');
              updateProjectData('borough', parts[1] || '');
              const lastPart = parts[2] || '';
              const stateZipMatch = lastPart.match(/^([A-Z]{2})\s*(\d{5})?$/);
              if (stateZipMatch) {
                updateProjectData('state', stateZipMatch[1] || '');
                updateProjectData('zip', stateZipMatch[2] || '');
              } else {
                const statePart = lastPart.split(' ')[0] || '';
                const zipPart = lastPart.split(' ')[1] || '';
                updateProjectData('state', statePart);
                updateProjectData('zip', zipPart);
              }
            }}
            placeholder="123 Main Street, Manhattan, NY 10001"
            placeholderTextColor="#999999"
            multiline
            numberOfLines={2}
          />
          <Text style={styles.helperText}>Format: Street, Borough, State ZIP</Text>
        </View>

        {/* Site Information */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Site Information
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={data.siteInformation}
            onChangeText={(text) => updateField('siteInformation', text)}
            placeholder="Excavation + SOE, Foundation work, etc."
            placeholderTextColor="#999999"
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Structure / Area */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Structure / Area</Text>
          <TextInput
            style={styles.input}
            value={data.structureArea}
            onChangeText={(text) => updateField('structureArea', text)}
            placeholder="NE Wall, Zone A, Section 3, etc."
            placeholderTextColor="#999999"
          />
        </View>

        {/* Contractor */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Contractor
            <Text style={styles.required}> *</Text>
          </Text>
          <TextInput
            style={[styles.input, errors.contractor && styles.inputError]}
            value={data.contractor}
            onChangeText={(text) => updateField('contractor', text)}
            placeholder="Enter contractor name"
            placeholderTextColor="#999999"
          />
        </View>

        {/* Date and Time Section */}
        <View style={styles.sectionDivider}>
          <Text style={styles.sectionTitle}>Date & Time</Text>
        </View>

        {/* Date */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Inspection Date
            <Text style={styles.required}> *</Text>
          </Text>
          <TouchableOpacity
            style={[styles.dateInput, errors.date && styles.inputError]}
            onPress={() => setShowDatePicker('date')}
          >
            <Ionicons name="calendar" size={20} color="#007AFF" />
            <Text style={styles.dateText}>{formatDate(data.date)}</Text>
          </TouchableOpacity>
        </View>

        {/* Time of Arrival and Departure */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex1]}>
            <Text style={styles.label}>
              Arrival Time
              <Text style={styles.required}> *</Text>
            </Text>
            <TouchableOpacity
              style={[styles.dateInput, errors.timeOfArrival && styles.inputError]}
              onPress={() => setShowTimeOptionsPicker('timeOfArrival')}
            >
              <Ionicons name="time" size={20} color="#007AFF" />
              <Text style={[styles.dateText, !data.timeOfArrival && styles.placeholderText]}>
                {data.timeOfArrival || 'Select Time'}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.inputGroup, styles.flex1, styles.marginLeft]}>
            <Text style={styles.label}>
              Departure Time
              <Text style={styles.required}> *</Text>
            </Text>
            <TouchableOpacity
              style={[styles.dateInput, errors.timeOfDeparture && styles.inputError]}
              onPress={() => setShowTimeOptionsPicker('timeOfDeparture')}
            >
              <Ionicons name="time" size={20} color="#007AFF" />
              <Text style={[styles.dateText, !data.timeOfDeparture && styles.placeholderText]}>
                {data.timeOfDeparture || 'Select Time'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Weather Section */}
        <View style={styles.sectionDivider}>
          <Text style={styles.sectionTitle}>Weather Conditions</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.flex2]}>
            <Text style={styles.label}>Weather</Text>
            <TouchableOpacity
              style={styles.weatherInput}
              onPress={() => setShowWeatherPicker(true)}
            >
              <Text style={[styles.dateText, !data.weather && styles.placeholderText]}>
                {data.weather || 'Select Weather'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#007AFF" />
            </TouchableOpacity>
          </View>
          
          <View style={[styles.inputGroup, styles.flex1, styles.marginLeft]}>
            <Text style={styles.label}>Temperature</Text>
            <View style={styles.temperatureWrapper}>
              <View style={styles.temperatureInputContainer}>
                <TextInput
                  style={styles.temperatureInput}
                  value={data.temperature}
                  onChangeText={(text) => handleNumericInput(text, 'temperature')}
                  placeholder="72"
                  placeholderTextColor="#999999"
                  keyboardType="numeric"
                  maxLength={3}
                />
                <View style={styles.temperatureUnitToggle}>
                  <TouchableOpacity
                    style={[styles.unitButton, !data.fahrenheit && styles.unitButtonActive]}
                    onPress={() => updateField('fahrenheit', false)}
                  >
                    <Text style={[styles.unitText, !data.fahrenheit && styles.unitTextActive]}>°C</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.unitButton, data.fahrenheit && styles.unitButtonActive]}
                    onPress={() => updateField('fahrenheit', true)}
                  >
                    <Text style={[styles.unitText, data.fahrenheit && styles.unitTextActive]}>°F</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Inspection Details Section */}
        <View style={styles.sectionDivider}>
          <Text style={styles.sectionTitle}>Inspection Details</Text>
        </View>

        {/* Inspection Item */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Inspection Item</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={data.inspectionItem}
            onChangeText={(text) => updateField('inspectionItem', text)}
            placeholder="Secant Piles, Lagging, Sheeting, etc."
            placeholderTextColor="#999999"
            multiline
            numberOfLines={2}
          />
        </View>

        {/* Structural Element & Location */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Structural Element & Location</Text>
          <TextInput
            style={styles.input}
            value={data.structuralElement}
            onChangeText={(text) => updateField('structuralElement', text)}
            placeholder="Enter element and location"
            placeholderTextColor="#999999"
          />
        </View>

        {/* Special Inspection Report # */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Special Inspection Report #</Text>
          <TextInput
            style={styles.input}
            value={data.specialInspectionReference}
            onChangeText={(text) => handleNumericInput(text, 'specialInspectionReference')}
            placeholder="Enter report number"
            placeholderTextColor="#999999"
            keyboardType="numeric"
          />
        </View>

        {/* Date of Issuance */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Date of Issuance</Text>
          <TouchableOpacity
            style={styles.dateInput}
            onPress={() => setShowDatePicker('dateOfIssuance')}
          >
            <Ionicons name="calendar" size={20} color="#007AFF" />
            <Text style={styles.dateText}>{formatDate(data.dateOfIssuance)}</Text>
          </TouchableOpacity>
        </View>

        {/* Checkboxes Section */}
        <View style={styles.checkboxSection}>
          <View style={styles.sectionDivider}>
            <Text style={styles.sectionTitle}>Occurrences Observed</Text>
            <Text style={styles.sectionSubtitle}>Check all that apply</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('deviationsFromPlans', !data.deviationsFromPlans)}
          >
            <View style={[styles.checkbox, data.deviationsFromPlans && styles.checkboxChecked]}>
              {data.deviationsFromPlans && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Deviations from geotechnical or structural plans</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('unexpectedSoil', !data.unexpectedSoil)}
          >
            <View style={[styles.checkbox, data.unexpectedSoil && styles.checkboxChecked]}>
              {data.unexpectedSoil && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Unexpected soil, water, or organic material</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('improperCompaction', !data.improperCompaction)}
          >
            <View style={[styles.checkbox, data.improperCompaction && styles.checkboxChecked]}>
              {data.improperCompaction && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Improper compaction or concrete consolidation</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('rebarPlacementIssues', !data.rebarPlacementIssues)}
          >
            <View style={[styles.checkbox, data.rebarPlacementIssues && styles.checkboxChecked]}>
              {data.rebarPlacementIssues && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Rebar placement out of tolerances</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('shearKeyIssues', !data.shearKeyIssues)}
          >
            <View style={[styles.checkbox, data.shearKeyIssues && styles.checkboxChecked]}>
              {data.shearKeyIssues && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Shear key or cover spacing non-compliant</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.checkboxRow} 
            onPress={() => updateField('unsafeConditions', !data.unsafeConditions)}
          >
            <View style={[styles.checkbox, data.unsafeConditions && styles.checkboxChecked]}>
              {data.unsafeConditions && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
            </View>
            <Text style={styles.checkboxLabel}>Unsafe conditions or work-stoppage precautions</Text>
          </TouchableOpacity>
        </View>
      </View>
      {renderDatePicker()}
      {renderTimeOptionsPicker()}
      {renderWeatherPicker()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  header: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212529',
  },
  headerBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  headerBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 20,
  },
  sectionDivider: {
    marginTop: 24,
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#6C757D',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
    marginBottom: 8,
  },
  required: {
    color: '#DC3545',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#DC3545',
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#DC3545',
    fontSize: 12,
    marginTop: 4,
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  weatherInput: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  dateText: {
    fontSize: 16,
    color: '#212529',
    flex: 1,
  },
  placeholderText: {
    color: '#999999',
  },
  helperText: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 4,
    fontStyle: 'italic',
  },
  temperatureWrapper: {
    flex: 1,
  },
  temperatureInputContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  temperatureInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
    backgroundColor: 'transparent',
    minWidth: 80,
    textAlign: 'center',
  },
  temperatureUnitToggle: {
    flexDirection: 'row',
    borderLeftWidth: 1,
    borderLeftColor: '#CED4DA',
  },
  unitButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unitButtonActive: {
    backgroundColor: '#007AFF',
  },
  unitText: {
    fontSize: 14,
    color: '#6C757D',
    fontWeight: '600',
  },
  unitTextActive: {
    color: '#FFFFFF',
  },
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  marginLeft: {
    marginLeft: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
  },
  modalCancel: {
    fontSize: 16,
    color: '#DC3545',
    fontWeight: '500',
  },
  modalDone: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  weatherModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 20,
    alignSelf: 'center',
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  weatherModalHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  weatherOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  weatherOptionText: {
    fontSize: 16,
    color: '#212529',
  },
  weatherCancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E9ECEF',
    marginTop: 8,
  },
  weatherCancelText: {
    fontSize: 16,
    color: '#DC3545',
    fontWeight: '600',
  },
  optionsScrollView: {
    maxHeight: 300,
  },
  checkboxSection: {
    marginTop: 8,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#CED4DA',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 15,
    color: '#495057',
    lineHeight: 22,
  },
});