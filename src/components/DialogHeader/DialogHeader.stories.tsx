import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { DialogHeader } from './DialogHeader';

const meta: Meta<typeof DialogHeader> = {
  title: 'Components/DialogHeader',
  component: DialogHeader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
      description: 'Title text for the dialog header',
    },
    divider: {
      control: 'boolean',
      description: 'Whether to show the divider at the bottom',
    },
  },
  args: {
    title: 'Dialog Title',
    divider: true,
  },
};

export default meta;

type Story = StoryObj<typeof DialogHeader>;

// Default story
export const Default: Story = {
  args: {},
};

// With custom title
export const CustomTitle: Story = {
  args: {
    title: 'Custom Dialog Header',
  },
};

// Long title
export const LongTitle: Story = {
  args: {
    title: 'This is a very long dialog header title that demonstrates how text wraps',
  },
};

// Short title
export const ShortTitle: Story = {
  args: {
    title: 'Hello',
  },
};

// Without divider
export const WithoutDivider: Story = {
  args: {
    title: 'No Divider Below',
    divider: false,
  },
};

// With divider (explicit)
export const WithDivider: Story = {
  args: {
    title: 'With Divider Below',
    divider: true,
  },
};

// In context - Dialog mockup
export const InDialogContext: Story = {
  render: () => (
    <View style={{ width: 600, backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden' }}>
      <DialogHeader title="Confirm Action" divider={true} />
      <View style={{ padding: 24, gap: 16 }}>
        <Text style={{ fontSize: 16, lineHeight: 24, color: '#333' }}>
          Are you sure you want to proceed with this action? This cannot be undone.
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
          <View style={{ paddingHorizontal: 24, paddingVertical: 12, borderRadius: 6, borderWidth: 1, borderColor: '#ddd' }}>
            <Text style={{ fontSize: 14, fontWeight: '600' }}>Cancel</Text>
          </View>
          <View style={{ paddingHorizontal: 24, paddingVertical: 12, borderRadius: 6, backgroundColor: '#fd5a13' }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#fff' }}>Confirm</Text>
          </View>
        </View>
      </View>
    </View>
  ),
};

// Multiple variations
export const AllVariations: Story = {
  render: () => (
    <View style={{ gap: 40, padding: 20, backgroundColor: '#f5f5f5' }}>
      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          With Divider
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogHeader title="Dialog Title" divider={true} />
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Without Divider
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogHeader title="Dialog Title" divider={false} />
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Long Title
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogHeader title="This is a much longer dialog header title that demonstrates text wrapping behavior" divider={true} />
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Complete Dialog Example
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', width: 500 }}>
          <DialogHeader title="Delete Item?" divider={true} />
          <View style={{ padding: 24 }}>
            <Text style={{ fontSize: 14, lineHeight: 20, color: '#666', marginBottom: 20 }}>
              This action cannot be undone. The item will be permanently deleted.
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
              <View style={{ paddingHorizontal: 20, paddingVertical: 10, borderRadius: 6, backgroundColor: '#e6e6e6' }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#333' }}>Cancel</Text>
              </View>
              <View style={{ paddingHorizontal: 20, paddingVertical: 10, borderRadius: 6, backgroundColor: '#d44202' }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#fff' }}>Delete</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  ),
};

// Different title lengths comparison
export const TitleLengths: Story = {
  render: () => (
    <View style={{ gap: 20, padding: 20, backgroundColor: '#f5f5f5' }}>
      <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', width: 500 }}>
        <DialogHeader title="Short" divider={true} />
      </View>
      <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', width: 500 }}>
        <DialogHeader title="Medium Length Title" divider={true} />
      </View>
      <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', width: 500 }}>
        <DialogHeader title="This is a longer title that takes up more space" divider={true} />
      </View>
      <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden', width: 500 }}>
        <DialogHeader title="This is an extremely long title that demonstrates how the component handles very long text content that might wrap to multiple lines in some cases" divider={true} />
      </View>
    </View>
  ),
};

