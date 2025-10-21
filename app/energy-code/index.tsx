// app/energy-code/index.tsx

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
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

interface EnergyCodeCategory {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  isAvailable: boolean;
  hasSubcategories?: boolean;
  itemCount?: number;
  availableItems?: number;
}

const energyCodeCategories: EnergyCodeCategory[] = [
  {
    id: 'tr8-insulation-lighting-air-sealing',
    title: 'TR8: Insulation / Lighting / Air Sealing',
    subtitle: 'Building envelope performance verification',
    icon: 'shield-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  },
  {
    id: 'hvac-system-controls',
    title: 'HVAC System Controls',
    subtitle: 'Mechanical system control verification',
    icon: 'settings-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  },
  {
    id: 'energy-metering-solar-ready',
    title: 'Energy Metering / Solar Ready',
    subtitle: 'Energy monitoring & renewable preparation',
    icon: 'sunny-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  },
  {
    id: 'tr1-preliminary-final-floor-signoffs',
    title: 'TR1: Preliminary / Final / Floor Signoffs',
    subtitle: 'Project milestone documentation',
    icon: 'document-text-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  }
];

const ICON_SIZE = 28;
const FALLBACK_ICON = 'settings-outline';

export default function EnergyCodeScreen(): JSX.Element {
  const router = useRouter();

  // Memoize available count calculation
  const availableCount = useMemo(() => 
    energyCodeCategories.filter(cat => cat.isAvailable).length,
    []
  );

  const handleCategoryPress = (category: EnergyCodeCategory): void => {
    if (!category.isAvailable) {
      return;
    }

    // Navigate directly to the dynamic form for each inspection type
    router.push(`/forms/dynamic/${category.id}`);
  };

  const handleBackPress = (): void => {
    router.back();
  };

  const renderIcon = (category: EnergyCodeCategory): JSX.Element => {
    const iconColor = category.isAvailable ? '#27AE60' : '#C7C7CC';

    try {
      const IconComponent = category.iconType === 'ion' ? Ionicons : MaterialCommunityIcons;
      return (
        <IconComponent
          name={category.icon as any}
          size={ICON_SIZE}
          color={iconColor}
        />
      );
    } catch (error) {
      // Fallback icon if the specified icon doesn't exist
      return (
        <Ionicons
          name={FALLBACK_ICON}
          size={ICON_SIZE}
          color={iconColor}
        />
      );
    }
  };

  const renderCategoryCard = (category: EnergyCodeCategory) => (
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
        <View style={styles.iconContainer}>
          {renderIcon(category)}
        </View>

        <View style={styles.textContainer}>
          <Text style={[
            styles.categoryTitle,
            !category.isAvailable && styles.disabledText
          ]}>
            {category.title}
          </Text>
          <Text style={[
            styles.categorySubtitle,
            !category.isAvailable && styles.disabledText
          ]}>
            {category.subtitle}
          </Text>
          {category.hasSubcategories && category.availableItems && (
            <Text style={styles.subcategoryInfo}>
              {category.availableItems}/{category.itemCount} items
            </Text>
          )}
        </View>

        {category.isAvailable && (
          <Ionicons
            name="chevron-forward"
            size={20}
            color="#8E8E93"
          />
        )}
      </View>
    </TouchableOpacity>
  );

  const complianceItems = [
    'NYC Energy Conservation Code (NYCECC)',
    'Local Law 97 (Building Emissions)',
    'ASHRAE 90.1 Energy Standard',
    'International Energy Conservation Code (IECC)',
    'NYC Green Building Standards'
  ];

  const featureItems = [
    'Building envelope performance testing',
    'HVAC system efficiency verification',
    'Lighting system compliance checks',
    'Air sealing and infiltration testing',
    'Energy monitoring system verification',
    'Solar readiness documentation',
    'Automated compliance reporting'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackPress}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={24} color="#2C3E50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Energy Code / Progress</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>
            of {energyCodeCategories.length} compliance areas available
          </Text>
        </View>

        <View style={styles.categoriesGrid}>
          {energyCodeCategories.map(renderCategoryCard)}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#27AE60" />
            <Text style={styles.infoText}>
              Energy Code compliance inspections ensure building systems meet energy efficiency
              requirements including insulation, lighting, HVAC controls, and renewable energy
              readiness. These inspections support sustainability goals and code compliance.
            </Text>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Compliance Features</Text>
            <View style={styles.featuresList}>
              {featureItems.map((item, index) => (
                <Text key={index} style={styles.featureItem}>
                  • {item}
                </Text>
              ))}
            </View>
          </View>

          <View style={styles.complianceCard}>
            <Text style={styles.complianceTitle}>Code References</Text>
            <View style={styles.complianceList}>
              {complianceItems.map((item, index) => (
                <Text key={index} style={styles.complianceItem}>
                  • {item}
                </Text>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Available compliance areas are ready for inspection. Additional energy code
            requirements are in development.
          </Text>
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
    borderBottomWidth: StyleSheet.hairlineWidth,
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
    marginBottom: 24,
  },
  statsNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: '#27AE60',
  },
  statsLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 4,
    textAlign: 'center',
  },
  categoriesGrid: {
    gap: 1,
  },
  categoryCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 8,
  },
  availableCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#F0F0F0',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2C3E50',
    marginBottom: 2,
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  subcategoryInfo: {
    fontSize: 12,
    color: '#27AE60',
    marginTop: 4,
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
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#27AE60',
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
  complianceCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  complianceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 12,
  },
  complianceList: {
    gap: 8,
  },
  complianceItem: {
    fontSize: 14,
    color: '#2C3E50',
    lineHeight: 20,
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
});