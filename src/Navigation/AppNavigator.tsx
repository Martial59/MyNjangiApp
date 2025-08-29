import { createStackNavigator } from '@react-navigation/stack';
import Login from '../Screens/Login';
import Signup from '../Screens/Signup';
import Home from '../Screens/Home';
import Admin_site from '../Screens/Admin_site';
import TabNavigator from './TabNavigator';
import SecureNavigator from './SecureNavigator';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="LOGIN" screenOptions={{headerShown: false}}>
      <Stack.Screen name="LOGIN" component={Login}/>
      <Stack.Screen name="SIGN-UP" component={Signup} />
      <Stack.Screen name="HOME" component={TabNavigator} options={{headerShown: false}}/>
      <Stack.Screen name="Admin_site" component={SecureNavigator}/>
    </Stack.Navigator>
  );

}
