import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';
import React from 'react';
import { View, Text } from 'react-native';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Button label text',
    },
    showStart: {
      control: 'boolean',
      description: 'Show start icon (star)',
    },
    showEnd: {
      control: 'boolean',
      description: 'Show end icon (plus)',
    },
    showBorder: {
      control: 'boolean',
      description: 'Show border',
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
    appearance: {
      control: 'select',
      options: ['Primary'],
      description: 'Button appearance',
    },
    state: {
      control: 'select',
      options: ['idle', 'hover', 'pressed', 'focused', 'disabled'],
      description: 'Button state (for testing)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Default state examples
export const Default: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    showBorder: false,
    emphasis: 'High',
    size: 'Large',
    appearance: 'Primary',
  },
};

// State variations
export const Idle: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    state: 'idle',
  },
};

export const Hover: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    state: 'hover',
  },
};

export const Pressed: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    state: 'pressed',
  },
};

export const Focused: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    state: 'focused',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    state: 'disabled',
  },
};

// Emphasis variations
export const HighEmphasis: Story = {
  args: {
    label: 'High Emphasis',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
  },
};

export const MediumEmphasis: Story = {
  args: {
    label: 'Medium Emphasis',
    showStart: true,
    showEnd: true,
    emphasis: 'Medium',
    size: 'Large',
  },
};

export const LowEmphasis: Story = {
  args: {
    label: 'Low Emphasis',
    showStart: true,
    showEnd: true,
    emphasis: 'Low',
    size: 'Large',
  },
};

// Size variations
export const LargeSize: Story = {
  args: {
    label: 'Large Button',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
  },
};

export const MediumSize: Story = {
  args: {
    label: 'Medium Button',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Medium',
  },
};

export const SmallSize: Story = {
  args: {
    label: 'Small Button',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Small',
  },
};

// Icon variations
export const WithBothIcons: Story = {
  args: {
    label: 'Hello!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
  },
};

export const WithStartIconOnly: Story = {
  args: {
    label: 'Start Icon',
    showStart: true,
    showEnd: false,
    emphasis: 'High',
    size: 'Large',
  },
};

export const WithEndIconOnly: Story = {
  args: {
    label: 'End Icon',
    showStart: false,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
  },
};

export const WithoutIcons: Story = {
  args: {
    label: 'No Icons',
    showStart: false,
    showEnd: false,
    emphasis: 'High',
    size: 'Large',
  },
};

// Border variation
export const WithBorder: Story = {
  args: {
    label: 'With Border',
    showStart: true,
    showEnd: true,
    showBorder: true,
    emphasis: 'High',
    size: 'Large',
  },
};

// All states in one view
export const AllStates: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 20, backgroundColor: '#1e1e1e' }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        All Button States
      </Text>
      <Button label="Idle" showStart={true} showEnd={true} emphasis="High" size="Large" state="idle" />
      <Button label="Hover" showStart={true} showEnd={true} emphasis="High" size="Large" state="hover" />
      <Button label="Pressed" showStart={true} showEnd={true} emphasis="High" size="Large" state="pressed" />
      <Button label="Focused" showStart={true} showEnd={true} emphasis="High" size="Large" state="focused" />
      <Button label="Disabled" showStart={true} showEnd={true} emphasis="High" size="Large" state="disabled" />
    </View>
  ),
};

// All emphasis levels
export const AllEmphasis: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 20, backgroundColor: '#1e1e1e' }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        Emphasis Levels
      </Text>
      <Button label="High Emphasis" showStart={true} showEnd={true} emphasis="High" size="Large" />
      <Button label="Medium Emphasis" showStart={true} showEnd={true} emphasis="Medium" size="Large" />
      <Button label="Low Emphasis" showStart={true} showEnd={true} emphasis="Low" size="Large" />
    </View>
  ),
};

// All sizes
export const AllSizes: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 20, backgroundColor: '#1e1e1e', alignItems: 'flex-start' }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 }}>
        Button Sizes
      </Text>
      <Button label="Large" showStart={true} showEnd={true} emphasis="High" size="Large" />
      <Button label="Medium" showStart={true} showEnd={true} emphasis="High" size="Medium" />
      <Button label="Small" showStart={true} showEnd={true} emphasis="High" size="Small" />
    </View>
  ),
};

// Interactive example
export const Interactive: Story = {
  args: {
    label: 'Click Me!',
    showStart: true,
    showEnd: true,
    emphasis: 'High',
    size: 'Large',
    // No state prop - will be interactive
  },
  render: (args) => (
    <View style={{ padding: 20, backgroundColor: '#1e1e1e' }}>
      <Button
        {...args}
        onPress={() => alert('Button clicked!')}
      />
    </View>
  ),
};

// Complete matrix of emphasis x state
export const EmphasisStateMatrix: Story = {
  render: () => (
    <View style={{ padding: 20, backgroundColor: '#1e1e1e', gap: 30 }}>
      <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}>
        Emphasis × State Matrix
      </Text>
      
      {/* High Emphasis */}
      <View style={{ gap: 10 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>High Emphasis</Text>
        <View style={{ gap: 10 }}>
          <Button label="Idle" emphasis="High" size="Large" state="idle" />
          <Button label="Hover" emphasis="High" size="Large" state="hover" />
          <Button label="Pressed" emphasis="High" size="Large" state="pressed" />
          <Button label="Focused" emphasis="High" size="Large" state="focused" />
          <Button label="Disabled" emphasis="High" size="Large" state="disabled" />
        </View>
      </View>

      {/* Medium Emphasis */}
      <View style={{ gap: 10 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Medium Emphasis</Text>
        <View style={{ gap: 10 }}>
          <Button label="Idle" emphasis="Medium" size="Large" state="idle" />
          <Button label="Hover" emphasis="Medium" size="Large" state="hover" />
          <Button label="Pressed" emphasis="Medium" size="Large" state="pressed" />
          <Button label="Focused" emphasis="Medium" size="Large" state="focused" />
          <Button label="Disabled" emphasis="Medium" size="Large" state="disabled" />
        </View>
      </View>

      {/* Low Emphasis */}
      <View style={{ gap: 10 }}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>Low Emphasis</Text>
        <View style={{ gap: 10 }}>
          <Button label="Idle" emphasis="Low" size="Large" state="idle" />
          <Button label="Hover" emphasis="Low" size="Large" state="hover" />
          <Button label="Pressed" emphasis="Low" size="Large" state="pressed" />
          <Button label="Focused" emphasis="Low" size="Large" state="focused" />
          <Button label="Disabled" emphasis="Low" size="Large" state="disabled" />
        </View>
      </View>
    </View>
  ),
};
