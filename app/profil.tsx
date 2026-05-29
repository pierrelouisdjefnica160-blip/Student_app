import { View, Text, TouchableOpacity, Switch, StyleSheet, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function ProfileScreen() {
  const router = useRouter();

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled" // SA A SE KLE A POU BOUTON YO MACHE
      >
        {/* Avatar Seksyon */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Image 
              source={require('../assets/profil.png')} 
              style={styles.avatarImage} 
            />
          </View>
          <Text style={styles.profileTitle}>Pierre-louis Djefie</Text>
          <Text style={styles.profileSubtitle}>Informatique · Niveau IV</Text>
        </View>

        {/* Seksyon 1 */}
        <Text style={styles.sectionHeading}>Enfòmasyon Pèsonèl</Text>
        <View style={styles.card}>
          <InfoRow label="ID Étudiant" value="001" />
          <InfoRow label="Nom" value="Pierre-louis Djefie" />
          <InfoRow label="Filière" value="Informatique" />
          <InfoRow label="Niveau" value="Niveau IV" />
        </View>

        {/* Seksyon 2 */}
        <Text style={styles.sectionHeading}>Paramètres & Contrôle</Text>
        <View style={styles.card}>
          <SettingRow
            label="Notifications"
            description="Resevwa mesaj ak alèt yo"
            value={notifications}
            onToggle={() => setNotifications(!notifications)}
          />
          <SettingRow
            label="Mode sombre"
            description="Aktive tèm nwa a"
            value={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
          />
        </View>

        {/* Bouton Retour */}
        <TouchableOpacity
          style={styles.buttonRetour}
          onPress={() => router.back()}
          activeOpacity={0.6}
        >
          <Text style={styles.buttonRetourText}>← Retour à l'accueil</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function SettingRow({ label, description, value, onToggle }: { label: string, description: string, value: boolean, onToggle: () => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowTextContainer}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#D1D5DB', true: '#1E40AF' }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4FF',
  },
  scrollContainer: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 16,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1E40AF',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#1E40AF',
    marginBottom: 8,
  },
  avatarImage: {
    width: 120,
    height: 120,
    resizeMode: 'cover',
  },
  profileTitle: { fontSize: 24, fontWeight: '800', color: '#111827' },
  profileSubtitle: { fontSize: 14, color: '#6B7280' },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#6B7280',
    marginTop: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: { fontSize: 14, color: '#6B7280' },
  infoValue: { fontSize: 14, fontWeight: '700', color: '#111827' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rowTextContainer: { flex: 1 },
  rowLabel: { fontSize: 16, fontWeight: '600', color: '#111827' },
  rowDescription: { fontSize: 12, color: '#9CA3AF' },
  buttonRetour: {
    backgroundColor: '#1E40AF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    elevation: 4,
  },
  buttonRetourText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});