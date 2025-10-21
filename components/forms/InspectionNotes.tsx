import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export interface NotesData {
  notes: string;
  inspector: string;
  supervisorSignature?: string;
}

interface InspectionNotesProps {
  data: NotesData;
  onChange: (data: NotesData) => void;
}

export const InspectionNotes: React.FC<InspectionNotesProps> = ({
  data,
  onChange,
}) => {
  const updateField = (field: keyof NotesData, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Notes</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.notesContainer}>
          <TextInput
            style={styles.notesInput}
            value={data.notes}
            onChangeText={(text) => updateField('notes', text)}
            placeholder="Enter any additional notes, observations, or recommendations..."
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            Note: Information and clarification on results of the inspections are included in this report to aid field supervision. This report does not relieve the contractor or subcontractor of the responsibility of proper construction supervision 
            and quality control procedures as required under applicable codes and technical specifications. This report is submitted in accordance with the professional engineer's board and special inspection rules and should not be used as an acceptance 
            or approval of items or services unless otherwise noted. For clarification on applied standards, approved plans and/or specifications contact architect/engineer of record. Conditions not accessible could not be inspected and are not part of this 
            inspection report. Non-conforming conditions will be re-inspected and reported in a subsequent report. This report refers to the items tested or inspected on the above date at the location(s) and area(s) identified and may not be indicative of the 
            materials, approved plans and/or other items or conditions not accessible on mentioned locations at the time of the inspection unless specifically stated.
          </Text>
        </View>

        <View style={styles.signatureSection}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Inspector</Text>
            <TextInput
              style={styles.input}
              value={data.inspector}
              onChangeText={(text) => updateField('inspector', text)}
              placeholder="Inspector name"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Supervisor's Signature</Text>
            <View style={styles.signaturePlaceholder}>
              <Text style={styles.signatureText}>
                {data.supervisorSignature || 'Digital signature will be added'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            6014 11th Avenue, Suite 312, Brooklyn, NY 11219 • Tel: 718 TECNICO • Fax: 718.732.2299
          </Text>
          <Text style={styles.footerText}>
            inspections@tecnico.nyc • www.tecnico.nyc
          </Text>
        </View>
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
    backgroundColor: '#F0F7FF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E7',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E3A5F',
  },
  content: {
    padding: 16,
  },
  notesContainer: {
    marginBottom: 16,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#2C3E50',
    backgroundColor: '#FAFAFA',
    minHeight: 150,
  },
  disclaimer: {
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  disclaimerText: {
    fontSize: 10,
    color: '#8E8E93',
    lineHeight: 14,
    textAlign: 'justify',
  },
  signatureSection: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#2C3E50',
    backgroundColor: '#FAFAFA',
  },
  signaturePlaceholder: {
    borderWidth: 1,
    borderColor: '#E5E5E7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 20,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  signatureText: {
    fontSize: 12,
    color: '#8E8E93',
    fontStyle: 'italic',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5E7',
    paddingTop: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 10,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 2,
  },
});