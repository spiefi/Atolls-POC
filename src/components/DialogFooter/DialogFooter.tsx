import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';
import { Divider } from '../Divider';

export interface DialogFooterProps {
  /**
   * Whether to show the divider at the top
   */
  divider?: boolean;
  /**
   * Button group content - typically contains Button components
   */
  children?: ReactNode;
  /**
   * Modes configuration for Figma variables
   */
  modes?: Record<string, string>;
}

export const DialogFooter: React.FC<DialogFooterProps> = ({
  divider = true,
  children,
  modes = {},
}) => {
  // Get design tokens from Figma variables
  // Footer padding is fixed and comes from Dialog/Size collection (not affected by Boolean/Padding)
  const paddingLeftRaw = getVariableByName('dialog/footer/paddingLeft', modes);
  const paddingLeft = paddingLeftRaw !== null && paddingLeftRaw !== undefined ? Number(paddingLeftRaw) : 24;
  
  const paddingRightRaw = getVariableByName('dialog/footer/paddingRight', modes);
  const paddingRight = paddingRightRaw !== null && paddingRightRaw !== undefined ? Number(paddingRightRaw) : 24;
  
  const paddingTopRaw = getVariableByName('dialog/footer/paddingTop', modes);
  const paddingTop = paddingTopRaw !== null && paddingTopRaw !== undefined ? Number(paddingTopRaw) : 24;
  
  const paddingBottomRaw = getVariableByName('dialog/footer/paddingBottom', modes);
  const paddingBottom = paddingBottomRaw !== null && paddingBottomRaw !== undefined ? Number(paddingBottomRaw) : 24;
  
  const buttonGapRaw = getVariableByName('dialog/footer/horizontal/gap', modes);
  const buttonGap = buttonGapRaw !== null && buttonGapRaw !== undefined ? Number(buttonGapRaw) : 8;

  const containerStyles: ViewStyle = {
    paddingLeft: paddingLeft,
    paddingRight: paddingRight,
    paddingTop: paddingTop,
    paddingBottom: paddingBottom,
    position: 'relative',
  };

  const buttonGroupStyles: ViewStyle = {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: buttonGap,
    flexWrap: 'wrap',
  };

  return (
    <View style={containerStyles}>
      {divider && (
        <View style={styles.dividerContainer}>
          <Divider direction="Horizontal" />
        </View>
      )}
      <View style={buttonGroupStyles}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dividerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
  },
});

