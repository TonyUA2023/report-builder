// app/structural/reinforcement/index.tsx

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

interface ReinforcementCategory {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  hasSubcategories?: boolean;
  isAvailable?: boolean;
  itemCount?: number;
  availableItems?: number;
}

// Categoría principal de Footings (1.1)
const footingsCategory: ReinforcementCategory = {
  id: 'footings',
  number: '1.1',
  title: 'Footings',
  subtitle: '9 footing types available',
  icon: 'layers-outline',
  iconType: 'ion',
  hasSubcategories: true,
  isAvailable: true,
  itemCount: 9,
  availableItems: 9
};

// Elementos estructurales individuales (1.2 - 1.23)
const structuralElements: ReinforcementCategory[] = [
  {
    id: 'pile-cap',
    number: '1.2',
    title: 'Pile Caps',
    icon: 'cube-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'grade-beams',
    number: '1.3',
    title: 'Grade Beams',
    icon: 'remove-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'tie-beams',
    number: '1.4',
    title: 'Tie Beams',
    icon: 'link-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'columns',
    number: '1.5',
    title: 'Columns',
    icon: 'square-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'beams',
    number: '1.6',
    title: 'Beams',
    icon: 'remove',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'slabs',
    number: '1.7',
    title: 'Slabs (One-Way, Two-Way, Flat, Waffle)',
    icon: 'view-dashboard',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'shear-walls',
    number: '1.8',
    title: 'Shear Walls',
    icon: 'wall',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'core-walls',
    number: '1.9',
    title: 'Core Walls',
    icon: 'domain',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'retaining-walls',
    number: '1.10',
    title: 'Retaining Walls',
    icon: 'fence',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'basement-walls',
    number: '1.11',
    title: 'Basement Walls',
    icon: 'home-floor-b',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'ramp-slabs',
    number: '1.12',
    title: 'Ramp Slabs',
    icon: 'trending-up-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'staircases',
    number: '1.13',
    title: 'Staircases (Cast-in-Place)',
    icon: 'stats-chart-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'drop-panels',
    number: '1.14',
    title: 'Drop Panels / Haunches',
    icon: 'arrow-down-circle-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'cantilevered-slabs',
    number: '1.15',
    title: 'Cantilevered Slabs/Beams',
    icon: 'exit-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'spandrel-beams',
    number: '1.16',
    title: 'Spandrel Beams',
    icon: 'crop',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'upstand-walls',
    number: '1.17',
    title: 'Upstand Walls / Plinths',
    icon: 'arrow-up-circle-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'elevator-pit-walls',
    number: '1.18',
    title: 'Elevator Pit Walls & Slabs',
    icon: 'elevator',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'concrete-pads',
    number: '1.19',
    title: 'Concrete Pads',
    icon: 'stop-circle-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'slab-openings',
    number: '1.20',
    title: 'Slab Openings with Reinforced Edges',
    icon: 'radio-button-off-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'construction-joints',
    number: '1.21',
    title: 'Construction Joints',
    icon: 'link-variant',
    iconType: 'material',
    isAvailable: true
  },
  {
    id: 'embed-plates',
    number: '1.22',
    title: 'Embed Plates / Anchors',
    icon: 'push-pin-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'epoxy-dowels',
    number: '1.23',
    title: 'Epoxy Dowels (Post-Installed)',
    icon: 'build-outline',
    iconType: 'ion',
    isAvailable: false
  }
];

export default function ReinforcementPlacementScreen() {
  const router = useRouter();

  const handleItemPress = (item: ReinforcementCategory) => {
    if (!item.isAvailable) {
      return;
    }

    if (item.hasSubcategories) {
      // Navegar a subcategorías de footings
      router.push(`/structural/reinforcement/footings`);
    } else {
      // Navegar directamente al formulario
      router.push(`/forms/dynamic/${item.id}`);
    }
  };

  const renderIcon = (item: ReinforcementCategory) => {
    const iconSize = 24;
    const iconColor = item.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (item.iconType === 'ion') {
      return <Ionicons name={item.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={item.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = [footingsCategory, ...structuralElements].filter(item => item.isAvailable).length;
  const totalCount = 1 + structuralElements.length;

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
        <Text style={styles.headerTitle}>Reinforcement Placement</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {totalCount} categories available</Text>
        </View>

        {/* Footings Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Foundation Elements</Text>
          
          <TouchableOpacity
            style={[styles.categoryCard, styles.availableCard]}
            onPress={() => handleItemPress(footingsCategory)}
            activeOpacity={0.7}
          >
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                {renderIcon(footingsCategory)}
              </View>
              
              <View style={styles.textContainer}>
                <View style={styles.titleRow}>
                  <Text style={styles.categoryNumber}>{footingsCategory.number}</Text>
                  <Text style={styles.categoryTitle}>{footingsCategory.title}</Text>
                </View>
                <Text style={styles.categorySubtitle}>{footingsCategory.subtitle}</Text>
                <Text style={styles.subcategoryInfo}>
                  {footingsCategory.availableItems}/{footingsCategory.itemCount} types available
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Structural Elements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Structural Elements</Text>
          
          <View style={styles.elementsGrid}>
            {structuralElements.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.categoryCard,
                  item.isAvailable && styles.availableCard
                ]}
                onPress={() => handleItemPress(item)}
                activeOpacity={item.isAvailable ? 0.7 : 1}
              >
                <View style={styles.cardContent}>
                  <View style={styles.iconContainer}>
                    {renderIcon(item)}
                  </View>
                  
                  <View style={styles.textContainer}>
                    <View style={styles.titleRow}>
                      <Text style={styles.categoryNumber}>{item.number}</Text>
                      <Text style={[
                        styles.categoryTitle,
                        !item.isAvailable && styles.disabledText
                      ]}>
                        {item.title}
                      </Text>
                    </View>
                    {item.subtitle && (
                      <Text style={[
                        styles.categorySubtitle,
                        !item.isAvailable && styles.disabledText
                      ]}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>

                  {item.isAvailable && (
                    <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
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
  elementsGrid: {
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
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  categoryNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginRight: 8,
    minWidth: 32,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2C3E50',
    flex: 1,
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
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
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
});