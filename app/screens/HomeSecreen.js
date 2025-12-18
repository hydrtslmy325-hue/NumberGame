import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen({gotogame}){
    return(
      <View>
          <TouchableOpacity onPress={gotogame} style={style.tocc2}>
         <Text>Go to Game</Text>
        </TouchableOpacity>
      </View>  
    );
}
  const style=StyleSheet.create({
     
    tocc2:{
      margin:50,
  
      alignItems:'center',
      backgroundColor:"#4f41e9ff",
      borderRadius:8,
      paddingHorizontal:15,
      paddingVertical:10,
      width:200,
      
    },
  })



   