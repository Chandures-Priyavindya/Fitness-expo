import React from 'react';
import { Link } from 'expo-router';
import { Feather, AntDesign } from '@expo/vector-icons';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

const plans = [
  {
    title: 'Beginner Program',
    subtitle: '4 Weeks, Full-body,\nNo Equipment',
    icon: 'user',
  },
  {
    title: 'Weight Loss',
    subtitle: 'HIIT, Cardio, and\nStrength Focus',
    icon: 'heart',
  },
  {
    title: 'Muscle Gain',
    subtitle: 'Progressive\nOverload, Gym-based',
    icon: 'bolt',
  },
  {
    title: 'Yoga & Flexibility',
    subtitle: 'Improve mobility,\nrelieve stress',
    icon: 'medkit',
  },
];

const WorkoutPlansScreen = () => {
  const renderItem = ({ item }: { item: typeof plans[0] }) => (
    <TouchableOpacity style={styles.card}>
      <Icon name={item.icon} size={28} color="#0f172a" style={styles.icon} />
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Plans{'\n'}for Every Level</Text>
      <FlatList
        data={plans}
        renderItem={renderItem}
        keyExtractor={(item) => item.title}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        scrollEnabled={false}
      />
      {/* Bottom Navbar */}
      <View style={styles.navbar}>
        <Link href="/home" asChild>
          <TouchableOpacity><Feather name="home" size={20} color="white" /></TouchableOpacity>
        </Link>
        <Link href="/two" asChild>
          <TouchableOpacity><Feather name="activity" size={20} color="white" /></TouchableOpacity>
        </Link>
        <Link href="/three" asChild>
          <TouchableOpacity><AntDesign name="appstore-o" size={20} color="white" /></TouchableOpacity>
        </Link>
        <Link href="/experts" asChild>
          <TouchableOpacity><Feather name="user" size={20} color="white" /></TouchableOpacity>
        </Link>
        
      </View>
    </View>
  );
};

export default WorkoutPlansScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 20,
  },
  grid: {
    gap: 16,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#1a2a27',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#a7b5c4',
    borderRadius: 12,
    padding: 16,
    position: 'relative',
  },
  icon: {
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  arrow: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    fontSize: 20,
    color: '#94a3b8',
  },
});