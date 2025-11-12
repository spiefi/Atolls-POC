import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';
import { Divider } from '../Divider';

export interface DialogHeaderProps {
  /**
   * Title text for the dialog header
   */
  title?: string;
  /**
   * Whether to show the divider at the bottom
   */
  divider?: boolean;
  /**
   * Modes configuration for Figma variables
   */
  modes?: Record<string, string>;
}

export const DialogHeader: React.FC<DialogHeaderProps> = ({
  title = 'Dialog Title',
  divider = true,
  modes = {},
}) => {
  // Get design tokens from Figma variables
  // Header padding is fixed and comes from Dialog/Size collection (not affected by Boolean/Padding)
  const paddingLeftRaw = getVariableByName('dialog/header/paddingLeft', modes);
  const paddingLeft = paddingLeftRaw !== null && paddingLeftRaw !== undefined ? Number(paddingLeftRaw) : 24;
  
  const paddingRightRaw = getVariableByName('dialog/header/paddingRight', modes);
  const paddingRight = paddingRightRaw !== null && paddingRightRaw !== undefined ? Number(paddingRightRaw) : 64;
  
  const paddingTopRaw = getVariableByName('dialog/header/paddingTop', modes);
  const paddingTop = paddingTopRaw !== null && paddingTopRaw !== undefined ? Number(paddingTopRaw) : 24;
  
  const paddingBottomRaw = getVariableByName('dialog/header/paddingBottom', modes);
  const paddingBottom = paddingBottomRaw !== null && paddingBottomRaw !== undefined ? Number(paddingBottomRaw) : 24;
  
  const titleFontSize = Number(getVariableByName('dialog/header/title/fontSize', modes)) || 24;
  const titleLineHeight = Number(getVariableByName('dialog/header/title/lineHeight', modes)) || 32;
  const titleFontWeight = String(getVariableByName('dialog/header/title/fontWeight', modes)) || '500';
  const titleFontFamily = String(getVariableByName('Typography/headline/fontFamily', modes)) || 'New Spirit';

  const containerStyles: ViewStyle = {
    paddingLeft: paddingLeft,
    paddingRight: paddingRight,
    paddingTop: paddingTop,
    paddingBottom: paddingBottom,
    position: 'relative',
  };

  const titleStyles: TextStyle = {
    fontSize: titleFontSize,
    lineHeight: titleLineHeight,
    fontWeight: titleFontWeight as any,
    fontFamily: titleFontFamily,
    color: '#000000',
  };

  return (
    <View style={containerStyles}>
      <Text style={titleStyles}>{title}</Text>
      {divider && (
        <View style={styles.dividerContainer}>
          <Divider direction="Horizontal" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dividerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

