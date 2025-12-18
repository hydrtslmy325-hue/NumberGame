import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function GameScreen({gohome}){

   const[random]=useState(50)
    const[userinput,setuserinput]=useState(0)
    const[chanse,setchanse]=useState(5)
    
{/*Math.floor(10+Math.random() *90)*/}
    const test=()=>{
      if(userinput==random){
        Alert.alert("you win")
      }
      if(userinput!==random){
        setchanse(chanse-1)
      }
      if(chanse===0){
        Alert.alert(`${random} GameOver the number is :`)
        gohome()
      }
  
      if(userinput > random){
        Alert.alert("your input biger than number")
      }
      if(userinput < random){
        Alert.alert("your input smoler than number")
      }
  
    }
  
    return(
      <View>

        <TextInput style={styles.inputtext}
        onChangeText={setuserinput}
        value={userinput}
         placeholder="enter number"
        keyboardType="numeric"
        />

       <Text>Chanse left : {chanse} </Text>
  
         <TouchableOpacity onPress={test} style={styles.tocc1}>
<Text>saad</Text>
         </TouchableOpacity>


         <TouchableOpacity onPress={gohome} style={styles.tocc1}>
          <Text>Go Home </Text>
         </TouchableOpacity>
      
      </View>  
    );

}const styles = StyleSheet.create({

  inputtext:{
   paddingHorizontal:15,
    marginVertical:10,
    borderWidth:1,
    fontSize:17,
  },
  tocc1:{
    margin:50,

    alignItems:'center',
    backgroundColor:"#4f41e9ff",
    borderRadius:8,
    paddingHorizontal:15,
    paddingVertical:10,
    width:200,
    
  }
});