import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { DialogFooter } from './DialogFooter';
import { Button } from '../Button';
import { DialogHeader } from '../DialogHeader';

const meta: Meta<typeof DialogFooter> = {
  title: 'Components/DialogFooter',
  component: DialogFooter,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    divider: {
      control: 'boolean',
      description: 'Whether to show the divider at the top',
    },
  },
  args: {
    divider: true,
  },
};

export default meta;

type Story = StoryObj<typeof DialogFooter>;

// Default story with buttons
export const Default: Story = {
  render: (args) => (
    <DialogFooter {...args}>
      <Button 
        label="Cancel" 
        showStart={false} 
        showEnd={false} 
        emphasis="Medium" 
        size="Medium"
      />
      <Button 
        label="Submit" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Medium"
      />
    </DialogFooter>
  ),
};

// Without divider
export const WithoutDivider: Story = {
  render: () => (
    <DialogFooter divider={false}>
      <Button 
        label="Cancel" 
        showStart={false} 
        showEnd={false} 
        emphasis="Medium" 
        size="Medium"
      />
      <Button 
        label="Submit" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Medium"
      />
    </DialogFooter>
  ),
};

// With divider (explicit)
export const WithDivider: Story = {
  render: () => (
    <DialogFooter divider={true}>
      <Button 
        label="Cancel" 
        showStart={false} 
        showEnd={false} 
        emphasis="Medium" 
        size="Medium"
      />
      <Button 
        label="Submit" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Medium"
      />
    </DialogFooter>
  ),
};

// Single button
export const SingleButton: Story = {
  render: () => (
    <DialogFooter divider={true}>
      <Button 
        label="OK" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Medium"
      />
    </DialogFooter>
  ),
};

// Three buttons
export const ThreeButtons: Story = {
  render: () => (
    <DialogFooter divider={true}>
      <Button 
        label="Cancel" 
        showStart={false} 
        showEnd={false} 
        emphasis="Low" 
        size="Medium"
      />
      <Button 
        label="Save Draft" 
        showStart={false} 
        showEnd={false} 
        emphasis="Medium" 
        size="Medium"
      />
      <Button 
        label="Publish" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Medium"
      />
    </DialogFooter>
  ),
};

// Different button sizes
export const MixedButtonSizes: Story = {
  render: () => (
    <DialogFooter divider={true}>
      <Button 
        label="Cancel" 
        showStart={false} 
        showEnd={false} 
        emphasis="Medium" 
        size="Medium"
      />
      <Button 
        label="Submit" 
        showStart={false} 
        showEnd={false} 
        emphasis="High" 
        size="Large"
      />
    </DialogFooter>
  ),
};

// Complete dialog example
export const CompleteDialog: Story = {
  render: () => (
    <View style={{ width: 600, backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden' }}>
      <DialogHeader title="Confirm Action" divider={true} />
      <View style={{ padding: 24, gap: 16 }}>
        <Text style={{ fontSize: 16, lineHeight: 24, color: '#333' }}>
          Are you sure you want to proceed with this action? This cannot be undone.
        </Text>
      </View>
      <DialogFooter divider={true}>
        <Button 
          label="Cancel" 
          showStart={false} 
          showEnd={false} 
          emphasis="Medium" 
          size="Medium"
        />
        <Button 
          label="Confirm" 
          showStart={false} 
          showEnd={false} 
          emphasis="High" 
          size="Medium"
        />
      </DialogFooter>
    </View>
  ),
};

// Delete confirmation dialog
export const DeleteDialog: Story = {
  render: () => (
    <View style={{ width: 500, backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden' }}>
      <DialogHeader title="Delete Item?" divider={true} />
      <View style={{ padding: 24 }}>
        <Text style={{ fontSize: 14, lineHeight: 20, color: '#666', marginBottom: 20 }}>
          This action cannot be undone. The item will be permanently deleted from the system.
        </Text>
      </View>
      <DialogFooter divider={true}>
        <Button 
          label="Cancel" 
          showStart={false} 
          showEnd={false} 
          emphasis="Medium" 
          size="Medium"
        />
        <Button 
          label="Delete" 
          showStart={false} 
          showEnd={false} 
          emphasis="High" 
          size="Medium"
        />
      </DialogFooter>
    </View>
  ),
};

// Form dialog
export const FormDialog: Story = {
  render: () => (
    <View style={{ width: 700, backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden' }}>
      <DialogHeader title="Edit Profile" divider={true} />
      <View style={{ padding: 24, gap: 20 }}>
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#333' }}>Name</Text>
          <View style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 12 }}>
            <Text style={{ fontSize: 14, color: '#666' }}>John Doe</Text>
          </View>
        </View>
        <View style={{ gap: 8 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#333' }}>Email</Text>
          <View style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 6, padding: 12 }}>
            <Text style={{ fontSize: 14, color: '#666' }}>john@example.com</Text>
          </View>
        </View>
      </View>
      <DialogFooter divider={true}>
        <Button 
          label="Cancel" 
          showStart={false} 
          showEnd={false} 
          emphasis="Medium" 
          size="Medium"
        />
        <Button 
          label="Save Changes" 
          showStart={false} 
          showEnd={false} 
          emphasis="High" 
          size="Medium"
        />
      </DialogFooter>
    </View>
  ),
};

// Multiple variations showcase
export const AllVariations: Story = {
  render: () => (
    <View style={{ gap: 40, padding: 20, backgroundColor: '#f5f5f5' }}>
      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          With Divider (Default)
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogFooter divider={true}>
            <Button 
              label="Cancel" 
              showStart={false} 
              showEnd={false} 
              emphasis="Medium" 
              size="Medium"
            />
            <Button 
              label="Submit" 
              showStart={false} 
              showEnd={false} 
              emphasis="High" 
              size="Medium"
            />
          </DialogFooter>
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Without Divider
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogFooter divider={false}>
            <Button 
              label="Cancel" 
              showStart={false} 
              showEnd={false} 
              emphasis="Medium" 
              size="Medium"
            />
            <Button 
              label="Submit" 
              showStart={false} 
              showEnd={false} 
              emphasis="High" 
              size="Medium"
            />
          </DialogFooter>
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Three Buttons
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogFooter divider={true}>
            <Button 
              label="Cancel" 
              showStart={false} 
              showEnd={false} 
              emphasis="Low" 
              size="Medium"
            />
            <Button 
              label="Save Draft" 
              showStart={false} 
              showEnd={false} 
              emphasis="Medium" 
              size="Medium"
            />
            <Button 
              label="Publish" 
              showStart={false} 
              showEnd={false} 
              emphasis="High" 
              size="Medium"
            />
          </DialogFooter>
        </View>
      </View>

      <View>
        <Text style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 'bold' }}>
          Single Button
        </Text>
        <View style={{ backgroundColor: '#fff', borderRadius: 8, overflow: 'hidden' }}>
          <DialogFooter divider={true}>
            <Button 
              label="OK" 
              showStart={false} 
              showEnd={false} 
              emphasis="High" 
              size="Medium"
            />
          </DialogFooter>
        </View>
      </View>
    </View>
  ),
};

