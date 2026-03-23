import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import ProductListScreen from '../screens/ProductListScreen';
import CartScreen from '../screens/CartScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import { selectCartTotalCount } from '../store/cart/selectors';
import { selectFavouritesCount } from '../store/favourites/selectors';
import COLORS from '../constants/colors';
import { FONT_SIZE, FONT_WEIGHT } from '../constants/spacing';
import STRINGS from '../constants/strings';
import { TabParamList } from './routes';

const Tab = createBottomTabNavigator<TabParamList>();

const TabBadge: React.FC<{ count: number }> = ({ count }) => {
    if (count === 0) return null;
    return (
        <View style={badgeStyles.container}>
            <Text style={badgeStyles.text}>{count > 99 ? '99+' : count}</Text>
        </View>
    );
};

const badgeStyles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: -4,
        right: -8,
        backgroundColor: COLORS.primary,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    text: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: FONT_WEIGHT.bold,
    },
});

const TabNavigator: React.FC = () => {
    const cartCount = useSelector(selectCartTotalCount);
    const favCount = useSelector(selectFavouritesCount);

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.grey[400],
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabLabel,
                headerStyle: styles.header,
                headerTitleStyle: styles.headerTitle,
            }}
        >
            <Tab.Screen
                name="ProductList"
                component={ProductListScreen}
                options={{
                    title: STRINGS.screens.products,
                    tabBarIcon: ({ color }) => <TabIcon icon="🏠" color={color} />,
                }}
            />
            <Tab.Screen
                name="Cart"
                component={CartScreen}
                options={{
                    title: STRINGS.screens.cart,
                    tabBarIcon: ({ color }) => (
                        <View>
                            <TabIcon icon="🛒" color={color} />
                            <TabBadge count={cartCount} />
                        </View>
                    ),
                }}
            />
            <Tab.Screen
                name="Favourites"
                component={FavouritesScreen}
                options={{
                    title: STRINGS.screens.favourites,
                    tabBarIcon: ({ color }) => (
                        <View>
                            <TabIcon icon="♡" color={color} />
                            <TabBadge count={favCount} />
                        </View>
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const TabIcon: React.FC<{ icon: string; color: string }> = ({ icon, color }) => (
    <Text style={{ fontSize: 22, color }}>{icon}</Text>
);

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        height: 60,
        paddingBottom: 8,
        paddingTop: 4,
    },
    tabLabel: {
        fontSize: FONT_SIZE.xs,
        fontWeight: FONT_WEIGHT.medium,
    },
    header: {
        backgroundColor: COLORS.white,
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.text.primary,
    },
});

export default TabNavigator;