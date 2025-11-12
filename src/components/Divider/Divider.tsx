import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';

export type DividerDirection = 'Horizontal' | 'Vertical';
export type DividerSize = 'Large';
export type DividerAppearance = 'Primary';

export interface DividerProps {
  /**
   * Direction of the divider
   */
  direction?: DividerDirection;
  /**
   * Size of the divider
   */
  size?: DividerSize;
  /**
   * Appearance of the divider
   */
  appearance?: DividerAppearance;
  /**
   * Custom width (for horizontal) or height (for vertical) in pixels
   * If not provided, the divider will expand to fill available space
   */
  length?: number;
}

export const Divider: React.FC<DividerProps> = ({
  direction = 'Horizontal',
  size = 'Large',
  appearance = 'Primary',
  length,
}) => {
  // Build mode configuration for variable resolver
  const modeConfig = {
    'Divider/Size': size,
    'Divider/Appearance': appearance,
  };

  // Get design tokens from Figma variables
  const thickness = Number(getVariableByName('Divider/size', modeConfig)) || 1;
  const backgroundColor = getVariableByName('Divider/background/color', modeConfig) || '#e6e6e6';

  const dividerStyles: ViewStyle[] = [
    styles.divider,
    {
      backgroundColor: backgroundColor,
    },
  ];

  if (direction === 'Horizontal') {
    dividerStyles.push({
      height: thickness,
      width: length !== undefined ? length : '100%',
    });
  } else {
    dividerStyles.push({
      width: thickness,
      height: length !== undefined ? length : '100%',
    });
  }

  return <View style={dividerStyles} />;
};

const styles = StyleSheet.create({
  divider: {
    // Base styles
  },
});

