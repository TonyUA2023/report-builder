// app/structural/reinforcement/footings/index.tsx - UPDATED WITH STRIP FOOTING ENABLED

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

interface FootingType {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  configId: string;
  isAvailable: boolean;
  description?: string;
}

const footingTypes: FootingType[] = [
  {
    id: 'isolated-footing',
    number: '1.1.1',
    title: 'Isolated Footing',
    subtitle: 'Single column support',
    icon: 'cube-outline',
    iconType: 'ion',
    configId: 'isolated-footing',
    isAvailable: true,
    description: 'Individual footings supporting single columns'
  },
  {
    id: 'strip-footing',
    number: '1.1.2',
    title: 'Strip Footing (Wall Footing)',
    subtitle: 'Continuous wall support',
    icon: 'remove-outline',
    iconType: 'ion',
    configId: 'strip-footing',
    isAvailable: true, // ✅ ENABLED - Strip footing is now available
    description: 'Continuous footings supporting bearing walls'
  },
  {
    id: 'combined-footing',
    number: '1.1.3',
    title: 'Combined Footing',
    subtitle: 'Multiple column support',
    icon: 'copy-outline',
    iconType: 'ion',
    configId: 'combined-footing',
    isAvailable: true,
    description: 'Single footing supporting two or more columns'
  },
  {
    id: 'strap-footing',
    number: '1.1.4',
    title: 'Strap Footing',
    subtitle: 'Connected footings',
    icon: 'link-outline',
    iconType: 'ion',
    configId: 'strap-footing',
    isAvailable: true,
    description: 'Two footings connected by a structural strap'
  },
  {
    id: 'stepped-footing',
    number: '1.1.5',
    title: 'Stepped Footing',
    subtitle: 'Multi-level foundation',
    icon: 'stats-chart-outline',
    iconType: 'ion',
    configId: 'stepped-footing',
    isAvailable: true,
    description: 'Footings with stepped elevation changes'
  },
  {
    id: 'sloped-footing',
    number: '1.1.6',
    title: 'Sloped Footing',
    subtitle: 'Inclined foundation',
    icon: 'trending-up-outline',
    iconType: 'ion',
    configId: 'sloped-footing',
    isAvailable: true,
    description: 'Footings designed for sloped terrain'
  },
  {
    id: 'mat-footing',
    number: '1.1.7',
    title: 'Mat Footing (Raft Foundation)',
    subtitle: 'Large area foundation',
    icon: 'grid-outline',
    iconType: 'ion',
    configId: 'mat-footing',
    isAvailable: true,
    description: 'Large foundation slab supporting entire structure'
  },
  {
    id: 'pile-footing',
    number: '1.1.8',
    title: 'Pile Footing',
    subtitle: 'Deep foundation system',
    icon: 'arrow-down-circle-outline',
    iconType: 'ion',
    configId: 'pile-footing',
    isAvailable: true,
    description: 'Footings supported by deep foundation piles'
  },
  {
    id: 'pier-footing',
    number: '1.1.9',
    title: 'Pier Footing',
    subtitle: 'Cylindrical foundation',
    icon: 'ellipse-outline',
    iconType: 'ion',
    configId: 'pier-footing',
    isAvailable: true,
    description: 'Circular or cylindrical foundation elements'
  }
];

export default function FootingsScreen() {
  const router = useRouter();

  const handleFootingPress = (footing: FootingType) => {
    if (!footing.isAvailable) {
      return;
    }

    router.push(`/forms/dynamic/${footing.configId}`);
  };

  const renderIcon = (footing: FootingType) => {
    const iconSize = 24;
    const iconColor = footing.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (footing.iconType === 'ion') {
      return <Ionicons name={footing.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={footing.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = footingTypes.filter(footing => footing.isAvailable).length;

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
        <Text style={styles.headerTitle}>Footings</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {footingTypes.length} footing types available</Text>
        </View>

        <View style={styles.footingsGrid}>
          {footingTypes.map((footing) => (
            <TouchableOpacity
              key={footing.id}
              style={[
                styles.footingCard,
                footing.isAvailable && styles.availableCard
              ]}
              onPress={() => handleFootingPress(footing)}
              activeOpacity={footing.isAvailable ? 0.7 : 1}
            >
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <View style={styles.iconContainer}>
                    {renderIcon(footing)}
                  </View>
                  <Text style={styles.footingNumber}>{footing.number}</Text>
                </View>
                
                <View style={styles.textContainer}>
                  <Text style={[
                    styles.footingTitle,
                    !footing.isAvailable && styles.disabledText
                  ]}>
                    {footing.title}
                  </Text>
                  <Text style={[
                    styles.footingSubtitle,
                    !footing.isAvailable && styles.disabledText
                  ]}>
                    {footing.subtitle}
                  </Text>
                  {footing.description && (
                    <Text style={[
                      styles.footingDescription,
                      !footing.isAvailable && styles.disabledText
                    ]}>
                      {footing.description}
                    </Text>
                  )}
                </View>

                <View style={styles.cardFooter}>
                  {footing.isAvailable ? (
                    <View style={styles.statusBadge}>
                      <Text style={styles.statusText}>AVAILABLE</Text>
                    </View>
                  ) : (
                    <View style={[styles.statusBadge, styles.comingSoonBadge]}>
                      <Text style={[styles.statusText, styles.comingSoonText]}>COMING SOON</Text>
                    </View>
                  )}
                  
                  {footing.isAvailable && (
                    <Ionicons name="chevron-forward" size={20} color="#8E8E93" />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={20} color="#007AFF" />
            <Text style={styles.infoText}>
              Each footing type requires specific inspection procedures and documentation. 
              Available forms include photo documentation and automated report generation.
            </Text>
          </View>

          <View style={styles.featuresCard}>
            <Text style={styles.featuresTitle}>What's Included</Text>
            <View style={styles.featuresList}>
              <Text style={styles.featureItem}>• Comprehensive inspection checklists</Text>
              <Text style={styles.featureItem}>• Photo documentation with GPS tagging</Text>
              <Text style={styles.featureItem}>• Automated narrative generation</Text>
              <Text style={styles.featureItem}>• PDF report export</Text>
              <Text style={styles.featureItem}>• Materials & testing documentation</Text>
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
  footingsGrid: {
    gap: 12,
  },
  footingCard: {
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
  footingNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  textContainer: {
    gap: 4,
  },
  footingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
  },
  footingSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  footingDescription: {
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
    marginTop: 32,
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