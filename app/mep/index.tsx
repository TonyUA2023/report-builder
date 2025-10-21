// app/mep/index.tsx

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

interface MEPCategory {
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

const mepCategories: MEPCategory[] = [
  {
    id: 'hvac-mechanical',
    title: 'HVAC Mechanical',
    subtitle: 'Ductwork, Indoor & Outdoor Units',
    icon: 'thermometer-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: true,
    itemCount: 3,
    availableItems: 3
  },
  {
    id: 'piping-systems',
    title: 'Fuel / Steam / Gas / Water Piping',
    subtitle: 'All Piping Systems',
    icon: 'water-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  },
  {
    id: 'drainage-systems',
    title: 'Sewage / Stormwater / Non-Potable',
    subtitle: 'Drainage & Water Systems',
    icon: 'funnel-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  },
  {
    id: 'vent-systems',
    title: 'Vent Systems in Ducts / Plenums',
    subtitle: 'Ventilation Systems',
    icon: 'options-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: false,
    itemCount: 1,
    availableItems: 1
  }
];

export default function MEPScreen() {
  const router = useRouter();

  const handleCategoryPress = (category: MEPCategory) => {
    if (!category.isAvailable) {
      return;
    }

    if (category.hasSubcategories) {
      if (category.id === 'hvac-mechanical') {
        router.push(`/mep/hvac-mechanical`);
      }
    } else {
      router.push(`/forms/dynamic/${category.id}`);
    }
  };

  const renderIcon = (category: MEPCategory) => {
    const iconSize = 28;
    const iconColor = category.isAvailable ? '#9B59B6' : '#C7C7CC';

    if (category.iconType === 'ion') {
      return <Ionicons name={category.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={category.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = mepCategories.filter(cat => cat.isAvailable).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#2C3E50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>MEP Systems</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {mepCategories.length} systems available</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {mepCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                category.isAvailable && styles.availableCard
              ]}
              onPress={() => handleCategoryPress(category)}
              activeOpacity={category.isAvailable ? 0.7 : 1}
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
          ))}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#9B59B6" />
            <Text style={styles.infoText}>
              MEP (Mechanical, Electrical, Plumbing) inspections cover all building systems 
              including HVAC, plumbing, electrical, and fire safety systems. Each category 
              contains specialized inspection forms and procedures.
            </Text>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>Inspection Features</Text>
            <View style={styles.featuresList}>
              <Text style={styles.featureItem}>• System performance verification</Text>
              <Text style={styles.featureItem}>• Code compliance documentation</Text>
              <Text style={styles.featureItem}>• Installation quality checks</Text>
              <Text style={styles.featureItem}>• Equipment specifications</Text>
              <Text style={styles.featureItem}>• Photo documentation with GPS</Text>
              <Text style={styles.featureItem}>• Automated report generation</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Available sections are ready to use. Additional MEP systems are in development.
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
    marginBottom: 24,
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
    borderWidth: 1,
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
    color: '#9B59B6',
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