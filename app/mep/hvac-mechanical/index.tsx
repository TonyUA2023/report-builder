// app/mep/hvac-mechanical/index.tsx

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

interface HVACCategory {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  isAvailable?: boolean;
  description?: string;
}

// HVAC Mechanical Categories (1.1 - 1.3)
const hvacCategories: HVACCategory[] = [
  {
    id: 'ductwork',
    number: '1.1',
    title: 'Ductwork',
    subtitle: 'Supply, return and exhaust ductwork systems',
    icon: 'grid-outline',
    iconType: 'ion',
    isAvailable: true,
    description: 'Inspection of HVAC ductwork installation, sealing, insulation, and connections'
  },
  {
    id: 'mechanical-indoor-units',
    number: '1.2',
    title: 'Mechanical Indoor Units',
    subtitle: 'FCUs, AHUs, and other indoor mechanical equipment',
    icon: 'cube-outline',
    iconType: 'ion',
    isAvailable: true,
    description: 'Inspection of fan coil units, air handling units, and indoor HVAC equipment'
  },
  {
    id: 'mechanical-outdoor-units',
    number: '1.3',
    title: 'Mechanical Outdoor Units',
    subtitle: 'RTUs, condensers, and outdoor equipment',
    icon: 'business-outline',
    iconType: 'ion',
    isAvailable: true,
    description: 'Inspection of rooftop units, condensers, and outdoor mechanical equipment'
  }
];

const ICON_SIZE = 24;
const FALLBACK_ICON = 'settings-outline';

export default function HVACMechanicalScreen(): JSX.Element {
  const router = useRouter();

  // Memoize available count calculation
  const availableCount = useMemo(() => 
    hvacCategories.filter(cat => cat.isAvailable).length,
    []
  );

  const handleCategoryPress = (category: HVACCategory): void => {
    if (!category.isAvailable) {
      return;
    }

    // Navigate directly to the dynamic form for each inspection type
    router.push(`/forms/dynamic/${category.id}`);
  };

  const handleBackPress = (): void => {
    router.back();
  };

  const renderIcon = (category: HVACCategory): JSX.Element => {
    const iconColor = category.isAvailable ? '#9B59B6' : '#C7C7CC';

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

  const renderCategoryCard = (category: HVACCategory) => (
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
          <View style={[
            styles.statusBadge,
            !category.isAvailable && styles.comingSoonBadge
          ]}>
            <Text style={[
              styles.statusText,
              !category.isAvailable && styles.comingSoonText
            ]}>
              {category.isAvailable ? 'AVAILABLE' : 'COMING SOON'}
            </Text>
          </View>

          {category.isAvailable && (
            <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>HVAC Mechanical</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>
            of {hvacCategories.length} inspection types available
          </Text>
        </View>

        {/* HVAC Mechanical Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mechanical Systems</Text>

          <View style={styles.categoriesGrid}>
            {hvacCategories.map(renderCategoryCard)}
          </View>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#9B59B6" />
            <Text style={styles.infoText}>
              HVAC Mechanical inspections cover heating, ventilation, and air conditioning
              equipment including ductwork, indoor units, and outdoor equipment installation
              and performance verification.
            </Text>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Inspection Features</Text>
            <View style={styles.featuresList}>
              <Text style={styles.featureItem}>• Equipment installation verification</Text>
              <Text style={styles.featureItem}>• Ductwork integrity and sealing checks</Text>
              <Text style={styles.featureItem}>• Airflow and pressure testing</Text>
              <Text style={styles.featureItem}>• Control system functionality</Text>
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
    marginBottom: 32,
  },
  statsNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: '#9B59B6',
  },
  statsLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 4,
    textAlign: 'center',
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
    borderWidth: StyleSheet.hairlineWidth,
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
    color: '#9B59B6',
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
    backgroundColor: '#F5F3FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#9B59B6',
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