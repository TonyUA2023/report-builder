import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface BaseDateFieldProps {
  label: string;
  value: Date | string | null | undefined;
  onChange: (date: Date | string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  mode?: 'date' | 'time' | 'datetime';
  minimumDate?: Date;
  maximumDate?: Date;
  placeholder?: string;
}

const BaseDateField: React.FC<BaseDateFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  helperText,
  mode = 'date',
  minimumDate,
  maximumDate,
  placeholder,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  // Convert value to Date object for the picker
  const getDateValue = (): Date => {
    if (!value) {
      return new Date();
    }

    if (value instanceof Date) {
      return isNaN(value.getTime()) ? new Date() : value;
    }

    // Handle string in d/m/yyyy format
    try {
      if (typeof value === 'string' && value.includes('/')) {
        const [day, month, year] = value.split('/').map(Number);
        const date = new Date(year, month - 1, day); // Months are 0-based
        return isNaN(date.getTime()) ? new Date() : date;
      }
      // Fallback for other string formats
      const date = new Date(value);
      return isNaN(date.getTime()) ? new Date() : date;
    } catch (error) {
      console.warn('Invalid date value:', value);
      return new Date();
    }
  };

  // Check if there is a valid value
  const hasValidValue = (): boolean => {
    if (!value) return false;

    if (value instanceof Date) {
      return !isNaN(value.getTime());
    }

    if (typeof value === 'string' && value.trim() !== '') {
      try {
        if (value.includes('/')) {
          const [day, month, year] = value.split('/').map(Number);
          const date = new Date(year, month - 1, day);
          return !isNaN(date.getTime());
        }
        const date = new Date(value);
        return !isNaN(date.getTime());
      } catch (error) {
        return false;
      }
    }

    return false;
  };

  // Format date to d/m/yyyy (e.g., 08/13/2025)
  const formatDate = (dateValue: Date | string | null | undefined): string => {
    if (!dateValue) {
      return placeholder || `Select ${mode}`;
    }

    let date: Date;

    if (dateValue instanceof Date) {
      date = dateValue;
    } else {
      try {
        if (typeof dateValue === 'string' && dateValue.includes('/')) {
          const [day, month, year] = dateValue.split('/').map(Number);
          date = new Date(year, month - 1, day);
        } else {
          date = new Date(dateValue);
        }
        if (isNaN(date.getTime())) {
          return placeholder || `Select ${mode}`;
        }
      } catch (error) {
        return placeholder || `Select ${mode}`;
      }
    }

    try {
      switch (mode) {
        case 'time':
          return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          });
        case 'datetime':
          return date.toLocaleString('en-US', {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });
        default:
          // Format as d/m/yyyy (e.g., 08/13/2025)
          const day = String(date.getDate()).padStart(2, '0');
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const year = date.getFullYear();
          return `${day}/${month}/${year}`;
      }
    } catch (error) {
      console.warn('Error formatting date:', error);
      return placeholder || `Select ${mode}`;
    }
  };

  // Handle date selection and format as d/m/yyyy
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (selectedDate && !isNaN(selectedDate.getTime())) {
      if (typeof onChange !== 'function') {
        console.error('DateField: onChange is not a function');
        return;
      }

      // Return date as d/m/yyyy string for compatibility with dynamic form
      if (mode === 'date') {
        const day = String(selectedDate.getDate()).padStart(2, '0');
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
        const year = selectedDate.getFullYear();
        onChange(`${day}/${month}/${year}`);
      } else if (mode === 'time') {
        onChange(selectedDate.toISOString());
      } else {
        onChange(selectedDate.toISOString());
      }
    }
  };

  const renderIOSDatePicker = () => (
    <Modal
      transparent={true}
      animationType="slide"
      visible={showPicker}
      onRequestClose={() => setShowPicker(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowPicker(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Select {mode}</Text>
            <TouchableOpacity onPress={() => setShowPicker(false)}>
              <Text style={styles.modalDone}>Done</Text>
            </TouchableOpacity>
          </View>
          <DateTimePicker
            value={getDateValue()}
            mode={mode}
            display="spinner"
            onChange={handleDateChange}
            minimumDate={minimumDate}
            maximumDate={maximumDate}
            style={{ width: '100%', height: 200 }}
            textColor="#000000"
          />
        </View>
      </View>
    </Modal>
  );

  const renderAndroidDatePicker = () => {
    if (!showPicker) return null;

    return (
      <DateTimePicker
        value={getDateValue()}
        mode={mode}
        display="default"
        onChange={handleDateChange}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
      />
    );
  };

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
          styles.dateInput,
          disabled && styles.disabled,
          error && styles.errorInput
        ]}
        onPress={() => !disabled && setShowPicker(true)}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <Ionicons 
          name={mode === 'time' ? 'time' : 'calendar'} 
          size={20} 
          color={disabled ? '#6C757D' : '#007AFF'} 
        />
        <Text style={[
          styles.dateText,
          disabled && styles.disabledText,
          !hasValidValue() && styles.placeholderText
        ]}>
          {formatDate(value)}
        </Text>
        <Ionicons 
          name="chevron-down" 
          size={16} 
          color={disabled ? '#6C757D' : '#007AFF'} 
        />
      </TouchableOpacity>

      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}

      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      {Platform.OS === 'ios' ? renderIOSDatePicker() : renderAndroidDatePicker()}
    </View>
  );
};

// Wrapper compatible with the dynamic form engine
interface DateFieldProps extends FieldComponentProps<string> {}

export const DateField: React.FC<DateFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  if (!field) {
    console.error('DateField: field prop is required');
    return null;
  }

  if (typeof onValueChange !== 'function') {
    console.error('DateField: onValueChange must be a function');
    return null;
  }

  return (
    <BaseDateField
      label={field.label}
      value={value} // String in d/m/yyyy format
      onChange={onValueChange}
      error={error}
      required={field.required}
      helperText={field.helperText}
      placeholder={field.placeholder}
      mode="date"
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
  dateInput: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  dateText: {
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
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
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
    textTransform: 'capitalize',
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
});