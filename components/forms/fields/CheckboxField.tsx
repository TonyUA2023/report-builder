import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface CheckboxFieldProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  disabled?: boolean;
  trueLabel?: string;
  falseLabel?: string;
  required?: boolean;
  helperText?: string;
}

export const CheckboxField: React.FC<CheckboxFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled = false,
  trueLabel = 'Yes',
  falseLabel = 'No',
  required = false,
  helperText,
}) => {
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
          styles.checkboxContainer,
          disabled && styles.disabled,
          error && styles.errorContainer
        ]}
        onPress={() => !disabled && onChange(!value)}
        disabled={disabled}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, value && styles.checkboxChecked]}>
          {value && <Ionicons name="checkmark" size={18} color="#FFFFFF" />}
        </View>
        <Text style={[styles.checkboxLabel, disabled && styles.disabledText]}>
          {value ? trueLabel : falseLabel}
        </Text>
      </TouchableOpacity>

      {helperText && !error && (
        <Text style={styles.helperText}>{helperText}</Text>
      )}
      
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
    </View>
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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CED4DA',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#CED4DA',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#212529',
    fontWeight: '500',
  },
  disabled: {
    opacity: 0.6,
    backgroundColor: '#F8F9FA',
  },
  disabledText: {
    color: '#6C757D',
  },
  errorContainer: {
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
});