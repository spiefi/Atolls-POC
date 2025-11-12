import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['Horizontal', 'Vertical'],
      description: 'Direction of the divider',
    },
    size: {
      control: 'select',
      options: ['Large'],
      description: 'Size of the divider',
    },
    appearance: {
      control: 'select',
      options: ['Primary'],
      description: 'Appearance of the divider',
    },
    length: {
      control: 'number',
      description: 'Custom length in pixels (optional)',
    },
  },
  args: {
    direction: 'Horizontal',
    size: 'Large',
    appearance: 'Primary',
  },
};

export default meta;

type Story = StoryObj<typeof Divider>;

// Default stories
export const Horizontal: Story = {
  args: {
    direction: 'Horizontal',
    length: 300,
  },
};

export const Vertical: Story = {
  args: {
    direction: 'Vertical',
    length: 200,
  },
};

// With custom lengths
export const HorizontalCustomLength: Story = {
  args: {
    direction: 'Horizontal',
    length: 500,
  },
};

export const VerticalCustomLength: Story = {
  args: {
    direction: 'Vertical',
    length: 400,
  },
};

// Full width/height
export const HorizontalFullWidth: Story = {
  render: () => (
    <View style={{ width: 600, padding: 20, backgroundColor: '#1e1e1e' }}>
      <Text style={{ color: '#fff', marginBottom: 10 }}>Full Width Divider</Text>
      <Divider direction="Horizontal" />
    </View>
  ),
};

export const VerticalFullHeight: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', height: 400, padding: 20, backgroundColor: '#1e1e1e', alignItems: 'stretch' }}>
      <Text style={{ color: '#fff', marginRight: 20 }}>Full Height Divider</Text>
      <Divider direction="Vertical" />
      <Text style={{ color: '#fff', marginLeft: 20 }}>Content</Text>
    </View>
  ),
};

// Usage examples
export const InList: Story = {
  render: () => (
    <View style={{ width: 400, padding: 20, backgroundColor: '#1e1e1e' }}>
      <Text style={{ color: '#fff', fontSize: 16, marginBottom: 10 }}>Item 1</Text>
      <Divider direction="Horizontal" />
      <Text style={{ color: '#fff', fontSize: 16, marginVertical: 10 }}>Item 2</Text>
      <Divider direction="Horizontal" />
      <Text style={{ color: '#fff', fontSize: 16, marginVertical: 10 }}>Item 3</Text>
      <Divider direction="Horizontal" />
      <Text style={{ color: '#fff', fontSize: 16, marginTop: 10 }}>Item 4</Text>
    </View>
  ),
};

export const InColumns: Story = {
  render: () => (
    <View style={{ flexDirection: 'row', padding: 20, backgroundColor: '#1e1e1e', height: 300 }}>
      <View style={{ flex: 1, paddingRight: 20 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>Column 1</Text>
        <Text style={{ color: '#fff', fontSize: 14 }}>Content for the first column goes here.</Text>
      </View>
      <Divider direction="Vertical" />
      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>Column 2</Text>
        <Text style={{ color: '#fff', fontSize: 14 }}>Content for the second column goes here.</Text>
      </View>
      <Divider direction="Vertical" />
      <View style={{ flex: 1, paddingLeft: 20 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>Column 3</Text>
        <Text style={{ color: '#fff', fontSize: 14 }}>Content for the third column goes here.</Text>
      </View>
    </View>
  ),
};

// Both directions showcase
export const BothDirections: Story = {
  render: () => (
    <View style={{ padding: 20, backgroundColor: '#1e1e1e', gap: 30 }}>
      <View>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
          Horizontal Divider
        </Text>
        <Divider direction="Horizontal" length={400} />
      </View>
      
      <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 20 }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
          Vertical Divider
        </Text>
        <Divider direction="Vertical" length={100} />
        <Text style={{ color: '#fff', fontSize: 14 }}>
          Content next to divider
        </Text>
      </View>
    </View>
  ),
};

