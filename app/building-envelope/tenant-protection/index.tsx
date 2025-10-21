// app/building-envelope/tenant-protection/index.tsx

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

interface TenantProtectionCategory {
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

// Elementos de protección (5.1 - 5.2)
const protectionElements: TenantProtectionCategory[] = [
  {
    id: 'tenant-protection-plan',
    number: '5.1',
    title: 'Tenant Protection Plan',
    subtitle: 'During construction activities',
    icon: 'home-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'occupant-protection-plan',
    number: '5.2',
    title: 'Occupant Protection Plan',
    subtitle: 'Safety measures for occupants',
    icon: 'people-outline',
    iconType: 'ion',
    isAvailable: true
  }
];

export default function TenantProtectionScreen() {
  const router = useRouter();

  const handleItemPress = (item: TenantProtectionCategory) => {
    if (!item.isAvailable) {
      return;
    }

    // Navegar directamente al formulario
    router.push(`/forms/dynamic/${item.id}`);
  };

  const renderIcon = (item: TenantProtectionCategory) => {
    const iconSize = 24;
    const iconColor = item.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (item.iconType === 'ion') {
      return <Ionicons name={item.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={item.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = protectionElements.filter(item => item.isAvailable).length;
  const totalCount = protectionElements.length;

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
        <Text style={styles.headerTitle}>Tenant Protection Plan</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {totalCount} plan types available</Text>
        </View>

        {/* Protection Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Protection Plans</Text>
          
          <View style={styles.elementsGrid}>
            {protectionElements.map((item) => (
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

        {/* Information Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle-outline" size={24} color="#4A90E2" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Protection Plan Requirements</Text>
              <Text style={styles.infoText}>
                These plans ensure safety measures are in place during construction activities 
                to protect existing tenants and building occupants from potential hazards.
              </Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Ionicons name="shield-checkmark-outline" size={24} color="#27AE60" />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Compliance & Documentation</Text>
              <Text style={styles.infoText}>
                Generate comprehensive documentation showing adherence to safety protocols 
                and regulatory requirements for tenant protection during construction.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            All protection plan types are available and ready for inspection documentation.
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
  infoSection: {
    gap: 16,
    marginBottom: 20,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'flex-start',
    gap: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 6,
  },
  infoText: {
    fontSize: 14,
    color: '#5D6D7E',
    lineHeight: 20,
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