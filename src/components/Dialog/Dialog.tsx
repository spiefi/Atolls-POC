import React, { ReactNode, useMemo } from 'react';
import { View, StyleSheet, ViewStyle, Modal, Text } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';
import { DialogHeader } from '../DialogHeader';
import { DialogFooter } from '../DialogFooter';
import { IconButton } from '../IconButton';
import { XCloseIcon } from './icons';

export type DialogSize = 'Large' | 'Medium' | 'Small';

export interface DialogProps {
  /**
   * Whether the dialog is visible
   */
  visible?: boolean;
  /**
   * Dialog title (if header is shown)
   */
  title?: string;
  /**
   * Content to display in the dialog body
   */
  children?: ReactNode;
  /**
   * Footer content (typically buttons)
   */
  footer?: ReactNode;
  /**
   * Callback when close button is pressed
   */
  onClose?: () => void;
  /**
   * Modes configuration for Figma variables
   */
  modes?: Record<string, string>;
}

export const Dialog: React.FC<DialogProps> = ({
  visible = true,
  title = 'Dialog Title',
  children,
  footer,
  onClose,
  modes = {},
}) => {
  // Derive control values from modes
  const size = modes['Dialog/Size'] || 'Large';
  const showClose = modes['Dialog/Close'] === 'True';
  const showHeader = modes['Dialog/Header'] === 'True';
  const showFooter = modes['Dialog/Footer'] === 'True';

  // Get design tokens from Figma variables
  const overlayPaddingTop = Number(getVariableByName('dialog/overlay/paddingTop', modes)) || 16;
  const overlayPaddingBottom = Number(getVariableByName('dialog/overlay/paddingBottom', modes)) || 16;
  const overlayPaddingRight = Number(getVariableByName('dialog/overlay/paddingRight', modes)) || 72;
  const overlayPaddingLeft = overlayPaddingRight; // Use same value as right (not defined separately in Figma)
  
  const containerBackground = getVariableByName('dialog/background', modes) || '#ffffff';
  const containerRadius = Number(getVariableByName('dialog/radius', modes)) || 24;
  const containerMaxWidth = Number(getVariableByName('dialog/maxWidht', modes)) || 920;
  
  // Use padding-aware spacers that respond to Boolean/Padding collection
  const topSpacerRaw = getVariableByName('padding/dialog/topSpacer1', modes);
  const topSpacerHeight = topSpacerRaw !== null && topSpacerRaw !== undefined ? Number(topSpacerRaw) : 0;
  const bottomSpacerRaw = getVariableByName('padding/dialog/bottomSpacer1', modes);
  const bottomSpacerHeight = bottomSpacerRaw !== null && bottomSpacerRaw !== undefined ? Number(bottomSpacerRaw) : 0;
  
  // Padding variables are size-specific and controlled by Boolean/Padding collection
  const sizeLower = size.toLowerCase(); // 'large', 'medium', 'small'
  const paddingLeftVarName = `padding/dialog/paddingLeft/${sizeLower}`;
  const paddingRightVarName = `padding/dialog/paddingRight/${sizeLower}`;
  
  const paddingLeftRaw = getVariableByName(paddingLeftVarName, modes);
  const paddingRightRaw = getVariableByName(paddingRightVarName, modes);
  
  const mainPaddingLeft = paddingLeftRaw !== null && paddingLeftRaw !== undefined ? Number(paddingLeftRaw) : 24;
  const mainPaddingRight = paddingRightRaw !== null && paddingRightRaw !== undefined ? Number(paddingRightRaw) : 24;
  
  const closeButtonTop = 16;
  const closeButtonRight = 16;

  // Get shadow properties
  const shadowOffsetX0 = Number(getVariableByName('shadow/md/layer-0/offset-x', modes)) || 0;
  const shadowOffsetY0 = Number(getVariableByName('shadow/md/layer-0/offset-y', modes)) || 6;
  const shadowBlur0 = Number(getVariableByName('shadow/md/layer-0/blur', modes)) || 9;
  const shadowSpread0 = Number(getVariableByName('shadow/md/layer-0/spread', modes)) || 6;
  const shadowColor0 = getVariableByName('shadow/md/layer-0/color', modes) || 'rgba(0,0,0,0.03)';
  
  const shadowOffsetX1 = Number(getVariableByName('shadow/md/layer-1/offset-x', modes)) || 0;
  const shadowOffsetY1 = Number(getVariableByName('shadow/md/layer-1/offset-y', modes)) || 4;
  const shadowBlur1 = Number(getVariableByName('shadow/md/layer-1/blur', modes)) || 4;
  const shadowSpread1 = Number(getVariableByName('shadow/md/layer-1/spread', modes)) || 0;
  const shadowColor1 = getVariableByName('shadow/md/layer-1/color', modes) || 'rgba(0,0,0,0.08)';

  const overlayStyles: ViewStyle = useMemo(() => ({
    ...styles.overlay,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingTop: overlayPaddingTop,
    paddingBottom: overlayPaddingBottom,
    paddingLeft: overlayPaddingLeft,
    paddingRight: overlayPaddingRight,
  }), [overlayPaddingTop, overlayPaddingBottom, overlayPaddingLeft, overlayPaddingRight]);

  const containerStyles: ViewStyle = useMemo(() => ({
    backgroundColor: containerBackground,
    borderRadius: containerRadius,
    width: '100%',
    alignSelf: 'center',
    paddingTop: topSpacerHeight,
    paddingBottom: bottomSpacerHeight,
    position: 'relative',
    overflow: 'hidden',
    // @ts-ignore - maxWidth for web
    maxWidth: containerMaxWidth,
    // Shadow for web
    // @ts-ignore - shadowColor is web-only but works in RNWeb
    shadowColor: shadowColor1,
    shadowOffset: { width: shadowOffsetX1, height: shadowOffsetY1 },
    shadowOpacity: 1,
    shadowRadius: shadowBlur1 / 2,
    // @ts-ignore - boxShadow is web-only
    boxShadow: `${shadowOffsetX0}px ${shadowOffsetY0}px ${shadowBlur0}px ${shadowSpread0}px ${shadowColor0}, ${shadowOffsetX1}px ${shadowOffsetY1}px ${shadowBlur1}px ${shadowSpread1}px ${shadowColor1}`,
  }), [containerBackground, containerRadius, topSpacerHeight, bottomSpacerHeight, containerMaxWidth, shadowColor0, shadowColor1, shadowOffsetX0, shadowOffsetY0, shadowOffsetX1, shadowOffsetY1, shadowBlur0, shadowBlur1, shadowSpread0, shadowSpread1]);

  const closeButtonContainerStyles: ViewStyle = {
    position: 'absolute',
    top: closeButtonTop,
    right: closeButtonRight,
    zIndex: 4,
  };

  const contentStyles: ViewStyle = useMemo(() => ({
    paddingLeft: mainPaddingLeft,
    paddingRight: mainPaddingRight,
    width: '100%',
    zIndex: 2,
    // @ts-ignore - For web, add overflow styling
    overflowY: 'auto',
    maxHeight: '60vh',
  }), [mainPaddingLeft, mainPaddingRight]);

  // For Storybook/Web, render without Modal wrapper if visible is always true
  // This allows proper rendering in Storybook canvas
  const dialogContent = (
    <View style={overlayStyles}>
      <View style={containerStyles}>
        {/* Close Button */}
        {showClose && (
          <View style={closeButtonContainerStyles}>
            <IconButton
              icon={<XCloseIcon />}
              emphasis="Low"
              appearance="Secondary"
              size="Medium"
              onPress={onClose}
            />
          </View>
        )}

        {/* Header */}
        {showHeader && (
          <View style={styles.headerContainer}>
            <DialogHeader title={title} divider={true} modes={modes} />
          </View>
        )}

        {/* Content */}
        <View style={contentStyles}>
          {children}
        </View>

        {/* Footer */}
        {showFooter && (
          <View style={styles.footerContainer}>
            <DialogFooter divider={true} modes={modes}>
              {footer}
            </DialogFooter>
          </View>
        )}
      </View>
    </View>
  );

  // Use Modal only when visibility toggle is needed
  if (typeof window !== 'undefined' && visible === true) {
    // In web/Storybook, render directly for better visibility
    return dialogContent;
  }

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      {dialogContent}
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    width: '100%',
    zIndex: 3,
  },
  footerContainer: {
    width: '100%',
    zIndex: 1,
  },
});

