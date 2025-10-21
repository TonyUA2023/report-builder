// components/forms/fields/NumberField.tsx

import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface NumberFieldProps extends FieldComponentProps<string | number> {}

export const NumberField: React.FC<NumberFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  // 🔥 ESTADO LOCAL PARA EVITAR RE-RENDERS
  const [localValue, setLocalValue] = useState(String(value || ''));
  const [isFocused, setIsFocused] = useState(false);

  // Sincronizar con prop value cuando cambia externamente
  React.useEffect(() => {
    if (!isFocused && String(value || '') !== localValue) {
      setLocalValue(String(value || ''));
    }
  }, [value, isFocused]); // ✅ Sin localValue en dependencias (como en TextField)

  // Validación de props
  if (!field) {
    console.error('NumberField: field prop is required');
    return null;
  }

  if (typeof onValueChange !== 'function') {
    console.error('NumberField: onValueChange must be a function');
    return null;
  }

  const formatNumber = (text: string): string => {
    if (!text) return '';
    
    // Permitir números, punto decimal y signo negativo
    let numericText = text.replace(/[^0-9.-]/g, '');
    
    // Asegurar solo un punto decimal
    const parts = numericText.split('.');
    if (parts.length > 2) {
      numericText = parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Asegurar solo un signo negativo al inicio
    const negativeCount = (numericText.match(/-/g) || []).length;
    if (negativeCount > 1 || (numericText.includes('-') && !numericText.startsWith('-'))) {
      numericText = numericText.replace(/-/g, '');
      if (text.startsWith('-')) {
        numericText = '-' + numericText;
      }
    }
    
    return numericText;
  };

  // 🔥 HANDLERS SIMPLES
  const handleChangeText = (text: string) => {
    const formattedText = formatNumber(text);
    setLocalValue(formattedText);
    // NO validar min/max aquí - permitir al usuario escribir libremente
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    
    // Solo actualizar si el valor cambió
    if (localValue !== String(value || '')) {
      // Validación y ajuste de min/max solo al perder el foco
      if (localValue === '') {
        // Permitir campo vacío
        onValueChange('');
      } else if (!isNaN(Number(localValue))) {
        let finalValue = localValue;
        const numValue = Number(localValue);
        
        // Ajustar a límites si es necesario
        if (field.validation?.min !== undefined && numValue < field.validation.min) {
          finalValue = String(field.validation.min);
          setLocalValue(finalValue);
        }
        
        if (field.validation?.max !== undefined && numValue > field.validation.max) {
          finalValue = String(field.validation.max);
          setLocalValue(finalValue);
        }
        
        onValueChange(finalValue);
      }
      // Si no es un número válido, no actualizar (mantener valor anterior)
    }
  };

  // Helpers para mostrar warnings
  const showMinWarning = () => {
    if (!localValue || localValue === '') return false;
    if (isNaN(Number(localValue))) return false;
    if (field.validation?.min === undefined) return false;
    return Number(localValue) < field.validation.min;
  };

  const showMaxWarning = () => {
    if (!localValue || localValue === '') return false;
    if (isNaN(Number(localValue))) return false;
    if (field.validation?.max === undefined) return false;
    return Number(localValue) > field.validation.max;
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>
          {field.label}
          {field.required && <Text style={styles.required}> *</Text>}
        </Text>
        {(field.validation?.min !== undefined || field.validation?.max !== undefined) && (
          <Text style={styles.rangeText}>
            {field.validation.min !== undefined && field.validation.max !== undefined
              ? `(${field.validation.min} - ${field.validation.max})`
              : field.validation.min !== undefined
              ? `(min: ${field.validation.min})`
              : `(max: ${field.validation.max})`
            }
          </Text>
        )}
      </View>
      
      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          (showMinWarning() || showMaxWarning()) && styles.inputWarning
        ]}
        value={localValue}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={field.placeholder || 'Enter number'}
        placeholderTextColor="#6C757D"
        keyboardType="numeric"
        
        // 🔥 PROPS CRÍTICAS PARA ESTABILIDAD (adaptadas para números)
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="done"
        blurOnSubmit={true}
        autoComplete="off"
        textContentType="none"
        importantForAutofill="no"
        autoFocus={false}
      />

      {/* Helper text */}
      {field.helperText && !error && !showMinWarning() && !showMaxWarning() && (
        <Text style={styles.helperText}>{field.helperText}</Text>
      )}
      
      {/* Error message */}
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
      
      {/* Min warning */}
      {showMinWarning() && (
        <Text style={styles.warningText}>
          Value will be adjusted to minimum: {field.validation?.min}
        </Text>
      )}
      
      {/* Max warning */}
      {showMaxWarning() && (
        <Text style={styles.warningText}>
          Value will be adjusted to maximum: {field.validation?.max}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  rangeText: {
    fontSize: 12,
    color: '#6C757D',
    fontStyle: 'italic',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
    backgroundColor: '#FFFFFF',
  },
  inputFocused: {
    borderColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inputError: {
    borderColor: '#DC3545',
  },
  inputWarning: {
    borderColor: '#FFA500',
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
  warningText: {
    fontSize: 11,
    color: '#FFA500',
    marginTop: 2,
    fontStyle: 'italic',
  },
});