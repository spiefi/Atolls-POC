import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from './Dialog';
import React from 'react';
import { View, Text } from 'react-native';
import { Button } from '../Button';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    layout: 'fullscreen',
    docs: {
      story: {
        inline: false,
        iframeHeight: 600,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['Large', 'Medium', 'Small'],
      description: 'Size of the dialog',
    },
    padding: {
      control: 'boolean',
      description: 'Whether to show padding around the dialog',
    },
    showClose: {
      control: 'boolean',
      description: 'Whether to show the close button',
    },
    showHeader: {
      control: 'boolean',
      description: 'Whether to show the header',
    },
    showFooter: {
      control: 'boolean',
      description: 'Whether to show the footer',
    },
    title: {
      control: 'text',
      description: 'Dialog title',
    },
    visible: {
      control: 'boolean',
      description: 'Whether the dialog is visible',
    },
    footer: {
      control: false,
      description: 'Footer content (typically buttons)',
    },
    children: {
      control: false,
      description: 'Content to display in the dialog body',
    },
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button
            label="Cancel"
            emphasis="Medium"
            size="Medium"
            showStart={false}
            showEnd={false}
          />
          <Button
            label="Submit"
            emphasis="High"
            size="Medium"
            showStart={false}
            showEnd={false}
          />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>
          Placeholder
        </Text>
      </View>
    </Dialog>
  ),
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: true,
    showClose: true,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button
            label="Cancel"
            emphasis="Medium"
            size="Medium"
            showStart={false}
            showEnd={false}
          />
          <Button
            label="Submit"
            emphasis="High"
            size="Medium"
            showStart={false}
            showEnd={false}
          />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>
          Placeholder
        </Text>
      </View>
    </Dialog>
  ),
};

export const Large: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: true,
    showClose: true,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const Medium: Story = {
  args: {
    visible: true,
    size: 'Medium',
    padding: true,
    showClose: true,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const Small: Story = {
  args: {
    visible: true,
    size: 'Small',
    padding: true,
    showClose: true,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const NoPadding: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: false,
    showClose: true,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const NoClose: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: true,
    showClose: false,
    showHeader: true,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const NoHeader: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: true,
    showClose: true,
    showHeader: false,
    showFooter: true,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog
      {...args}
      footer={
        <>
          <Button label="Cancel" emphasis="Medium" size="Medium" showStart={false} showEnd={false} />
          <Button label="Submit" emphasis="High" size="Medium" showStart={false} showEnd={false} />
        </>
      }
    >
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const NoFooter: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: true,
    showClose: true,
    showHeader: true,
    showFooter: false,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog {...args}>
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

export const MinimalDialog: Story = {
  args: {
    visible: true,
    size: 'Large',
    padding: false,
    showClose: false,
    showHeader: false,
    showFooter: false,
    title: 'Dialog Title',
  },
  render: (args) => (
    <Dialog {...args}>
      <View style={{ padding: 112, backgroundColor: '#ffefef', borderWidth: 1, borderColor: '#b52222', borderStyle: 'dashed', borderRadius: 2 }}>
        <Text style={{ textAlign: 'center', color: '#c71111', fontSize: 22, fontWeight: 'bold' }}>Placeholder</Text>
      </View>
    </Dialog>
  ),
};

