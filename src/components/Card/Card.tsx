import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

export interface CardProps {
  /**
   * Card title
   */
  title: string;
  /**
   * Card description
   */
  description?: string;
  /**
   * Card elevation/shadow level
   */
  elevation?: 'low' | 'medium' | 'high';
  /**
   * Card padding size
   */
  padding?: 'small' | 'medium' | 'large';
  /**
   * Custom background color
   */
  backgroundColor?: string;
  /**
   * Children components
   */
  children?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  elevation = 'medium',
  padding = 'medium',
  backgroundColor = '#FFFFFF',
  children
}) => {
  const cardStyles: ViewStyle[] = [
    styles.card,
    styles[`card_${elevation}`],
    styles[`card_${padding}`],
    { backgroundColor }
  ];

  return (
    <View style={cardStyles}>
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
      {children && <View style={styles.content}>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    width: '100%',
    maxWidth: 400
  },
  card_low: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1
  },
  card_medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3
  },
  card_high: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6
  },
  card_small: {
    padding: 12
  },
  card_medium: {
    padding: 16
  },
  card_large: {
    padding: 24
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 8
  },
  description: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20
  },
  content: {
    marginTop: 12
  }
});

