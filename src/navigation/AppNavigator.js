import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Splash from "../screens/Splash/index";
import Onboarding from "../screens/Onboarding/index";
import Login from "../screens/Login/index";
import Register from "../screens/Register/index";
import ForgotPassword from "../screens/ForgotPassword/index";
import Home from "../screens/Home/index";
import Tasks from "../screens/Tasks/index";
import Notes from "../screens/Notes/index";
import Calendar from "../screens/Calendar/index";
import Profile from "../screens/Profile/index";
import Settings from "../screens/Settings/index";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Tasks" component={Tasks} />
        <Stack.Screen name="Notes" component={Notes} />
        <Stack.Screen name="Calendar" component={Calendar} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Settings" component={Settings} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}