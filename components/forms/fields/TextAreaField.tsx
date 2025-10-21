// components/forms/fields/TextAreaField.tsx

import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface TextAreaFieldProps extends FieldComponentProps<string> {}

export const TextAreaField: React.FC<TextAreaFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  // 🔥 ESTADO LOCAL PARA EVITAR RE-RENDERS
  const [localValue, setLocalValue] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);
  const [height, setHeight] = useState(80); // Altura inicial para textarea

  // Sincronizar con prop value cuando cambia externamente
  React.useEffect(() => {
    if (!isFocused && value !== localValue) {
      setLocalValue(value || '');
    }
  }, [value, isFocused]); // ✅ Sin localValue en dependencias (como en TextField)

  // Validación de props
  if (!field) {
    console.error('TextAreaField: field prop is required');
    return null;
  }

  if (typeof onValueChange !== 'function') {
    console.error('TextAreaField: onValueChange must be a function');
    return null;
  }

  // 🔥 HANDLERS SIMPLES
  const handleChangeText = (text: string) => {
    // Validar maxLength si está definido
    if (field.validation?.max && text.length > field.validation.max) {
      return; // No permitir entrada más allá del límite
    }
    setLocalValue(text);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Solo actualizar si el valor cambió
    if (localValue !== value) {
      onValueChange(localValue);
    }
  };

  const handleContentSizeChange = (event: any) => {
    // Auto-grow funcionalidad
    const newHeight = Math.max(
      80, // Altura mínima
      Math.min(
        200, // Altura máxima
        event.nativeEvent.contentSize.height + 20 // Padding
      )
    );
    setHeight(newHeight);
  };

  // Helpers para el contador de caracteres
  const currentLength = localValue.length;
  const maxLength = field.validation?.max;
  const minLength = field.validation?.min;

  const getCharacterCountColor = () => {
    if (!maxLength) return '#6C757D';
    const ratio = currentLength / maxLength;
    if (ratio >= 1) return '#DC3545';
    if (ratio >= 0.8) return '#FFA500';
    return '#6C757D';
  };

  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.label}>
          {field.label}
          {field.required && <Text style={styles.required}> *</Text>}
        </Text>
        
        {maxLength && (
          <Text style={[
            styles.characterCount,
            { color: getCharacterCountColor() }
          ]}>
            {currentLength}/{maxLength}
          </Text>
        )}
      </View>
      
      <View style={[
        styles.inputContainer,
        isFocused && styles.inputFocused,
        error && styles.errorInput
      ]}>
        <TextInput
          style={[
            styles.textArea,
            { height } // Altura dinámica
          ]}
          value={localValue}
          onChangeText={handleChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={field.placeholder || 'Enter text...'}
          placeholderTextColor="#6C757D"
          multiline={true}
          numberOfLines={4}
          onContentSizeChange={handleContentSizeChange}
          textAlignVertical="top"
          maxLength={maxLength}
          
          // 🔥 PROPS CRÍTICAS PARA ESTABILIDAD (igual que TextField)
          autoCorrect={false}
          autoCapitalize="sentences"
          autoComplete="off"
          textContentType="none"
          importantForAutofill="no"
          autoFocus={false}
        />
        
        {/* Barra de progreso visual para el límite de caracteres */}
        {isFocused && maxLength && (
          <View style={styles.lengthIndicator}>
            <View 
              style={[
                styles.lengthBar,
                { 
                  width: `${Math.min(100, (currentLength / maxLength) * 100)}%`,
                  backgroundColor: getCharacterCountColor()
                }
              ]} 
            />
          </View>
        )}
      </View>

      {/* Mensajes de ayuda y validación */}
      {field.helperText && !error && (
        <Text style={styles.helperText}>{field.helperText}</Text>
      )}
      
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
      
      {minLength && currentLength < minLength && currentLength > 0 && (
        <View style={styles.validationMessage}>
          <Ionicons name="warning" size={12} color="#FFA500" />
          <Text style={styles.warningText}>
            Minimum {minLength} characters required ({minLength - currentLength} more needed)
          </Text>
        </View>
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
  characterCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
  },
  inputFocused: {
    borderColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  textArea: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#212529',
    minHeight: 80,
    maxHeight: 200,
  },
  errorInput: {
    borderColor: '#DC3545',
  },
  lengthIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#E9ECEF',
  },
  lengthBar: {
    height: '100%',
    transition: 'width 0.2s ease',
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
  validationMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  warningText: {
    fontSize: 11,
    color: '#FFA500',
  },
});