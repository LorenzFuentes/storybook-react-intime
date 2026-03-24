import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'


interface ButtonProps {
  label:string,
  type: 'Success' |'Warning' |'Error',
}


const Button: React.FC<ButtonProps> =({
  label,
  type
}) =>{

  if (type === 'Success'){
    return(
        <TouchableOpacity style={styles.ButtonSuccess}>
            <Text>{label}</Text>
        </TouchableOpacity>
      )
  }
    if (type === 'Error'){
    return(
        <TouchableOpacity style={styles.ButtonError}>
            <Text>{label}</Text>
        </TouchableOpacity>
      )
  }
   if (type === 'Warning'){
    return(
        <TouchableOpacity style={styles.ButtonWarning}>
            <Text>{label}</Text>
        </TouchableOpacity>
      )
  }
  
}


const styles = StyleSheet.create({
  ButtonSuccess:{
    backgroundColor:'green',
  },
   ButtonWarning:{
    backgroundColor:'yellow',
  },
   ButtonError:{
    backgroundColor:'red',
  }
})


export default Button