import React from "react"
import {createDrawerNavigator} from "@react-navigation/drawer"
import home from "./drawerPractise/Home"
import profile from "./drawerPractise/profile"
import setting from "./drawerPractise/settings"
import { createStackNavigator } from "@react-navigation/stack";
import homeStack from "./drawerStackPractise/home"
import detailStack from './drawerStackPractise/details'
import aboustUs from "./drawerStackPractise/aboutUs"
const Drawer = createDrawerNavigator()
const Stack = createStackNavigator()
function HomeStack(){
return(
  <Stack.Navigator>
  <Stack.Screen name="Головна" component={homeStack} />
  <Stack.Screen name="Деталі " component={detailStack}/>
  </Stack.Navigator>
)
}
export default function Layout(){
  return(

   <Drawer.Navigator>
    <Drawer.Screen name="Головна" component={HomeStack} />
    <Drawer.Screen name="Про нас" component={aboustUs} />
    <Drawer.Screen name="Профіль" component={profile}/>
    <Drawer.Screen name="Налаштування"  component={setting} />
   </Drawer.Navigator>

  )
 
}