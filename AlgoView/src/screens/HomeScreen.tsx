import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, AlgorithmType } from '../navigation/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface AlgoCard {
  id: AlgorithmType;
  name: string;
  category: 'Search' | 'Sort';
  description: string;
  color: string;
  emoji: string;
  complexity: string;
}

const ALGORITHMS: AlgoCard[] = [
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'Search',
    description: 'Efficiently find an element in a sorted array by halving the search space.',
    color: Colors.binarySearch,
    emoji: '🔎',
    complexity: 'O(log n)',
  },
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'Search',
    description: 'Scan each element one by one until the target is found.',
    color: Colors.linearSearch,
    emoji: '🔍',
    complexity: 'O(n)',
  },
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'Sort',
    description: 'Repeatedly swap adjacent elements that are in the wrong order.',
    color: Colors.bubbleSort,
    emoji: '🫧',
    complexity: 'O(n²)',
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'Sort',
    description: 'Divide and conquer — split arrays and merge them in sorted order.',
    color: Colors.mergeSort,
    emoji: '🔀',
    complexity: 'O(n log n)',
  },
];

function AlgoCardView({ card, onPress }: { card: AlgoCard; onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, damping: 12 }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 12 }).start();
  };

  return (
    <Animated.View style={[styles.cardWrapper, { transform: [{ scale }] }]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
        style={[styles.card, { borderColor: card.color + '40' }]}
      >
        <LinearGradient
          colors={[card.color + '22', card.color + '08']}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <View style={styles.cardTop}>
          <Text style={styles.cardEmoji}>{card.emoji}</Text>
          <View style={[styles.categoryBadge, { backgroundColor: card.color + '22', borderColor: card.color + '55' }]}>
            <Text style={[styles.categoryText, { color: card.color }]}>{card.category}</Text>
          </View>
        </View>
        <Text style={styles.cardName}>{card.name}</Text>
        <Text style={styles.cardDesc}>{card.description}</Text>
        <View style={styles.cardFooter}>
          <Text style={[styles.complexity, { color: card.color }]}>{card.complexity}</Text>
          <Text style={[styles.arrow, { color: card.color }]}>→</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export function HomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <LinearGradient colors={['#1A1A3E', Colors.background]} style={styles.header}>
        <Text style={styles.appName}>AlgoView</Text>
        <Text style={styles.subtitle}>Visualize algorithms, step by step</Text>
      </LinearGradient>

      <FlatList
        data={ALGORITHMS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <AlgoCardView
            card={item}
            onPress={() => navigation.navigate('Visualizer', { algorithm: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  appName: {
    fontSize: Typography.fontSize3XL,
    fontWeight: Typography.fontWeightBlack,
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: Typography.fontSizeMD,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.huge,
  },
  row: {
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  cardWrapper: {
    width: CARD_WIDTH,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    overflow: 'hidden',
    gap: Spacing.sm,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardEmoji: {
    fontSize: 28,
  },
  categoryBadge: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: Typography.fontSizeXS,
    fontWeight: Typography.fontWeightBold,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cardName: {
    fontSize: Typography.fontSizeLG,
    fontWeight: Typography.fontWeightBold,
    color: Colors.textPrimary,
    marginTop: Spacing.xs,
  },
  cardDesc: {
    fontSize: Typography.fontSizeSM,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  complexity: {
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightBold,
  },
  arrow: {
    fontSize: Typography.fontSizeLG,
    fontWeight: Typography.fontWeightBold,
  },
});
