// components/forms/fields/RepeatableField.tsx

import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useMemo, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { FieldConfig, RepeatableGroupData, RepeatableItem } from '../../../config/inspections/types';
import { CheckboxField } from './CheckboxField';
import { DateField } from './DateField';
import { DropdownField } from './DropdownField';
import { NumberField } from './NumberField';
import { PhotoField } from './PhotoField';
import { TextAreaField } from './TextAreaField';
import { TextField } from './TextField';

interface RepeatableFieldProps {
  field: FieldConfig;
  value: RepeatableGroupData;
  error?: string;
  onValueChange: (value: RepeatableGroupData) => void;
  formData: Record<string, any>;
}

export const RepeatableField: React.FC<RepeatableFieldProps> = ({
  field,
  value,
  error,
  onValueChange,
  formData
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // 🔥 INICIALIZAR GRUPO SI NO EXISTE
  const groupData = useMemo(() => {
    if (!value || !value.items) {
      const initialData: RepeatableGroupData = {
        groupId: field.id,
        items: [],
        nextIndex: 0,
        editMode: false
      };
      
      // Auto-expandir el primer item si está configurado
      if (field.autoExpand !== false && field.minItems && field.minItems > 0) {
        initialData.items = [{
          id: `${field.id}_0`,
          index: 0,
          data: {},
          expanded: true
        }];
        initialData.nextIndex = 1;
      }
      
      return initialData;
    }
    return value;
  }, [value, field.id, field.autoExpand, field.minItems]);

  // 🔥 AGREGAR NUEVO ITEM
  const handleAddItem = useCallback(() => {
    const maxItems = field.maxItems || 10;
    
    if (groupData.items.length >= maxItems) {
      Alert.alert(
        'Maximum Items Reached',
        `You can only add up to ${maxItems} items.`,
        [{ text: 'OK' }]
      );
      return;
    }

    const newItem: RepeatableItem = {
      id: `${field.id}_${groupData.nextIndex}`,
      index: groupData.nextIndex,
      data: {},
      expanded: true
    };

    const updatedData: RepeatableGroupData = {
      ...groupData,
      items: [...groupData.items, newItem],
      nextIndex: groupData.nextIndex + 1
    };

    // Expandir el nuevo item automáticamente
    setExpandedItems(prev => new Set([...prev, newItem.id]));
    
    onValueChange(updatedData);
  }, [field.id, field.maxItems, groupData, onValueChange]);

  // 🔥 REMOVER ITEM
  const handleRemoveItem = useCallback((itemId: string) => {
    const minItems = field.minItems || 0;
    
    if (groupData.items.length <= minItems) {
      Alert.alert(
        'Minimum Items Required',
        `You must have at least ${minItems} item(s).`,
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item? All data will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            const updatedData: RepeatableGroupData = {
              ...groupData,
              items: groupData.items.filter(item => item.id !== itemId)
            };
            
            // Remover de items expandidos
            setExpandedItems(prev => {
              const newSet = new Set(prev);
              newSet.delete(itemId);
              return newSet;
            });
            
            onValueChange(updatedData);
          }
        }
      ]
    );
  }, [field.minItems, groupData, onValueChange]);

  // 🔥 TOGGLE EXPANSIÓN DE ITEM
  const handleToggleExpand = useCallback((itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  }, []);

  // 🔥 ACTUALIZAR DATOS DE ITEM
  const handleItemFieldChange = useCallback((itemId: string, fieldId: string, fieldValue: any) => {
    const updatedData: RepeatableGroupData = {
      ...groupData,
      items: groupData.items.map(item => {
        if (item.id === itemId) {
          return {
            ...item,
            data: {
              ...item.data,
              [fieldId]: fieldValue
            }
          };
        }
        return item;
      })
    };
    
    onValueChange(updatedData);
  }, [groupData, onValueChange]);

  // 🔥 RENDERIZAR CAMPO INDIVIDUAL
  const renderItemField = useCallback((
    itemField: FieldConfig,
    item: RepeatableItem,
    fieldValue: any,
    fieldError?: string
  ) => {
    const uniqueKey = `${item.id}_${itemField.id}`;
    
    const commonProps = {
      field: itemField,
      value: fieldValue,
      error: fieldError,
      onValueChange: (value: any) => handleItemFieldChange(item.id, itemField.id, value),
    };

    switch (itemField.type) {
      case 'text':
        return <TextField key={uniqueKey} {...commonProps} />;
      case 'textArea':
        return <TextAreaField key={uniqueKey} {...commonProps} />;
      case 'number':
        return <NumberField key={uniqueKey} {...commonProps} />;
      case 'dropdown':
        return <DropdownField key={uniqueKey} {...commonProps} />;
      case 'checkbox':
        return (
          <CheckboxField
            key={uniqueKey}
            label={itemField.label}
            value={Boolean(fieldValue)}
            onChange={(value: boolean) => handleItemFieldChange(item.id, itemField.id, value)}
            error={fieldError}
            required={itemField.required}
            helperText={itemField.helperText}
          />
        );
      case 'date':
        return <DateField key={uniqueKey} {...commonProps} />;
      case 'photo':
        return <PhotoField key={uniqueKey} {...commonProps} />;
      default:
        return (
          <View key={uniqueKey} style={styles.unknownField}>
            <Text>Unknown field type: {itemField.type}</Text>
          </View>
        );
    }
  }, [handleItemFieldChange]);

  // 🔥 RENDERIZAR ITEM INDIVIDUAL
  const renderItem = useCallback((item: RepeatableItem, index: number) => {
    const isExpanded = expandedItems.has(item.id);
    const itemTitle = item.title || `${field.label} ${index + 1}`;
    
    // Calcular completitud del item
    const templateFields = field.fieldTemplate || [];
    const filledFields = templateFields.filter(f => 
      item.data[f.id] && item.data[f.id] !== ''
    ).length;
    const completionPercentage = templateFields.length > 0 
      ? Math.round((filledFields / templateFields.length) * 100) 
      : 0;

    return (
      <View key={item.id} style={styles.itemContainer}>
        {/* 🔥 HEADER DEL ITEM */}
        <TouchableOpacity
          style={styles.itemHeader}
          onPress={() => handleToggleExpand(item.id)}
        >
          <View style={styles.itemHeaderLeft}>
            <Ionicons
              name={isExpanded ? 'chevron-down' : 'chevron-forward'}
              size={20}
              color="#007AFF"
            />
            <Text style={styles.itemTitle}>{itemTitle}</Text>
            <View style={styles.completionBadge}>
              <Text style={styles.completionText}>{completionPercentage}%</Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.removeButton}
            onPress={() => handleRemoveItem(item.id)}
          >
            <Ionicons name="trash-outline" size={18} color="#DC3545" />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* 🔥 CAMPOS DEL ITEM (EXPANDIBLES) */}
        {isExpanded && (
          <View style={styles.itemContent}>
            {field.fieldTemplate?.map(itemField => {
              const fieldValue = item.data[itemField.id];
              const fieldError = undefined; // TODO: Implementar validación por item
              
              return renderItemField(itemField, item, fieldValue, fieldError);
            })}
          </View>
        )}
      </View>
    );
  }, [
    expandedItems,
    field.label,
    field.fieldTemplate,
    handleToggleExpand,
    handleRemoveItem,
    renderItemField
  ]);

  return (
    <View style={styles.container}>
      {/* 🔥 HEADER DEL GRUPO */}
      <View style={styles.groupHeader}>
        <Text style={styles.groupTitle}>{field.label}</Text>
        {field.description && (
          <Text style={styles.groupDescription}>{field.description}</Text>
        )}
        
        <View style={styles.groupStats}>
          <Text style={styles.statsText}>
            {groupData.items.length} item(s)
            {field.maxItems && ` (max ${field.maxItems})`}
          </Text>
        </View>
      </View>

      {/* 🔥 ERROR MESSAGE */}
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={16} color="#DC3545" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* 🔥 LISTA DE ITEMS */}
      <ScrollView style={styles.itemsList} nestedScrollEnabled={true}>
        {groupData.items.map((item, index) => renderItem(item, index))}
        
        {/* 🔥 MENSAJE CUANDO NO HAY ITEMS */}
        {groupData.items.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="add-circle-outline" size={48} color="#8E8E93" />
            <Text style={styles.emptyText}>No items added yet</Text>
            <Text style={styles.emptySubtext}>
              Tap "{field.addButtonText || 'ADD MORE'}" to get started
            </Text>
          </View>
        )}
      </ScrollView>

      {/* 🔥 BOTÓN "ADD MORE" */}
      <TouchableOpacity
        style={[
          styles.addButton,
          groupData.items.length >= (field.maxItems || 10) && styles.addButtonDisabled
        ]}
        onPress={handleAddItem}
        disabled={groupData.items.length >= (field.maxItems || 10)}
      >
        <Ionicons name="add" size={20} color="#FFFFFF" />
        <Text style={styles.addButtonText}>
          {field.addButtonText || 'ADD MORE'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  groupHeader: {
    marginBottom: 16,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginBottom: 4,
  },
  groupDescription: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 8,
  },
  groupStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 12,
    color: '#8E8E93',
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#DC3545',
    flex: 1,
  },
  itemsList: {
    maxHeight: 400, // Limitar altura para evitar scroll infinito
  },
  itemContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E5E7',
    overflow: 'hidden',
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  itemHeaderLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212529',
    flex: 1,
  },
  completionBadge: {
    backgroundColor: '#E8F4FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  completionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
  },
  removeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#FFE6E6',
  },
  itemContent: {
    padding: 16,
    gap: 16,
  },
  unknownField: {
    backgroundColor: '#FFE6E6',
    padding: 16,
    borderRadius: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 8,
    marginTop: 8,
  },
  addButtonDisabled: {
    backgroundColor: '#8E8E93',
    opacity: 0.6,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});