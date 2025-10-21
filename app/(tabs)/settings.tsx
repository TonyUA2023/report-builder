import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  type: 'navigation' | 'toggle' | 'info';
  value?: boolean;
}

const settingsSections = [
  {
    title: 'Account',
    items: [
      {
        id: 'profile',
        title: 'Company Profile',
        subtitle: 'TRSIA NYC',
        icon: 'business-outline',
        type: 'navigation' as const,
      },
      {
        id: 'contact',
        title: 'Contact Information',
        subtitle: 'trsia.nyc.ny@gmail.com',
        icon: 'mail-outline',
        type: 'navigation' as const,
      },
    ],
  },
  {
    title: 'App Settings',
    items: [
      {
        id: 'notifications',
        title: 'Push Notifications',
        icon: 'notifications-outline',
        type: 'toggle' as const,
        value: true,
      },
      {
        id: 'offline',
        title: 'Offline Mode',
        subtitle: 'Download forms for offline use',
        icon: 'cloud-offline-outline',
        type: 'toggle' as const,
        value: false,
      },
      {
        id: 'quality',
        title: 'Image Quality',
        subtitle: 'High quality (recommended)',
        icon: 'image-outline',
        type: 'navigation' as const,
      },
    ],
  },
  {
    title: 'Data & Privacy',
    items: [
      {
        id: 'backup',
        title: 'Auto Backup',
        subtitle: 'Backup to cloud storage',
        icon: 'cloud-upload-outline',
        type: 'toggle' as const,
        value: true,
      },
      {
        id: 'export',
        title: 'Export Data',
        icon: 'download-outline',
        type: 'navigation' as const,
      },
      {
        id: 'privacy',
        title: 'Privacy Policy',
        icon: 'shield-checkmark-outline',
        type: 'navigation' as const,
      },
    ],
  },
  {
    title: 'About',
    items: [
      {
        id: 'version',
        title: 'App Version',
        subtitle: '2.1.0',
        icon: 'information-circle-outline',
        type: 'info' as const,
      },
      {
        id: 'help',
        title: 'Help & Support',
        icon: 'help-circle-outline',
        type: 'navigation' as const,
      },
      {
        id: 'terms',
        title: 'Terms of Service',
        icon: 'document-text-outline',
        type: 'navigation' as const,
      },
    ],
  },
];

export default function SettingsScreen() {
  const [toggleStates, setToggleStates] = React.useState<Record<string, boolean>>({
    notifications: true,
    offline: false,
    backup: true,
  });

  const handleToggle = (id: string) => {
    setToggleStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderSettingItem = (item: SettingItem) => {
    switch (item.type) {
      case 'toggle':
        return (
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name={item.icon as any} size={24} color="#1E3A5F" />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                {item.subtitle && (
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                )}
              </View>
            </View>
            <Switch
              value={toggleStates[item.id] || false}
              onValueChange={() => handleToggle(item.id)}
              trackColor={{ false: '#E5E5E7', true: '#FF6B35' }}
              thumbColor="#FFFFFF"
            />
          </View>
        );
      case 'navigation':
        return (
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name={item.icon as any} size={24} color="#1E3A5F" />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                {item.subtitle && (
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                )}
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#C4C4C6" />
          </TouchableOpacity>
        );
      case 'info':
        return (
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name={item.icon as any} size={24} color="#1E3A5F" />
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{item.title}</Text>
              </View>
            </View>
            <Text style={styles.infoText}>{item.subtitle}</Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {settingsSections.map((section, sectionIndex) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  {renderSettingItem(item)}
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.signOutButton}>
          <Ionicons name="log-out-outline" size={24} color="#E74C3C" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>REPORT BUILDER PRO</Text>
          <Text style={styles.footerSubtext}>© 2024 TRSIA NYC. All rights reserved.</Text>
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
  scrollContent: {
    paddingVertical: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  sectionContent: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2C3E50',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  infoText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F2',
    marginLeft: 52,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    marginBottom: 30,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E74C3C',
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
    letterSpacing: 1,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
    color: '#C4C4C6',
  },
});