// app/(tabs)/favorites.tsx

import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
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

interface InspectionType {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material' | 'fa5';
  color: string;
  gradient: string[];
  useDynamicEngine?: boolean; // 🆕 Flag para indicar si usa motor dinámico
}

const inspectionTypes: InspectionType[] = [
  {
    id: 'pile-grouting',
    number: '1',
    title: 'Pile and grouting',
    icon: 'layers',
    iconType: 'material',
    color: '#FF6B35',
    gradient: ['#FF6B35', '#FF8551'],
    useDynamicEngine: true, // ✅ Solo este usa motor dinámico
  },
  {
    id: 'soe',
    number: '2',
    title: 'Support of excavation SOE',
    icon: 'shield',
    iconType: 'material',
    color: '#4A90E2',
    gradient: ['#4A90E2', '#5BA0F2'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
  {
    id: 'underpinning',
    number: '3',
    title: 'Underpinning',
    subtitle: '(subgrade, rebar and concrete)',
    icon: 'foundation',
    iconType: 'material',
    color: '#8B572A',
    gradient: ['#8B572A', '#A66F3E'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
  {
    id: 'footing',
    number: '4',
    title: 'Footing',
    subtitle: '(subgrade, rebar and concrete)',
    icon: 'cube',
    iconType: 'ion',
    color: '#9B59B6',
    gradient: ['#9B59B6', '#B07CC6'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
  {
    id: 'pile-cap',
    number: '5',
    title: 'Pile cap',
    subtitle: '(subgrade, welding, rebar and concrete)',
    icon: 'hard-hat',
    iconType: 'fa5',
    color: '#27AE60',
    gradient: ['#27AE60', '#3DC773'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
  {
    id: 'rebar-placement',
    number: '6',
    title: 'Columns, foundation wall and shear wall',
    icon: 'pillar',
    iconType: 'material',
    color: '#E74C3C',
    gradient: ['#E74C3C', '#F76252'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
  {
    id: 'slab-structures',
    number: '7',
    title: 'Slab, drop panel, beam, girder, stud rails',
    icon: 'view-dashboard',
    iconType: 'material',
    color: '#F39C12',
    gradient: ['#F39C12', '#F5B041'],
    useDynamicEngine: true, // ❌ Usa formulario legacy
  },
];

export default function FavoritesScreen() {
  const router = useRouter();

  const handleInspectionPress = (inspection: InspectionType) => {
    // 🎯 LÓGICA PRINCIPAL: Decidir qué motor usar
    if (inspection.useDynamicEngine) {
      // ✅ Usar motor dinámico - navegar a nueva ruta
      router.push(`/forms/dynamic/${inspection.id}`);
    } else {
      // ❌ Usar formulario legacy - navegar a ruta existente
      router.push(`/forms/${inspection.id}`);
    }
  };

  const renderIcon = (item: InspectionType) => {
    const iconSize = 32;
    const iconColor = '#FFFFFF';

    switch (item.iconType) {
      case 'ion':
        return <Ionicons name={item.icon as any} size={iconSize} color={iconColor} />;
      case 'material':
        return <MaterialCommunityIcons name={item.icon as any} size={iconSize} color={iconColor} />;
      case 'fa5':
        return <FontAwesome5 name={item.icon as any} size={iconSize} color={iconColor} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        backgroundColor="transparent" 
        barStyle="dark-content" 
        translucent={false}
      />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inspection Templates</Text>
        <Text style={styles.headerSubtitle}>Select your inspection type</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {inspectionTypes.map((inspection) => (
          <TouchableOpacity
            key={inspection.id}
            style={styles.inspectionCard}
            onPress={() => handleInspectionPress(inspection)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={inspection.gradient}
              style={styles.cardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardContent}>
                <View style={styles.leftContent}>
                  <View style={styles.numberContainer}>
                    <Text style={styles.numberText}>{inspection.number}</Text>
                  </View>
                  <View style={styles.textContent}>
                    <Text style={styles.inspectionTitle}>{inspection.title}</Text>
                    {inspection.subtitle && (
                      <Text style={styles.inspectionSubtitle}>{inspection.subtitle}</Text>
                    )}
                    {/* 🆕 Badge para mostrar si usa motor dinámico */}
                    {inspection.useDynamicEngine && (
                      <View style={styles.dynamicBadge}>
                        <Text style={styles.dynamicBadgeText}>✨ SMART</Text>
                      </View>
                    )}
                  </View>
                </View>
                
                <View style={styles.rightContent}>
                  <View style={styles.iconContainer}>
                    {renderIcon(inspection)}
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={24} color="#4A90E2" />
          <Text style={styles.infoText}>
            Templates marked with ✨ SMART use the new dynamic form engine for 
            improved performance, auto-save, and enhanced user experience.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 10,
  },
  inspectionCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardGradient: {
    padding: 20,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  numberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  numberText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  textContent: {
    flex: 1,
    marginRight: 10,
  },
  inspectionTitle: {
    fontSize: width < 380 ? 16 : 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  inspectionSubtitle: {
    fontSize: width < 380 ? 12 : 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '400',
    marginBottom: 4,
  },
  // 🆕 Estilos para el badge dinámico
  dynamicBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  dynamicBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    backgroundColor: '#E8F4FD',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#4A90E2',
    lineHeight: 20,
  },
});