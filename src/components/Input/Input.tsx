/**
 * INPUT COMPONENT
 */

// Import React and React Native components
import React from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { borderRadius } from '../../theme/borderRadius';
import { typography } from '../../theme/typography';

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  error?: string;
  disabled?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  size?: 'small' | 'medium' | 'large';
  variant?: 'outlined' | 'filled' | 'underlined';
}

/**
 * INPUT COMPONENT
 * Main component definition with destructured props and default values
 */
const Input: React.FC<InputProps> = ({
  label,                    
  placeholder,              
  value,                   
  onChangeText,            
  error,                  
  disabled = false,         
  secureTextEntry = false,  
  keyboardType = 'default', 
  autoCapitalize = 'sentences',
  multiline = false,        
  numberOfLines = 1,        
  maxLength,               
  size = 'medium',          
  variant = 'outlined',    
}) => {

  const getInputStyle = () => {
    const baseStyle = {
      ...styles.baseInput,      
      ...styles[size],          
      ...styles[variant],      
    };
    if (error) {
      return { ...baseStyle, ...styles.error };
    }
    if (disabled) {
      return { ...baseStyle, ...styles.disabled };
    }
    return baseStyle;
  };

  /**
   * RENDER
   * Returns the JSX structure for the input component
   */
  return (
    <View style={styles.container}>
      {/* Label: Only render if label prop is provided */}
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={getInputStyle()}          
        placeholder={placeholder}         
        value={value}                   
        onChangeText={onChangeText}       
        editable={!disabled}              
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}      
        autoCapitalize={autoCapitalize}  
        multiline={multiline}            
        numberOfLines={numberOfLines}    
        maxLength={maxLength}
        placeholderTextColor={colors.placeholder}
      />
            {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

/**
 * STYLESHEET
 * All styling definitions using React Native's StyleSheet API
 * Organized by functional groups for maintainability
 */
const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
    color: colors.text,
  },
    baseInput: {
    borderRadius: borderRadius.small,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
    small: {
    fontSize: 14,          
    paddingHorizontal: 8,  
    paddingVertical: 6,     
  },
    medium: {
    fontSize: 16,          
    paddingHorizontal: 12,  
    paddingVertical: 8,    
  },
  large: {
    fontSize: 18,          
    paddingHorizontal: 16, 
    paddingVertical: 12,   
  },
    outlined: {
    borderWidth: 1,        
    borderColor: '#ccc',   
    backgroundColor: '#fff', 
  },
    filled: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
    underlined: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    backgroundColor: 'transparent',
    borderRadius: 0,
  },
  
  // STATE STYLES
  error: {
    borderColor: colors.error,
  },
    disabled: {
    backgroundColor: colors.disabled,
    color: colors.placeholder,
  },
    errorText: {
    fontSize: 14,
    color: colors.error,
    marginTop: spacing.xs,
  },
});
export default Input;