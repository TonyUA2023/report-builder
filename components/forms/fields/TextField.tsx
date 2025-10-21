// components/forms/fields/TextField.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { FieldComponentProps } from '../../../config/inspections/types';

interface TextFieldProps extends FieldComponentProps<string> {}

export const TextField: React.FC<TextFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
}) => {
  // 🔥 ESTADO LOCAL PARA EVITAR RE-RENDERS
  const [localValue, setLocalValue] = useState(value || '');
  const [isFocused, setIsFocused] = useState(false);

  // Sincronizar con prop value cuando cambia externamente
  React.useEffect(() => {
    if (!isFocused && value !== localValue) {
      setLocalValue(value || '');
    }
  }, [value, isFocused]);

  // 🔥 HANDLERS SIMPLES
  const handleChangeText = (text: string) => {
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

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {field.label}
        {field.required && <Text style={styles.required}> *</Text>}
      </Text>
      
      <TextInput
        style={[
          styles.input, 
          error && styles.inputError,
          isFocused && styles.inputFocused
        ]}
        value={localValue}
        onChangeText={handleChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={field.placeholder}
        placeholderTextColor="#999999"
        // 🔥 PROPS CRÍTICAS PARA ESTABILIDAD
        autoCorrect={false}
        autoCapitalize="sentences"
        keyboardType="default"
        returnKeyType="done"
        blurOnSubmit={true}
        autoComplete="off"
        textContentType="none"
        importantForAutofill="no"
        autoFocus={false}
      />
      
      {error && <Text style={styles.errorText}>{error}</Text>}
      {field.helperText && !error && (
        <Text style={styles.helperText}>{field.helperText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E9ECEF',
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
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#495057',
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
  errorText: {
    fontSize: 12,
    color: '#DC3545',
    marginTop: 4,
  },
  helperText: {
    fontSize: 12,
    color: '#6C757D',
    marginTop: 4,
    fontStyle: 'italic',
  },
});