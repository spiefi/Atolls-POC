import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    elevation: {
      control: 'select',
      options: ['low', 'medium', 'high']
    },
    padding: {
      control: 'select',
      options: ['small', 'medium', 'large']
    },
    backgroundColor: {
      control: 'color'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    description: 'This is a description of the card component. It provides additional context.',
    elevation: 'medium',
    padding: 'medium'
  }
};

export const WithoutDescription: Story = {
  args: {
    title: 'Simple Card',
    elevation: 'medium',
    padding: 'medium'
  }
};

export const LowElevation: Story = {
  args: {
    title: 'Low Elevation',
    description: 'This card has minimal shadow',
    elevation: 'low',
    padding: 'medium'
  }
};

export const HighElevation: Story = {
  args: {
    title: 'High Elevation',
    description: 'This card has a prominent shadow',
    elevation: 'high',
    padding: 'medium'
  }
};

export const WithChildren: Story = {
  args: {
    title: 'Card with Custom Content',
    description: 'This card contains custom child components',
    elevation: 'medium',
    padding: 'medium',
    children: (
      <View style={{ padding: 10, backgroundColor: '#F0F0F0', borderRadius: 8 }}>
        <Text style={{ color: '#333' }}>Custom content goes here!</Text>
        <Text style={{ color: '#666', marginTop: 4 }}>You can add any React Native components as children.</Text>
      </View>
    )
  }
};

export const CustomColor: Story = {
  args: {
    title: 'Colored Card',
    description: 'This card has a custom background color',
    elevation: 'medium',
    padding: 'medium',
    backgroundColor: '#E3F2FD'
  }
};

