import React from "react";
import { View } from "react-native";
import Input from "./Input";
import type { StoryObj } from '@storybook/react';

export default {
  title: 'Component/Input',
  component: Input,
  argTypes: {
    keyboardType: {
      control: { type: 'select' },
      options: ['default', 'email-address', 'numeric', 'phone-pad'],
    },
    autoCapitalize: {
      control: { type: 'select' },
      options: ['none', 'sentences', 'words', 'characters'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    variant: {
      control: { type: 'select' },
      options: ['outlined', 'filled', 'underlined'],
    },
  },
};

type Story = StoryObj<typeof Input>;

// export const Default: Story = {
//   args: {
//     placeholder: 'Enter text here',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    keyboardType: 'email-address',
  },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <Input {...args} />
    </View>
  ),
};

// export const WithValue: Story = {
//   args: {
//     label: 'Name',
//     placeholder: 'Enter your name',
//     value: 'John Doe',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const WithError: Story = {
//   args: {
//     label: 'Password',
//     placeholder: 'Enter your password',
//     error: 'Password must be at least 8 characters',
//     secureTextEntry: true,
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Disabled: Story = {
//   args: {
//     label: 'Disabled Input',
//     placeholder: 'This input is disabled',
//     value: 'Cannot edit this',
//     disabled: true,
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Small: Story = {
//   args: {
//     label: 'Small Input',
//     placeholder: 'Small size',
//     size: 'small',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Large: Story = {
//   args: {
//     label: 'Large Input',
//     placeholder: 'Large size',
//     size: 'large',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Outlined: Story = {
//   args: {
//     label: 'Outlined Input',
//     placeholder: 'Outlined variant',
//     variant: 'outlined',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Filled: Story = {
//   args: {
//     label: 'Filled Input',
//     placeholder: 'Filled variant',
//     variant: 'filled',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Underlined: Story = {
//   args: {
//     label: 'Underlined Input',
//     placeholder: 'Underlined variant',
//     variant: 'underlined',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Numeric: Story = {
//   args: {
//     label: 'Age',
//     placeholder: 'Enter your age',
//     keyboardType: 'numeric',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Phone: Story = {
//   args: {
//     label: 'Phone Number',
//     placeholder: 'Enter your phone number',
//     keyboardType: 'phone-pad',
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const Multiline: Story = {
//   args: {
//     label: 'Description',
//     placeholder: 'Enter a description',
//     multiline: true,
//     numberOfLines: 4,
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

// export const WithMaxLength: Story = {
//   args: {
//     label: 'Username',
//     placeholder: 'Enter username (max 10 chars)',
//     maxLength: 10,
//   },
//   render: (args) => (
//     <View style={{ padding: 16 }}>
//       <Input {...args} />
//     </View>
//   ),
// };

export const Password: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    secureTextEntry: true,
  },
  render: (args) => (
    <View style={{ padding: 16 }}>
      <Input {...args} />
    </View>
  ),
};
