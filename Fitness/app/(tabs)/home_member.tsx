import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {/* Top-right Join Button */}
        <Link href="/login" style={styles.joinButton} asChild>
          <Text style={styles.joinButtonText}>Join with us</Text>
        </Link>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Fitness & Health Guru</Text>
          <Text style={styles.subtitle}></Text>
          <Text style={styles.description}>
            We create your fitness plans & recommend foods{'\n'}
            for your healthy lifestyle. Begin your transformation journey today.{'\n'}
            <Text style={styles.highlight}>Member</Text>
          </Text>

          {/* Bottom Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.startButton}>
              <Link href='/(tabs)/popularexercises'><Text style={styles.startButtonText}>Start Training</Text></Link>
            </TouchableOpacity>
            <TouchableOpacity style={styles.viewButton}>
              <Link href='/(tabs)/services'><Text style={styles.viewButtonText}>View Programs</Text></Link>
            </TouchableOpacity>
          </View>
        </View>

        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require('@/assets/images/create_fitness_related_animation_icon.-removebg-preview.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </View>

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
          <TouchableOpacity><Feather name="users" size={20} color="white" /></TouchableOpacity>
        </Link>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#0e1e1c',
    justifyContent: 'space-between',
  },
  highlight: {
  color: 'yellow',
  fontWeight: 'bold', // optional, for emphasis
},

  container: {
    flex: 1,
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
  },
  joinButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#22c55e',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    zIndex: 10,
  },
  joinButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  textContainer: {
    flex: 1,
    paddingRight: 20,
  },
  title: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#d1d1d1',
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  startButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  startButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  viewButton: {
    borderColor: '#d1d1d1',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  viewButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
  },
  image: {
    width: 260,
    height: 200,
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