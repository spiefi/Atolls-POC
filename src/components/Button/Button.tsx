import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle, TextStyle, Pressable } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';
import { PlusIcon, StarIcon } from './icons';

export type ButtonState = 'idle' | 'hover' | 'pressed' | 'focused' | 'disabled';
export type ButtonEmphasis = 'High' | 'Medium' | 'Low';
export type ButtonSize = 'Large' | 'Medium' | 'Small';
export type ButtonAppearance = 'Primary';

export interface ButtonProps {
  /**
   * Button label text
   */
  label?: string;
  /**
   * Show start icon (star)
   */
  showStart?: boolean;
  /**
   * Show end icon (plus)
   */
  showEnd?: boolean;
  /**
   * Show border
   */
  showBorder?: boolean;
  /**
   * Button emphasis level
   */
  emphasis?: ButtonEmphasis;
  /**
   * Button size
   */
  size?: ButtonSize;
  /**
   * Button appearance
   */
  appearance?: ButtonAppearance;
  /**
   * Button state for Storybook/testing (when undefined, component manages its own state)
   */
  state?: ButtonState;
  /**
   * Callback function when button is pressed
   */
  onPress?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  label = 'Hello!',
  showStart = true,
  showEnd = true,
  showBorder = false,
  emphasis = 'High',
  size = 'Large',
  appearance = 'Primary',
  state,
  onPress,
}) => {
  const [currentState, setCurrentState] = useState<ButtonState>('idle');
  
  // Use provided state or internal state
  const activeState = state || currentState;
  const isDisabled = activeState === 'disabled';

  // Build mode configuration for variable resolver
  const modeConfig = {
    'Button/Appearance': appearance,
    'Button/Emphasis': emphasis,
    'Button/Size': size,
    '1/Start': showStart ? 'On' : 'Off',
    '2/End': showEnd ? 'On' : 'Off',
    'Boolean/Border': showBorder ? 'On' : 'Off',
  };

  // Get design tokens from Figma variables based on emphasis and size
  const emphasisLower = emphasis.toLowerCase();
  const sizeLower = size.toLowerCase();
  
  // Get size-specific properties - these automatically scale based on Button/Size mode
  const iconSize = Number(getVariableByName('button/icon', modeConfig)) || 36;
  const fontSize = Number(getVariableByName('button/label/fontSize', modeConfig)) || 22;
  const fontWeight = String(getVariableByName('button/label/fontWeight', modeConfig)) || '700';
  const lineHeight = Number(getVariableByName('button/label/lineHeight', modeConfig)) || 36;
  const gap = Number(getVariableByName('button/gap', modeConfig)) || 16;
  const paddingLeft = Number(getVariableByName(`button/${sizeLower}/padding/left`, modeConfig)) || 24;
  const paddingRight = Number(getVariableByName(`button/${sizeLower}/padding/right`, modeConfig)) || 24;
  const paddingVertical = Number(getVariableByName('button/padding/vertical', modeConfig)) || 14;
  const borderRadius = Number(getVariableByName('button/cornerRadius', modeConfig)) || 99;
  const baseBorderWidth = Number(getVariableByName('button/borderWidth', modeConfig)) || 1;
  const boxShadowSize = Number(getVariableByName('button/boxShadow/size', modeConfig)) || 2;

  // Get colors based on emphasis and state
  const getColors = () => {
    const stateMap = {
      'idle': 'idle',
      'hover': 'hover',
      'pressed': 'pressed',
      'focused': 'focus',
      'disabled': 'disabled',
    };
    const stateName = stateMap[activeState];

    // Try emphasis-specific colors first, then fall back to general button colors
    const backgroundColor = 
      getVariableByName(`button/${emphasisLower}/${stateName}/background`, modeConfig) ||
      getVariableByName(`button/${stateName}/background`, modeConfig) ||
      '#0d0d0d';

    const borderColor = 
      getVariableByName(`button/${emphasisLower}/${stateName}/border`, modeConfig) ||
      getVariableByName(`button/${stateName}/border`, modeConfig) ||
      backgroundColor;

    const iconColor = 
      activeState === 'disabled'
        ? getVariableByName(`button/${emphasisLower}/icon/disable`, modeConfig) ||
          getVariableByName('button/icon/disable/color', modeConfig) ||
          '#e6e6e6'
        : getVariableByName(`button/${emphasisLower}/icon`, modeConfig) ||
          getVariableByName('button/icon/color', modeConfig) ||
          '#ffffff';

    const labelColor = 
      activeState === 'disabled'
        ? getVariableByName(`button/${emphasisLower}/label/disable`, modeConfig) ||
          getVariableByName('button/label/disable/color', modeConfig) ||
          '#e6e6e6'
        : getVariableByName(`button/${emphasisLower}/label`, modeConfig) ||
          getVariableByName('button/label/color', modeConfig) ||
          '#ffffff';

    const shadowColor = activeState === 'focused' 
      ? getVariableByName('button/focus/shadow', modeConfig)
      : undefined;

    return {
      background: backgroundColor,
      border: borderColor,
      iconColor: iconColor,
      labelColor: labelColor,
      shadowColor: shadowColor,
    };
  };

  const colors = getColors();

  // Calculate border width
  const borderWidth = showBorder || emphasis === 'Medium' ? baseBorderWidth : 0;

  const containerStyles: ViewStyle[] = [
    styles.container,
    {
      backgroundColor: colors.background,
      borderColor: colors.border,
      borderWidth: borderWidth,
      borderRadius: borderRadius,
      paddingLeft: paddingLeft,
      paddingRight: paddingRight,
      paddingVertical: paddingVertical,
    },
  ];

  // Add focus outline - on web this creates the orange ring effect
  if (activeState === 'focused' && colors.shadowColor) {
    containerStyles.push({
      // Use outlineWidth and outlineColor for web (React Native Web supports this)
      // @ts-ignore - outlineWidth/outlineColor are web-only but work in RNWeb
      outlineWidth: boxShadowSize,
      // @ts-ignore
      outlineColor: colors.shadowColor,
      // @ts-ignore
      outlineStyle: 'solid',
    });
  }

  const textStyles: TextStyle = {
    color: colors.labelColor,
    fontSize: fontSize,
    fontWeight: fontWeight as any,
    lineHeight: lineHeight,
    fontFamily: 'Inter',
  };

  const handlePressIn = () => {
    if (!state && !isDisabled) {
      setCurrentState('pressed');
    }
  };

  const handlePressOut = () => {
    if (!state && !isDisabled) {
      setCurrentState('idle');
    }
  };

  const handleHoverIn = () => {
    if (!state && !isDisabled && currentState === 'idle') {
      setCurrentState('hover');
    }
  };

  const handleHoverOut = () => {
    if (!state && !isDisabled && currentState === 'hover') {
      setCurrentState('idle');
    }
  };

  const handlePress = () => {
    if (!isDisabled && onPress) {
      onPress();
    }
  };

  return (
    <Pressable
      style={containerStyles}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      disabled={isDisabled}
    >
      <View style={styles.content}>
        {showStart && (
          <View style={{ marginRight: gap }}>
            <StarIcon size={iconSize} color={colors.iconColor} />
          </View>
        )}
        <Text style={textStyles}>{label}</Text>
        {showEnd && (
          <View style={{ marginLeft: gap }}>
            <PlusIcon size={iconSize} color={colors.iconColor} />
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
