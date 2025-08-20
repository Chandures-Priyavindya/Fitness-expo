import React from 'react';
import { Link } from 'expo-router';
import { Feather, AntDesign } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';


import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const categories = [
  {
    title: 'Wellness',
    description: 'Learn how to foster overall well-being of the body and mind.',
    icon: 'stethoscope',
  },
  {
    title: 'Nutrition',
    description: 'Informative articles and tips on healthy eating habits',
    icon: 'apple',
  },
  {
    title: 'Self-Care',
    description: 'Advice on managing stress and practicing self-care',
    icon: 'leaf',
  },
];

const articles = [
  {
    title: '8 Tips for Healthy Living',
    date: 'May 10, 2023',
    description: 'Discover simple tips to live a healthier and balanced life.',
    image: require('@/assets/images/OIP.jpg'), // Replace with your actual local image
  },
  {
    title: 'Eating for Energy',
    date: 'May 5, 2023',
    description: 'How to fuel your body with the right foods for optimal energy',
    image: require('@/assets/images/OIP.webp'), // Replace with your actual local image
  },
  {
    title: 'How to Reduce Anxiety',
    date: 'April 29, 2023',
    description: 'Effective strategies for calming your mind and reducing anxiety',
    image: require('@/assets/images/OIP (1).jpg'), // Replace with your actual local image
  },
];

const HealthScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.title}>Health</Text>
        <Text style={styles.subtitle}>
          Get tips for a healthy lifestyle and wellness advice to improve your well-being.
        </Text>
        <View style={styles.categoryRow}>
          {categories.map((cat, index) => (
            <View key={index} style={styles.categoryItem}>
              <Icon name={cat.icon} size={26} color="#0f172a" />
              <Text style={styles.categoryTitle}>{cat.title}</Text>
              <Text style={styles.categoryDescription}>{cat.description}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.articlesHeading}>Articles</Text>
      <FlatList
        data={articles}
        horizontal
        keyExtractor={(item) => item.title}
        contentContainerStyle={styles.articleList}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.articleCard}>
            <Image source={item.image} style={styles.articleImage} />
            <Text style={styles.articleTitle}>{item.title}</Text>
            <Text style={styles.articleDate}>{item.date}</Text>
            <Text style={styles.articleDescription}>{item.description}</Text>
          </View>
        )}
      />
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
    </ScrollView>
    
    
        
    
  );
  
};

export default HealthScreen;

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.6;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  headerCard: {
    backgroundColor: '#1e293b',
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#cbd5e1',
    marginBottom: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    width: '30%',
    alignItems: 'center',
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginTop: 10,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 6,
  },
  articlesHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginLeft: 20,
  },
  articleList: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  articleCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 16,
    width: CARD_WIDTH,
    paddingBottom: 10,
    overflow: 'hidden',
  },
  articleImage: {
    width: '100%',
    height: 120,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 10,
    paddingHorizontal: 10,
    color: '#0f172a',
  },
  articleDate: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
    paddingHorizontal: 10,
  },
  articleDescription: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
    paddingHorizontal: 10,
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#1a2a27',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
});