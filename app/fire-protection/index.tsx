// app/fire-protection/index.tsx - FIRE PROTECTION / LIFE SAFETY INDEX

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

interface FireProtectionCategory {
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

const fireProtectionCategories: FireProtectionCategory[] = [
  {
    id: 'sprinklers-standpipes',
    title: 'Sprinklers & Standpipes',
    subtitle: 'Sprinkler systems and standpipe installations',
    icon: 'water-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'smoke-control-exhaust',
    title: 'Smoke Control / Exhaust',
    subtitle: 'Smoke management and exhaust systems',
    icon: 'cloud-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'emergency-generators',
    title: 'Emergency Generators',
    subtitle: 'Emergency power generation systems',
    icon: 'flash-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'firestopping',
    title: 'Firestopping (Penetrations & Joints)',
    subtitle: 'Fire-resistant sealing systems',
    icon: 'shield-checkmark-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'fireproofing',
    title: 'Fireproofing (Spray & Intumescent Coatings)',
    subtitle: 'Structural fire protection coatings',
    icon: 'brush-outline',
    iconType: 'ion',
    isAvailable: true
  }
];

export default function FireProtectionScreen() {
  const router = useRouter();

  const handleCategoryPress = (category: FireProtectionCategory) => {
    if (!category.isAvailable) {
      return;
    }

    if (category.hasSubcategories) {
      router.push(`/fire-protection/${category.id}`);
    } else {
      router.push(`/forms/dynamic/${category.id}`);
    }
  };

  const renderIcon = (category: FireProtectionCategory) => {
    const iconSize = 28;
    const iconColor = category.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (category.iconType === 'ion') {
      return <Ionicons name={category.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={category.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = fireProtectionCategories.filter(cat => cat.isAvailable).length;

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
        <Text style={styles.headerTitle}>Fire Protection</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {fireProtectionCategories.length} available</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {fireProtectionCategories.map((category) => (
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

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Available sections are ready to use. Others are in development.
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
    color: '#2C3E50',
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
    color: '#007AFF',
    marginTop: 4,
  },
  disabledText: {
    color: '#C7C7CC',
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