import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';
import { useScraperViewModel } from '../viewmodels/ScraperViewModel';

export const BuildPlannerView = () => {
  const { theme } = useTheme();
  const { build, isLoading, error } = useScraperViewModel();

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  if (error || !build) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <Text style={{ color: theme.danger }}>{error || 'Failed to load build'}</Text>
      </View>
    );
  }

  const totalPrice = build.components.reduce((sum, comp) => sum + comp.price, 0);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.headerCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>{build.name}</Text>
        <Text style={[styles.totalPrice, { color: theme.accent }]}>
          Total: ${totalPrice.toFixed(2)}
        </Text>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Components</Text>

      {build.components.map((comp) => (
        <View key={comp.id} style={[styles.componentCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <View style={styles.compHeader}>
            <Text style={[styles.compType, { color: theme.accentSecondary }]}>{comp.type}</Text>
            <Text style={[styles.compStore, { color: theme.textSecondary }]}>{comp.store}</Text>
          </View>
          <Text style={[styles.compName, { color: theme.text }]}>{comp.name}</Text>
          <Text style={[styles.compPrice, { color: theme.success }]}>${comp.price.toFixed(2)}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    padding: 24,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  totalPrice: {
    fontSize: 28,
    fontWeight: '900',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 12,
    letterSpacing: 1,
  },
  componentCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  compHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  compType: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  compStore: {
    fontSize: 12,
  },
  compName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  compPrice: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
