import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { IconButton } from './IconButton';
import { StarIcon } from '../Button/icons';

const meta: Meta<typeof IconButton> = {
  title: 'Components/IconButton',
  component: IconButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    appearance: {
      control: 'select',
      options: ['Primary', 'Secondary'],
      description: 'Button appearance',
    },
    emphasis: {
      control: 'select',
      options: ['High', 'Medium', 'Low'],
      description: 'Button emphasis level',
    },
    size: {
      control: 'select',
      options: ['Large', 'Medium', 'Small'],
      description: 'Button size',
    },
    state: {
      control: 'select',
      options: ['idle', 'hover', 'pressed', 'focused', 'disabled'],
      description: 'Button state (for testing)',
    },
  },
  args: {
    icon: <StarIcon />,
    appearance: 'Primary',
    emphasis: 'High',
    size: 'Large',
  },
};

export default meta;

type Story = StoryObj<typeof IconButton>;

// Default story
export const Default: Story = {
  args: {},
};

// State variations
export const Idle: Story = {
  args: {
    state: 'idle',
  },
};

export const Hover: Story = {
  args: {
    state: 'hover',
  },
};

export const Pressed: Story = {
  args: {
    state: 'pressed',
  },
};

export const Focused: Story = {
  args: {
    state: 'focused',
  },
};

export const Disabled: Story = {
  args: {
    state: 'disabled',
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 20, backgroundColor: '#1e1e1e' }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        All Icon Button States
      </Text>
      <View style={{ gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text style={{ color: '#fff', width: 80 }}>Idle:</Text>
          <IconButton icon={<StarIcon />} state="idle" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text style={{ color: '#fff', width: 80 }}>Hover:</Text>
          <IconButton icon={<StarIcon />} state="hover" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text style={{ color: '#fff', width: 80 }}>Pressed:</Text>
          <IconButton icon={<StarIcon />} state="pressed" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text style={{ color: '#fff', width: 80 }}>Focused:</Text>
          <IconButton icon={<StarIcon />} state="focused" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <Text style={{ color: '#fff', width: 80 }}>Disabled:</Text>
          <IconButton icon={<StarIcon />} state="disabled" />
        </View>
      </View>
    </View>
  ),
};

// Emphasis variations
export const HighEmphasis: Story = {
  args: {
    emphasis: 'High',
  },
};

export const MediumEmphasis: Story = {
  args: {
    emphasis: 'Medium',
  },
};

export const LowEmphasis: Story = {
  args: {
    emphasis: 'Low',
  },
};

// Size variations
export const LargeSize: Story = {
  args: {
    size: 'Large',
  },
};

export const MediumSize: Story = {
  args: {
    size: 'Medium',
  },
};

export const SmallSize: Story = {
  args: {
    size: 'Small',
  },
};

// Comprehensive showcase
export const AllVariations: Story = {
  render: () => (
    <View style={{ gap: 32, padding: 20, backgroundColor: '#1e1e1e' }}>
      <View style={{ gap: 16 }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>High Emphasis - All Sizes</Text>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Large</Text>
            <IconButton icon={<StarIcon />} emphasis="High" size="Large" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Medium</Text>
            <IconButton icon={<StarIcon />} emphasis="High" size="Medium" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Small</Text>
            <IconButton icon={<StarIcon />} emphasis="High" size="Small" />
          </View>
        </View>
      </View>

      <View style={{ gap: 16 }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Medium Emphasis - All Sizes</Text>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Large</Text>
            <IconButton icon={<StarIcon />} emphasis="Medium" size="Large" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Medium</Text>
            <IconButton icon={<StarIcon />} emphasis="Medium" size="Medium" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Small</Text>
            <IconButton icon={<StarIcon />} emphasis="Medium" size="Small" />
          </View>
        </View>
      </View>

      <View style={{ gap: 16 }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>Low Emphasis - All Sizes</Text>
        <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Large</Text>
            <IconButton icon={<StarIcon />} emphasis="Low" size="Large" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Medium</Text>
            <IconButton icon={<StarIcon />} emphasis="Low" size="Medium" />
          </View>
          <View>
            <Text style={{ color: '#fff', marginBottom: 8, fontSize: 12 }}>Small</Text>
            <IconButton icon={<StarIcon />} emphasis="Low" size="Small" />
          </View>
        </View>
      </View>
    </View>
  ),
};

