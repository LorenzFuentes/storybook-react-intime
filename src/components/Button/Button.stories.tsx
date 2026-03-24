import React from "react";
import { View } from "react-native";
import Button from "./Button";
import type { StoryObj } from '@storybook/react';

export default{
  title:'Component/Button',
  component:Button
}
type Story = StoryObj<typeof Button>;
export const Success: Story ={
  args:{
    label:'Success',
    type:'Success'
  },
  render: (args) =>(
    <View>
      <Button {...args}/>
    </View>
  )
}
export const Error: Story ={
  args:{
    label:'Error',
     type:'Error'
  },
  render: (args) =>(
    <View>
      <Button {...args}/>
    </View>
  )
}

export const Warning: Story ={
  args:{
    label:'Warning',
    type:'Warning'
  },
  render: (args) =>(
    <View>
      <Button {...args}/>
    </View>
  )
}