import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { useTheme } from '../providers/ThemeProvider';

export const PriceHistoryView = () => {
  const { theme } = useTheme();

  const mockHistoryData = [
    { value: 199, label: '1st' },
    { value: 195, label: '5th' },
    { value: 189, label: '10th' },
    { value: 189, label: '15th' },
    { value: 175, label: '20th' },
    { value: 179, label: '25th' },
    { value: 170, label: '30th' },
  ];

  const gpuHistoryData = [
    { value: 349, label: '1st' },
    { value: 345, label: '5th' },
    { value: 329, label: '10th' },
    { value: 329, label: '15th' },
    { value: 319, label: '20th' },
    { value: 310, label: '25th' },
    { value: 299, label: '30th' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.chartCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>AMD Ryzen 7 7500F</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>30-Day Trend</Text>
        <View style={styles.chartWrapper}>
          <LineChart
            data={mockHistoryData}
            color={theme.accent}
            thickness={3}
            dataPointsColor={theme.accentSecondary}
            yAxisTextStyle={{ color: theme.textSecondary }}
            xAxisLabelTextStyle={{ color: theme.textSecondary }}
            rulesColor={theme.border}
            yAxisColor={theme.border}
            xAxisColor={theme.border}
            spacing={40}
            hideDataPoints={false}
            maxValue={220}
            noOfSections={4}
          />
        </View>
      </View>

      <View style={[styles.chartCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>NVIDIA RTX 5060 8GB</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>30-Day Trend</Text>
        <View style={styles.chartWrapper}>
          <LineChart
            data={gpuHistoryData}
            color={theme.success}
            thickness={3}
            dataPointsColor={theme.accent}
            yAxisTextStyle={{ color: theme.textSecondary }}
            xAxisLabelTextStyle={{ color: theme.textSecondary }}
            rulesColor={theme.border}
            yAxisColor={theme.border}
            xAxisColor={theme.border}
            spacing={40}
            hideDataPoints={false}
            maxValue={400}
            noOfSections={4}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  chartCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 20,
  },
  chartWrapper: {
    width: '100%',
    alignItems: 'center',
  },
});
