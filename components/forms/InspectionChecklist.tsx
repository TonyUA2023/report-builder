import React from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

export interface ChecklistData {
  hasDeviations: boolean;
  hasObservations: boolean;
  fieldConditionsOk: boolean;
  hasUnsafeConditions: boolean;
  needsPreAuth: boolean;
  workStopped: boolean;
}

interface InspectionChecklistProps {
  data: ChecklistData;
  onChange: (data: ChecklistData) => void;
}

export const InspectionChecklist: React.FC<InspectionChecklistProps> = ({
  data,
  onChange,
}) => {
  const updateField = (field: keyof ChecklistData, value: boolean) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const checklistItems = [
    {
      key: 'hasDeviations',
      label: 'DEVIATIONS FROM THE DESIGN DOCUMENTS',
      description: 'Any significant deviations from approved plans',
    },
    {
      key: 'hasObservations',
      label: 'ANY SIGNIFICANT OBSERVATIONS/CONTRADICTING ANTICIPATED FIELD CONDITIONS',
      description: 'Unexpected field conditions that contradict design assumptions',
    },
    {
      key: 'fieldConditionsOk',
      label: 'NO FIELD CONDITIONS NOTED',
      description: 'Field conditions are as expected per design documents',
    },
    {
      key: 'hasUnsafeConditions',
      label: 'ANY UNSAFE JOB CONDITIONS',
      description: 'Safety concerns that need immediate attention',
    },
    {
      key: 'needsPreAuth',
      label: 'ANY PRE-ACTIONS TAKEN TO MAINTAIN SAFE CONDITIONS',
      description: 'Preventive actions taken to ensure safety',
    },
    {
      key: 'workStopped',
      label: 'IF WORK WAS STOPPED FOR ANY REASON',
      description: 'Work stoppage due to safety or compliance issues',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>DESCRIPTION OF SECTION INSPECTION</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.instructions}>
          CHECK BELOW ANY APPLICABLE OCCURRENCES OBSERVED
        </Text>

        {checklistItems.map((item) => (
          <View key={item.key} style={styles.checkItem}>
            <View style={styles.checkContent}>
              <Text style={styles.checkLabel}>{item.label}</Text>
              <Text style={styles.checkDescription}>{item.description}</Text>
            </View>
            <Switch
              value={data[item.key as keyof ChecklistData]}
              onValueChange={(value) => updateField(item.key as keyof ChecklistData, value)}
              trackColor={{ false: '#E5E5E7', true: '#FF6B35' }}
              thumbColor="#FFFFFF"
              style={styles.switch}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    backgroundColor: '#FFE5DB',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  instructions: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8E8E93',
    marginBottom: 16,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  checkItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F2',
  },
  checkContent: {
    flex: 1,
    marginRight: 16,
  },
  checkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  checkDescription: {
    fontSize: 12,
    color: '#8E8E93',
    fontStyle: 'italic',
  },
  switch: {
    marginTop: 4,
  },
});