import { useState } from "react";
import { View } from "react-native";
import GameSecreen from "./screens/GameSecreen";
import HomeSecreen from "./screens/HomeSecreen.js";
export default function App(){
  
  const[screen,setScreen]=useState("game")

  

   
return (
<View>

{screen === "game" ?

(<GameSecreen gohome={() => setScreen("home")}/> )

:(<HomeSecreen gotogame={() => setScreen("game") }/>)

}
</View>


);
}