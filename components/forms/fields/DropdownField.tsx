import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

export interface DropdownOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface BaseDropdownFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  placeholder?: string;
  searchable?: boolean;
  multiSelect?: boolean;
}

const BaseDropdownField: React.FC<BaseDropdownFieldProps> = ({
  label,
  value = '', // 🆕 Valor por defecto
  onChange,
  options,
  error,
  disabled = false,
  required = false,
  helperText,
  placeholder = 'Select an option',
  searchable = false,
  multiSelect = false,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const getSelectedLabel = () => {
    const selectedOption = options.find(option => option.value === value);
    return selectedOption ? selectedOption.label : placeholder;
  };

  // 🆕 Validación de la función onChange
  const handleOptionSelect = (optionValue: string) => {
    if (typeof onChange !== 'function') {
      console.error('DropdownField: onChange is not a function');
      return;
    }
    onChange(optionValue);
    setShowDropdown(false);
  };

  const renderDropdownModal = () => (
    <Modal
      transparent={true}
      animationType="slide"
      visible={showDropdown}
      onRequestClose={() => setShowDropdown(false)}
    >
      <TouchableOpacity 
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setShowDropdown(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{label}</Text>
            <TouchableOpacity onPress={() => setShowDropdown(false)}>
              <Ionicons name="close" size={24} color="#6C757D" />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
            {options.map((option, index) => (
              <TouchableOpacity
                key={`${option.value}-${index}`}
                style={[
                  styles.optionItem,
                  option.disabled && styles.optionDisabled,
                  option.value === value && styles.optionSelected
                ]}
                onPress={() => !option.disabled && handleOptionSelect(option.value)}
                disabled={option.disabled}
              >
                <Text style={[
                  styles.optionText,
                  option.disabled && styles.optionTextDisabled,
                  option.value === value && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
                {option.value === value && (
                  <Ionicons name="checkmark" size={20} color="#007AFF" />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setShowDropdown(false)}
          >
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      </View>
      
      <TouchableOpacity
        style={[
          styles.dropdownInput,
          disabled && styles.disabled,
          error && styles.errorInput
        ]}
        onPress={() => !disabled && setShowDropdown(true)}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.dropdownText,
          disabled && styles.disabledText,
          !value && styles.placeholderText
        ]}>
          {getSelectedLabel()}
        </Text>
        <Ionicons 
          name="chevron-down" 
          size={20} 
          color={disabled ? '#6C757D' : '#007AFF'} 
        />
      </TouchableOpacity>

      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}
      
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      {renderDropdownModal()}
    </View>
  );
};

// 🆕 Wrapper compatible con el motor dinámico
interface DropdownFieldProps extends FieldComponentProps<string> {}

export const DropdownField: React.FC<DropdownFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  // 🆕 Verificar que las props necesarias estén presentes
  if (!field) {
    console.error('DropdownField: field prop is required');
    return null;
  }

  if (typeof onValueChange !== 'function') {
    console.error('DropdownField: onValueChange must be a function');
    return null;
  }

  // 🆕 Convertir options string[] a DropdownOption[]
  const dropdownOptions: DropdownOption[] = (field.options || []).map(option => ({
    label: option,
    value: option,
    disabled: false
  }));

  return (
    <BaseDropdownField
      label={field.label}
      value={value || ''} // 🆕 Asegurar string válido
      onChange={onValueChange} // 🆕 Usar onValueChange del motor dinámico
      options={dropdownOptions}
      error={error}
      required={field.required}
      helperText={field.helperText}
      placeholder={field.placeholder}
      disabled={false}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#495057',
  },
  required: {
    color: '#DC3545',
  },
  dropdownInput: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    minHeight: 48,
  },
  dropdownText: {
    fontSize: 16,
    color: '#212529',
    flex: 1,
  },
  placeholderText: {
    color: '#6C757D',
  },
  disabled: {
    opacity: 0.6,
    backgroundColor: '#F8F9FA',
  },
  disabledText: {
    color: '#6C757D',
  },
  errorInput: {
    borderColor: '#DC3545',
  },
  helperText: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 4,
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 12,
    color: '#DC3545',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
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
  optionsList: {
    maxHeight: 300,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FA',
  },
  optionSelected: {
    backgroundColor: '#E8F4FD',
  },
  optionDisabled: {
    opacity: 0.5,
  },
  optionText: {
    fontSize: 16,
    color: '#212529',
    flex: 1,
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  optionTextDisabled: {
    color: '#6C757D',
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E9ECEF',
    marginTop: 8,
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#DC3545',
    fontWeight: '600',
  },
});