import React, { useState } from 'react';
import {
    Image,
    View,
    StyleSheet,
    ActivityIndicator,
    StyleProp,
    ImageStyle,
    ViewStyle,
} from 'react-native';
import COLORS from '../../constants/colors';

interface AppImageProps {
    uri: string;
    style?: StyleProp<ImageStyle>;
    containerStyle?: StyleProp<ViewStyle>;
    resizeMode?: 'cover' | 'contain' | 'stretch' | 'center';
}

const AppImage: React.FC<AppImageProps> = ({
    uri,
    style,
    containerStyle,
    resizeMode = 'cover',
}) => {
    const [loading, setLoading] = useState(true);

    return (
        <View style={[styles.container, containerStyle]}>
            <Image
                source={{ uri }}
                style={[styles.image, style]}
                resizeMode={resizeMode}
                onLoadEnd={() => setLoading(false)}
            />
            {loading && (
                <View style={styles.loaderOverlay}>
                    <ActivityIndicator size="small" color={COLORS.primary} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        backgroundColor: COLORS.grey[100],
    },
    image: {
        width: '100%',
        height: '100%',
    },
    loaderOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.grey[100],
    },
});

export default AppImage;