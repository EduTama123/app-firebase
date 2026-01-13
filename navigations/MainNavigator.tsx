import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import GuardarScreen from "../screens/GuardarScreen";
import LeerScreen from "../screens/LeerScreen";
import EditarScreen from "../screens/EditarScreen";
import EliminarScreen from "../screens/EliminarScreen";
import { NavigationContainer } from "@react-navigation/native";

//icons
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Tab =  createBottomTabNavigator();

function MyTabs(){
    return(
        <Tab.Navigator>
            <Tab.Screen name="Guardar" component={GuardarScreen}
            options={{tabBarIcon: ()=> <MaterialIcons name="save" size={24} color="#0059ff" /> }}
            />
            <Tab.Screen name="Leer" component={LeerScreen}
            options={{ tabBarIcon: ()=> <MaterialIcons name="mark-email-read" size={24} color="#ffe600" /> }}
            />
            <Tab.Screen name="Editar" component={EditarScreen}
            options={{ tabBarIcon: ()=> <MaterialIcons name="edit" size={24} color="#37ff05" /> }}
            />
            <Tab.Screen name="Eliminar" component={EliminarScreen}
            options={{ tabBarIcon: ()=> <MaterialIcons name="delete" size={24} color="#f32121" /> }}
            />
        </Tab.Navigator>
    )
}

export default function MainNav(){
    return(
        <NavigationContainer>
            <MyTabs/>
        </NavigationContainer>
    )
}