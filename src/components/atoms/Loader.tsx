import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';

interface LoaderProps {
    fullScreen?: boolean;
    size?: 'small' | 'large';
}

const Loader: React.FC<LoaderProps> = ({ fullScreen = false, size = 'large' }) => {
    return (
        <View style={[styles.container, fullScreen && styles.fullScreen]}>
            <ActivityIndicator size={size} color={COLORS.primary} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    fullScreen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});

export default Loader;