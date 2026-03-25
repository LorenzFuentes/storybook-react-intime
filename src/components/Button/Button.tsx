import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface ButtonProps {
  label: string;
  type: 'Success' | 'Warning' | 'Error';
  onPress?: () => void;
  disabled?: boolean;
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  type,
  onPress,
  disabled = false,
  size = 'medium',
  fullWidth = false,
}) => {
  const getButtonStyle = () => {
    const baseStyle = {
      ...styles.baseButton,
      ...styles[size],
      ...(fullWidth && styles.fullWidth),
    };

    switch (type) {
      case 'Success':
        return { ...baseStyle, ...styles.ButtonSuccess };
      case 'Warning':
        return { ...baseStyle, ...styles.ButtonWarning };
      case 'Error':
        return { ...baseStyle, ...styles.ButtonError };
      default:
        return baseStyle;
    }
  };

  const getTextStyle = () => {
    const baseTextStyle = { ...styles.baseText, ...styles[`${size}Text`] };
    
    switch (type) {
      case 'Warning':
        return { ...baseTextStyle, ...styles.warningText };
      default:
        return { ...baseTextStyle, ...styles.defaultText };
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      disabled={disabled}
      style={[getButtonStyle(), disabled && styles.disabled]}>
      <Text style={getTextStyle()}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  // Size variants
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    minWidth: 80,
  },
  medium: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    minWidth: 120,
  },
  large: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    minWidth: 160,
  },
  // Type variants
  ButtonSuccess: {
    backgroundColor: '#10b981',
  },
  ButtonWarning: {
    backgroundColor: '#f59e0b',
  },
  ButtonError: {
    backgroundColor: '#ef4444',
  },
  // Text styles
  baseText: {
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  smallText: {
    fontSize: 13,
  },
  mediumText: {
    fontSize: 15,
  },
  largeText: {
    fontSize: 17,
  },
  defaultText: {
    color: '#ffffff',
  },
  warningText: {
    color: '#ffffff',
  },
  // States
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
});

export default Button;