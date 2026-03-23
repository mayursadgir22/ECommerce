import React, { useRef, useState } from 'react';
import {
    View,
    FlatList,
    Dimensions,
    TouchableOpacity,
    StyleSheet,
    ListRenderItem,
} from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS } from '../../constants/spacing';
import AppImage from '../atoms/AppImage';


const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = 320;

interface ImageCarouselProps {
    images: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef<FlatList<string>>(null);

    const renderItem: ListRenderItem<string> = ({ item }) => (
        <AppImage
            uri={item}
            containerStyle={styles.imageContainer}
            resizeMode="contain"
        />
    );

    const onScroll = (event: any) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
        setActiveIndex(index);
    };

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={images}
                renderItem={renderItem}
                keyExtractor={(item, index) => `${item}-${index}`}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
            />
            <View style={styles.dotsContainer}>
                {images.map((_, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => {
                            flatListRef.current?.scrollToIndex({ index, animated: true });
                            setActiveIndex(index);
                        }}
                    >
                        <View style={[styles.dot, index === activeIndex && styles.dotActive]} />
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
    },
    imageContainer: {
        width: SCREEN_WIDTH,
        height: IMAGE_HEIGHT,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        gap: SPACING.xs,
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: BORDER_RADIUS.circle,
        backgroundColor: COLORS.grey[300],
    },
    dotActive: {
        backgroundColor: COLORS.primary,
        width: 20,
        borderRadius: BORDER_RADIUS.circle,
    },
});

export default ImageCarousel;