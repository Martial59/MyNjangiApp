import { createStackNavigator } from '@react-navigation/stack';
import Admin_site from '../Screens/Admin_site';
import Admin_site1 from '../Screens/Admin_site1';
import Add_Tontine from '../Screens/Add_Tontine';

const Stack = createStackNavigator();

export default function SecureNavigator(){
    return(
        <Stack.Navigator>
          <Stack.Screen name='Admin_site' component={Admin_site}/>
          <Stack.Screen name='Admin_site1' component={Admin_site1} options={{headerShown: false}}/>
          <Stack.Screen name='Addtontine' component={Add_Tontine} options={{headerShown: false}}/>
        </Stack.Navigator>
        );
    }