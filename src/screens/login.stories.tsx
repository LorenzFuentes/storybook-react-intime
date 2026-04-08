import React from 'react';
import { View, Alert } from 'react-native';
import LoginScreen from './login';
import type { StoryObj } from '@storybook/react';

export default {
  title: 'Screens/Login',
  component: LoginScreen,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story: React.ComponentType) => (
      <View style={{ flex: 1, backgroundColor: '#f3f4f6' }}>
        <Story />
      </View>
    ),
  ],
};

type Story = StoryObj<typeof LoginScreen>;

export const Default: Story = {
  render: () => <LoginScreen />,
};
export const WithCustomLoginHandler: Story = {
  render: () => (
    <LoginScreen
      onLogin={async (email, password) => {
        console.log('Custom login handler:', { email, password });
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        Alert.alert('Login Success', `Logged in as: ${email}`);
      }}
    />
  ),
};
