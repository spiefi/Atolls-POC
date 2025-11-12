import type { Meta, StoryObj } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import React from 'react';
import { View, Text } from 'react-native';
import { Dialog, type DialogProps, type DialogSize } from './Dialog';
import { Button } from '../Button';

type DialogStoryArgs = {
  visible: NonNullable<DialogProps['visible']>;
  title: NonNullable<DialogProps['title']>;
  bodyText: string;
  dialogSize: DialogSize;
  showHeader: boolean;
  showFooter: boolean;
  showClose: boolean;
  padding: boolean;
};

const buildModes = ({
  dialogSize,
  showHeader,
  showFooter,
  showClose,
  padding,
}: DialogStoryArgs): NonNullable<DialogProps['modes']> => ({
  'Dialog/Size': dialogSize,
  'Dialog/Header': showHeader ? 'True' : 'False',
  'Dialog/Footer': showFooter ? 'True' : 'False',
  'Dialog/Close': showClose ? 'True' : 'False',
  'Boolean/Padding': padding ? 'On' : 'Off',
});

const meta = {
  title: 'Components/Dialog',
  component: Dialog as unknown as React.FC<DialogStoryArgs>,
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
    dialogSize: {
      control: 'select',
      options: ['Large', 'Medium', 'Small'],
      description: 'Dialog size mode',
    },
    showHeader: {
      control: 'boolean',
      description: 'Toggle the header via Dialog/Header mode',
    },
    showFooter: {
      control: 'boolean',
      description: 'Toggle the footer via Dialog/Footer mode',
    },
    showClose: {
      control: 'boolean',
      description: 'Toggle the close button via Dialog/Close mode',
    },
    padding: {
      control: 'boolean',
      description: 'Toggle Boolean/Padding mode',
    },
    bodyText: {
      control: 'text',
      description: 'Dialog body text content',
    },
  },
  render: ({
    dialogSize,
    showHeader,
    showFooter,
    showClose,
    padding,
    bodyText,
    visible,
    title,
  }: DialogStoryArgs) => {
    const modes = buildModes({
      dialogSize,
      showHeader,
      showFooter,
      showClose,
      padding,
      bodyText,
      visible,
      title,
    });

    return (
      <Dialog
        visible={visible}
        title={title}
        modes={modes}
        onClose={action('onClose')}
        footer={
          <>
            <Button
              label="Cancel"
              emphasis="Medium"
              size="Medium"
              showStart={false}
              showEnd={false}
              onPress={action('cancel')}
            />
            <Button
              label="Submit"
              emphasis="High"
              size="Medium"
              showStart={false}
              showEnd={false}
              onPress={action('submit')}
            />
          </>
        }
      >
        <View
          style={{
            padding: 32,
            backgroundColor: '#ffefef',
            borderWidth: 1,
            borderColor: '#b52222',
            borderStyle: 'dashed',
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              textAlign: 'center',
              color: '#c71111',
              fontSize: 18,
              fontWeight: 'bold',
            }}
          >
            {bodyText}
          </Text>
        </View>
      </Dialog>
    );
  },
  args: {
    visible: true,
    title: 'Dialog Title',
    bodyText: 'Placeholder content for the dialog body.',
    dialogSize: 'Large',
    showHeader: true,
    showFooter: true,
    showClose: true,
    padding: true,
  },
} satisfies Meta<DialogStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};


