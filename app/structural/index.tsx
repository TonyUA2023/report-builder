// app/structural/index.tsx - UPDATED WITH PRECAST CONCRETE ENABLED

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

interface StructuralCategory {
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

const structuralCategories: StructuralCategory[] = [
  {
    id: 'reinforcement',
    title: 'Reinforcement Placement',
    subtitle: 'Rebar & Concrete',
    icon: 'grid-outline',
    iconType: 'ion',
    isAvailable: true,
    hasSubcategories: true,
    itemCount: 23,
    availableItems: 23
  },
  {
    id: 'precast-concrete',
    title: 'Precast Concrete',
    subtitle: 'Precast Elements',
    icon: 'cube-outline',
    iconType: 'ion',
    isAvailable: true, // ✅ ENABLED - Precast concrete is now available
    hasSubcategories: true,
    itemCount: 2,
    availableItems: 2
  },
  {
    id: 'structural-steel-welding',
    title: 'Structural Steel - Welding',
    subtitle: 'Steel Frame',
    icon: 'construct-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'post-installed-anchors',
    title: 'Post Installed Anchors',
    subtitle: 'Anchor Systems',
    icon: 'link-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'masonry-cmu-systems',
    title: 'Masonry/CMU Systems',
    subtitle: 'Block & Brick',
    icon: 'apps-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'wood-framing-trusses',
    title: 'Wood Framing & Trusses',
    subtitle: 'Timber Construction',
    icon: 'leaf-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'seismic-anchorage',
    title: 'Seismic Anchorage',
    subtitle: 'Earthquake Systems',
    icon: 'pulse-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'open-web-steel-joists',
    title: 'Open Web Steel Joist',
    subtitle: 'Steel Joist Systems',
    icon: 'triangle-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'cold-formed-steel-framing',
    title: 'Cold Formed Steel',
    subtitle: 'Light Gauge Steel',
    icon: 'layers-outline',
    iconType: 'ion',
    isAvailable: true
  }
];

export default function StructuralScreen() {
  const router = useRouter();

  const handleCategoryPress = (category: StructuralCategory) => {
    if (!category.isAvailable) {
      return;
    }

    if (category.hasSubcategories) {
      if (category.id === 'reinforcement') {
        router.push(`/structural/reinforcement`);
      } else if (category.id === 'precast-concrete') {
        router.push(`/structural/precast-concrete`);
      }
    } else {
      router.push(`/forms/dynamic/${category.id}`);
    }
  };

  const renderIcon = (category: StructuralCategory) => {
    const iconSize = 28;
    const iconColor = category.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (category.iconType === 'ion') {
      return <Ionicons name={category.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={category.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = structuralCategories.filter(cat => cat.isAvailable).length;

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
        <Text style={styles.headerTitle}>Structural</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {structuralCategories.length} available</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {structuralCategories.map((category) => (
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