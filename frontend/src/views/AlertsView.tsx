import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../providers/ThemeProvider';
import { useScraperViewModel } from '../viewmodels/ScraperViewModel';

export const AlertsView = () => {
  const { theme } = useTheme();
  const { alerts, wsConnected } = useScraperViewModel();

  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.alertCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.alertHeader}>
        <Text style={[styles.timestamp, { color: theme.textSecondary }]}>
          {new Date(item.timestamp).toLocaleTimeString()}
        </Text>
        <Text style={[styles.storeBadge, { backgroundColor: theme.accent, color: '#FFF' }]}>
          {item.store}
        </Text>
      </View>
      <Text style={[styles.componentId, { color: theme.text }]}>{item.component_id}</Text>
      <View style={styles.priceRow}>
        <Text style={[styles.targetPrice, { color: theme.textSecondary }]}>
          Target: ${item.target_price.toFixed(2)}
        </Text>
        <Text style={[styles.currentPrice, { color: item.current_price <= item.target_price ? theme.success : theme.danger }]}>
          Dropped to: ${item.current_price.toFixed(2)}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.statusBanner, { backgroundColor: wsConnected ? theme.success : theme.danger }]}>
        <Text style={styles.statusText}>
          {wsConnected ? 'Live Connection Active' : 'Disconnected from Alerts Server'}
        </Text>
      </View>
      
      {alerts.length === 0 ? (
        <View style={styles.centered}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No alerts received yet...</Text>
        </View>
      ) : (
        <FlatList
          data={alerts}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBanner: {
    padding: 12,
    alignItems: 'center',
  },
  statusText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  emptyText: {
    fontSize: 16,
    fontStyle: 'italic',
  },
  listContainer: {
    padding: 16,
  },
  alertCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timestamp: {
    fontSize: 12,
  },
  storeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 10,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  componentId: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  targetPrice: {
    fontSize: 14,
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
