// app/structural/precast-concrete/index.tsx

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

interface PrecastConcreteCategory {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  isAvailable?: boolean;
  description?: string;
}

// Precast Concrete Categories (2.1 - 2.2)
const precastConcreteCategories: PrecastConcreteCategory[] = [
  {
    id: 'precast-concrete',
    number: '2.1',
    title: 'Precast Concrete',
    subtitle: 'Precast elements fabrication and erection',
    icon: 'cube',
    iconType: 'ion',
    isAvailable: true,
    description: 'Inspection of precast concrete elements including panels, beams, columns, and connections'
  },
  {
    id: 'prestressed-concrete',
    number: '2.2',
    title: 'Prestressed Concrete',
    subtitle: 'Prestressed and post-tensioned elements',
    icon: 'infinite',
    iconType: 'ion',
    isAvailable: true,
    description: 'Inspection of prestressed concrete elements including post-tensioning systems and prestressed beams'
  }
];

export default function PrecastConcreteScreen(): JSX.Element {
  const router = useRouter();

  const handleCategoryPress = (category: PrecastConcreteCategory): void => {
    if (!category.isAvailable) {
      return;
    }

    // Navigate directly to the dynamic form for each inspection type
    router.push(`/forms/dynamic/${category.id}`);
  };

  const renderIcon = (category: PrecastConcreteCategory): JSX.Element => {
    const iconSize = 24;
    const iconColor = category.isAvailable ? '#2C3E50' : '#C7C7CC';

    try {
      if (category.iconType === 'ion') {
        return (
          <Ionicons 
            name={category.icon as keyof typeof Ionicons.glyphMap} 
            size={iconSize} 
            color={iconColor} 
          />
        );
      } else {
        return (
          <MaterialCommunityIcons 
            name={category.icon as keyof typeof MaterialCommunityIcons.glyphMap} 
            size={iconSize} 
            color={iconColor} 
          />
        );
      }
    } catch (error) {
      // Fallback icon if the specified icon doesn't exist
      return (
        <Ionicons 
          name="cube-outline" 
          size={iconSize} 
          color={iconColor} 
        />
      );
    }
  };

  const availableCount = precastConcreteCategories.filter(cat => cat.isAvailable).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={24} color="#2C3E50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Precast Concrete</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {precastConcreteCategories.length} inspection types available</Text>
        </View>

        {/* Precast Concrete Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Precast & Prestressed Elements</Text>
          
          <View style={styles.categoriesGrid}>
            {precastConcreteCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  category.isAvailable && styles.availableCard
                ]}
                onPress={() => handleCategoryPress(category)}
                activeOpacity={category.isAvailable ? 0.7 : 1}
                accessibilityLabel={`${category.title} - ${category.isAvailable ? 'Available' : 'Coming soon'}`}
                accessibilityRole="button"
              >
                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <View style={styles.iconContainer}>
                      {renderIcon(category)}
                    </View>
                    <Text style={styles.categoryNumber}>{category.number}</Text>
                  </View>
                  
                  <View style={styles.textContainer}>
                    <Text style={[
                      styles.categoryTitle,
                      !category.isAvailable && styles.disabledText
                    ]}>
                      {category.title}
                    </Text>
                    {category.subtitle && (
                      <Text style={[
                        styles.categorySubtitle,
                        !category.isAvailable && styles.disabledText
                      ]}>
                        {category.subtitle}
                      </Text>
                    )}
                    {category.description && (
                      <Text style={[
                        styles.categoryDescription,
                        !category.isAvailable && styles.disabledText
                      ]}>
                        {category.description}
                      </Text>
                    )}
                  </View>

                  <View style={styles.cardFooter}>
                    {category.isAvailable ? (
                      <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>AVAILABLE</Text>
                      </View>
                    ) : (
                      <View style={[styles.statusBadge, styles.comingSoonBadge]}>
                        <Text style={[styles.statusText, styles.comingSoonText]}>COMING SOON</Text>
                      </View>
                    )}
                    
                    {category.isAvailable && (
                      <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#007AFF" />
            <Text style={styles.infoText}>
              Precast concrete inspections cover fabrication, quality control, transportation, 
              erection, and connection procedures for precast and prestressed elements.
            </Text>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Inspection Features</Text>
            <View style={styles.featuresList}>
              <Text style={styles.featureItem}>• Fabrication quality control checklists</Text>
              <Text style={styles.featureItem}>• Connection details and tolerances</Text>
              <Text style={styles.featureItem}>• Prestressing force verification</Text>
              <Text style={styles.featureItem}>• Erection sequence documentation</Text>
              <Text style={styles.featureItem}>• Photo documentation with GPS tagging</Text>
              <Text style={styles.featureItem}>• Automated report generation</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2C3E50',
  },
  scrollContent: {
    padding: 20,
  },
  statsCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 32,
  },
  statsNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: '#2C3E50',
  },
  statsLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
    paddingLeft: 4,
  },
  categoriesGrid: {
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  availableCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  cardContent: {
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  textContainer: {
    gap: 4,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
  },
  categorySubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  categoryDescription: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
  },
  comingSoonBadge: {
    backgroundColor: '#F5F5F5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#27AE60',
  },
  comingSoonText: {
    color: '#8E8E93',
  },
  disabledText: {
    color: '#C7C7CC',
  },
  infoSection: {
    marginTop: 16,
    gap: 16,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#F0F8FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#007AFF',
    lineHeight: 20,
  },
  featuresCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  featuresList: {
    gap: 8,
  },
  featureItem: {
    fontSize: 14,
    color: '#2C3E50',
    lineHeight: 20,
  },
});