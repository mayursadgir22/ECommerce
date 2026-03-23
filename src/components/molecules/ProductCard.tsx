import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOW } from '../../constants/spacing';

import { Product } from '../../types';
import AppImage from '../atoms/AppImage';
import AppText from '../atoms/AppText';
import PriceTag from '../atoms/PriceTag';
import RatingStars from '../atoms/RatingStars';

const CARD_WIDTH = (Dimensions.get('window').width - SPACING.lg * 3) / 2;

interface ProductCardProps {
    product: Product;
    onPress: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress(product)}
            activeOpacity={0.9}
        >
            <AppImage
                uri={product.thumbnail}
                containerStyle={styles.imageContainer}
                resizeMode="cover"
            />
            <View style={styles.info}>
                <AppText variant="caption" style={styles.category}>{product.category}</AppText>
                <AppText variant="body" style={styles.title} numberOfLines={2}>{product.title}</AppText>
                <RatingStars rating={product.rating} size="sm" showValue />
                <PriceTag
                    price={product.price}
                    discountPercentage={product.discountPercentage}
                    size="sm"
                />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        marginBottom: SPACING.lg,
        overflow: 'hidden',
        ...SHADOW.sm,
    },
    imageContainer: {
        width: '100%',
        height: 150,
        borderRadius: 0,
    },
    info: {
        padding: SPACING.md,
        gap: SPACING.xs,
    },
    category: {
        color: COLORS.primary,
        textTransform: 'capitalize',
    },
    title: {
        fontWeight: '600',
        lineHeight: 20,
    },
});

export default ProductCard;