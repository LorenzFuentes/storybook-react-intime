import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Alert, Platform } from 'react-native';
import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { borderRadius } from '../theme/borderRadius';

interface LoginScreenProps {
  initialEmail?: string;
  initialPassword?: string;
  showError?: boolean;
  isLoading?: boolean;
  onLogin?: (email: string, password: string) => Promise<void>;
}

const API_URL = 'https://intime-data.onrender.com/admin';

const LoginScreen: React.FC<LoginScreenProps> = ({
  initialEmail = '',
  initialPassword = '',
  showError = false,
  isLoading = false,
  onLogin,
}) => {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState(initialPassword);
  const [loading, setLoading] = useState(isLoading);
  const [error, setError] = useState(showError ? 'Invalid email or password' : '');

  const fetchWithTimeout = (url: string, timeout = 30000) => {
    return Promise.race([
      fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), timeout)
      ),
    ]);
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setError('');
    setLoading(true);

    try {
      if (onLogin) {
        await onLogin(email, password);
      } else {
        // Show loading message
        // Alert.alert('Please wait', 'Connecting to server...', [{ text: 'OK' }]);
        
        // Fetch with 30 second timeout
        const response: any = await fetchWithTimeout(API_URL, 3000);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        // Check if users is an array
        const usersArray = Array.isArray(users) ? users : [users];
        
        // First check if email exists
        const userExists = usersArray.find((user: any) => 
          user.email?.toLowerCase() === email.toLowerCase()
        );
        
        if (!userExists) {
          setError('Account not found. Please check your email or sign up.');
          setLoading(false); // Stop loading immediately
          return;
        }
        
        // Check if password matches
        const validUser = usersArray.find((user: any) => 
          user.email?.toLowerCase() === email.toLowerCase() && 
          user.password === password
        );
        
        if (validUser) {
          Alert.alert('Success', `Welcome ${validUser.fullname || validUser.username || email}!`);
        } else {
          setError('Incorrect password. Please try again.');
          setLoading(false); // Stop loading immediately
          return;
        }
      }
    } catch (err: any) {
      console.error('Login error:', err);
      
      if (err.message === 'Timeout') {
        setError('Server is waking up. Please try again in 30 seconds.');
      } else if (err.message === 'Network request failed') {
        setError('Cannot connect to server. Please check your internet connection.');
      } else {
        setError('Failed to connect to server. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Contact admin to reset password');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>InTime</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            variant="outlined"
            size="large"
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            variant="outlined"
            size="large"
          />

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotPasswordText} onPress={handleForgotPassword}>
              Forgot Password?
            </Text>
          </View>

          <Button
            label={loading ? "Signing In..." : "Sign In"}
            type="Success"
            onPress={handleLogin}
            disabled={loading}
            size="large"
            fullWidth
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text style={styles.signUpText}>Sign Up</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl * 2,
  },
  title: {
    ...typography.title,
    color: colors.secondary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
  },
  form: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.large,
    padding: spacing.xl,
  },
  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginBottom: spacing.lg,
  },
  forgotPasswordText: {
    ...typography.small,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  errorContainer: {
    marginBottom: spacing.md,
  },
  errorText: {
    ...typography.small,
    color: colors.error,
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  footerText: {
    ...typography.body,
    color: colors.textMuted,
  },
  signUpText: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default LoginScreen;