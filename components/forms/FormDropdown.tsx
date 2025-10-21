import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface FormDropdownProps {
    label: string;
    value: string;
    placeholder?: string;
    required?: boolean;
    error?: string;
    onPress: () => void;
}

export const FormDropdown: React.FC<FormDropdownProps> = ({
    label,
    value,
    placeholder = 'Select an option',
    required = false,
    error,
    onPress,
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                {label} {required && <Text style={styles.required}>*</Text>}
            </Text>
            <TouchableOpacity
                style={[styles.dropdown, error && styles.dropdownError]}
                onPress={onPress}
                activeOpacity={0.7}
            >
                <Text style={[styles.value, !value && styles.placeholder]}>
                    {value || placeholder}
                </Text>
                {/* --- ICONO CAMBIADO AQUÍ --- */}
                <Ionicons name="menu" size={24} color="#8E8E93" />
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#2C3E50',
        marginBottom: 8,
    },
    required: {
        color: '#E74C3C',
    },
    dropdown: {
        borderWidth: 1,
        borderColor: '#E5E5E7',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FAFAFA',
    },
    dropdownError: {
        borderColor: '#E74C3C',
    },
    value: {
        fontSize: 16,
        color: '#2C3E50',
        flex: 1,
    },
    placeholder: {
        color: '#8E8E93',
    },
    errorText: {
        fontSize: 12,
        color: '#E74C3C',
        marginTop: 4,
    },
});