import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import COLORS from '../constants/colors';
import { FONT_SIZE, FONT_WEIGHT } from '../constants/spacing';
import STRINGS from '../constants/strings';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import { RootStackParamList } from './routes';
import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: { backgroundColor: COLORS.white },
                    headerTitleStyle: {
                        fontSize: FONT_SIZE.lg,
                        fontWeight: FONT_WEIGHT.bold,
                        color: COLORS.text.primary,
                    },
                    headerTintColor: COLORS.primary,
                    contentStyle: { backgroundColor: COLORS.background },
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    component={TabNavigator}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen}
                    options={{ title: STRINGS.screens.productDetail }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;