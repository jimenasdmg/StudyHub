import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Home from "../screens/Home";
import Tasks from "../screens/Tasks";
import Notes from "../screens/Notes";
import Calendar from "../screens/Calendar";
import Profile from "../screens/Profile";

import { COLORS } from "../constants/theme";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#999",

        tabBarStyle: {
          height: 70,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 0,
          elevation: 10,
          shadowOpacity: 0.1,
        },

        tabBarIcon: ({ color, size }) => {
          let icon;

          switch (route.name) {
            case "Inicio":
              icon = "home";
              break;

            case "Tareas":
              icon = "checkbox";
              break;

            case "Notas":
              icon = "document-text";
              break;

            case "Calendario":
              icon = "calendar";
              break;

            case "Perfil":
              icon = "person";
              break;
          }

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Inicio" component={Home} />
      <Tab.Screen name="Tareas" component={Tasks} />
      <Tab.Screen name="Notas" component={Notes} />
      <Tab.Screen name="Calendario" component={Calendar} />
      <Tab.Screen name="Perfil" component={Profile} />
    </Tab.Navigator>
  );
}
