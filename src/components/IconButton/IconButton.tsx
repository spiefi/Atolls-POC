import React, { useState, ReactNode } from 'react';
import { Pressable, View, StyleSheet, ViewStyle } from 'react-native';
import { getVariableByName } from '../../figma-variables-resolver';

export type IconButtonState = 'idle' | 'hover' | 'pressed' | 'focused' | 'disabled';
export type IconButtonAppearance = 'Primary' | 'Secondary';
export type IconButtonEmphasis = 'High' | 'Medium' | 'Low';
export type IconButtonSize = 'Large' | 'Medium' | 'Small';

export interface IconButtonProps {
  /**
   * Icon to display inside the button
   */
  icon: ReactNode;
  /**
   * Button appearance
   */
  appearance?: IconButtonAppearance;
  /**
   * Button emphasis level
   */
  emphasis?: IconButtonEmphasis;
  /**
   * Button size
   */
  size?: IconButtonSize;
  /**
   * Button state for Storybook/testing (when undefined, component manages its own state)
   */
  state?: IconButtonState;
  /**
   * Callback function when button is pressed
   */
  onPress?: () => void;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  appearance = 'Primary',
  emphasis = 'High',
  size = 'Large',
  state,
  onPress,
}) => {
  const [currentState, setCurrentState] = useState<IconButtonState>('idle');
  
  // Use provided state or internal state
  const activeState = state || currentState;
  const isDisabled = activeState === 'disabled';

  // Build mode configuration for variable resolver
  const modeConfig = {
    'IconButton/Appearance': appearance,
    'IconButton/Emphasis': emphasis,
    'IconButton/Size': size,
  };

  // Get design tokens from Figma variables
  const padding = Number(getVariableByName('iconButton/padding', modeConfig)) || 16;
  const iconSize = Number(getVariableByName('iconButton/icon', modeConfig)) || 32;
  const borderRadius = Number(getVariableByName('iconButton/radius', modeConfig)) || 9999;
  const borderWidth = Number(getVariableByName('iconButton/border/width', modeConfig)) || 1;
  const boxShadowSize = Number(getVariableByName('iconButton/boxShadow/size', modeConfig)) || 2;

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
    const emphasisLower = emphasis.toLowerCase();

    const backgroundColor = 
      getVariableByName(`iconButton/${emphasisLower}/${stateName}/background`, modeConfig) ||
      '#fd5a13';

    const borderColor = 
      getVariableByName(`iconButton/${emphasisLower}/${stateName}/border`, modeConfig) ||
      backgroundColor;

    const iconColor = 
      getVariableByName(`iconButton/${emphasisLower}/${stateName}/icon`, modeConfig) ||
      '#ffffff';

    const shadowColor = activeState === 'focused' 
      ? getVariableByName(`iconButton/${emphasisLower}/focus/shadow`, modeConfig)
      : undefined;

    return {
      background: backgroundColor,
      border: borderColor,
      iconColor: iconColor,
      shadowColor: shadowColor,
    };
  };

  const colors = getColors();

  const containerStyles: ViewStyle[] = [
    styles.container,
    {
      backgroundColor: colors.background,
      borderColor: colors.border,
      borderWidth: borderWidth,
      borderRadius: borderRadius,
      padding: padding,
    },
  ];

  // Add focus outline - on web this creates the ring effect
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

  // Clone icon and pass the color and size props
  const iconWithProps = React.isValidElement(icon)
    ? React.cloneElement(icon as React.ReactElement<any>, {
        color: colors.iconColor,
        size: iconSize,
      })
    : icon;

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
      <View style={[styles.iconContainer, { width: iconSize, height: iconSize }]}>
        {iconWithProps}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

