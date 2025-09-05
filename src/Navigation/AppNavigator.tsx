import { createStackNavigator } from '@react-navigation/stack';
import Login from '../Screens/Login';
import Signup from '../Screens/Signup';
import Home from '../Screens/Home';
import Act1 from '../Screens/Act1';
import Admin_site from '../Screens/Admin_site';
import TabNavigator from './TabNavigator';
import SecureNavigator from './SecureNavigator';
import { useRoute } from '@react-navigation/native';
import Add_credit from '../Screens/Add_credit';
import Notification from '../Screens/Notification';

const Stack = createStackNavigator();



export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="LOGIN" screenOptions={{headerShown: false}}>
      <Stack.Screen name="LOGIN" component={Login}/>
      <Stack.Screen name="SIGN-UP" component={Signup} />
      <Stack.Screen name="HOME" component={TabNavigator} options={{headerShown: false}}/>
      <Stack.Screen name="Admin_site" component={SecureNavigator}/>
      <Stack.Screen name="Add_credit" component={Add_credit}/>
      <Stack.Screen name="Notification" component={Notification} options={{headerShown:true}}/>
      <Stack.Screen name="Act1" component={Act1} options={({route}) => ({headerShown: true,title: route.params?.sharedText || 'Activity Details'})}/>
    </Stack.Navigator>
  );

}
