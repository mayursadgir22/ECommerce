import React, { useState } from 'react';
import { View, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW } from '../../constants/spacing';

import { Product } from '../../types';
import STRINGS from '../../constants/strings';
import ImageCarousel from './ImageCarousel';
import Badge from '../atoms/Badge';
import AppText from '../atoms/AppText';
import RatingStars from '../atoms/RatingStars';
import PriceTag from '../atoms/PriceTag';
import ReviewCard from '../molecules/ProductReview';
import AppButton from '../atoms/AppButton';

interface ProductDetailInfoProps {
    product: Product;
    isInCart: boolean;
    isFavourite: boolean;
    onAddToCart: () => void;
    onToggleFavourite: () => void;
}

const ProductDetailInfo: React.FC<ProductDetailInfoProps> = ({
    product,
    isInCart,
    isFavourite,
    onAddToCart,
    onToggleFavourite,
}) => {
    const [descExpanded, setDescExpanded] = useState(false);
    const isOutOfStock = product.stock === 0;

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <ImageCarousel images={product.images} />

            <View style={styles.content}>
                {/* Header */}
                <View style={styles.headerRow}>
                    <Badge label={product.category} color={COLORS.grey[100]} textColor={COLORS.primary} />
                    {isOutOfStock && (
                        <Badge label={STRINGS.labels.outOfStock} color={COLORS.error} textColor={COLORS.white} />
                    )}
                </View>

                <AppText variant="heading" style={styles.title}>{product.title}</AppText>

                <View style={styles.ratingRow}>
                    <RatingStars rating={product.rating} showValue size="md" />
                    <AppText style={styles.reviewCount}>({product.reviews.length} reviews)</AppText>
                </View>

                <PriceTag
                    price={product.price}
                    discountPercentage={product.discountPercentage}
                    size="lg"
                />

                {/* Description */}
                <View style={styles.section}>
                    <AppText variant="subheading" style={styles.sectionTitle}>Description</AppText>
                    <AppText style={styles.description} numberOfLines={descExpanded ? undefined : 3}>
                        {product.description}
                    </AppText>
                    <TouchableOpacity onPress={() => setDescExpanded((prev) => !prev)}>
                        <AppText style={styles.readMore}>
                            {descExpanded ? STRINGS.buttons.readLess : STRINGS.buttons.readMore}
                        </AppText>
                    </TouchableOpacity>
                </View>

                {/* Details */}
                <View style={styles.section}>
                    <AppText variant="subheading" style={styles.sectionTitle}>Details</AppText>
                    <DetailRow label={STRINGS.labels.brand} value={product.brand} />
                    <DetailRow label={STRINGS.labels.warranty} value={product.warrantyInformation} />
                    <DetailRow label={STRINGS.labels.returnPolicy} value={product.returnPolicy} />
                    <DetailRow label="Min. Order" value={String(product.minimumOrderQuantity)} />
                    <DetailRow label="Stock" value={`${product.stock} units`} />
                </View>

                {/* Reviews */}
                <View style={styles.section}>
                    <AppText variant="subheading" style={styles.sectionTitle}>
                        {STRINGS.labels.reviews} ({product.reviews.length})
                    </AppText>
                    {product.reviews.map((review, index) => (
                        <ReviewCard key={index} review={review} />
                    ))}
                </View>
            </View>

            {/* Sticky action buttons */}
            <View style={styles.actionsContainer}>
                <AppButton
                    label={isFavourite ? STRINGS.buttons.removeFromFavourites : STRINGS.buttons.addToFavourites}
                    onPress={onToggleFavourite}
                    variant="outline"
                    style={styles.favBtn}
                />
                <AppButton
                    label={isInCart ? '✓ In Cart' : STRINGS.buttons.addToCart}
                    onPress={onAddToCart}
                    variant="primary"
                    disabled={isOutOfStock || isInCart}
                    style={styles.cartBtn}
                />
            </View>
        </ScrollView>
    );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <View style={detailStyles.row}>
        <AppText style={detailStyles.label}>{label}</AppText>
        <AppText style={detailStyles.value}>{value}</AppText>
    </View>
);

const detailStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderLight,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
        fontWeight: FONT_WEIGHT.medium,
        flex: 1,
    },
    value: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.primary,
        flex: 2,
        textAlign: 'right',
    },
});

const styles = StyleSheet.create({
    content: {
        padding: SPACING.lg,
        gap: SPACING.md,
    },
    headerRow: {
        flexDirection: 'row',
        gap: SPACING.sm,
        flexWrap: 'wrap',
    },
    title: {
        lineHeight: 32,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    reviewCount: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
    },
    section: {
        marginTop: SPACING.md,
        gap: SPACING.sm,
    },
    sectionTitle: {
        marginBottom: SPACING.xs,
    },
    description: {
        fontSize: FONT_SIZE.md,
        color: COLORS.text.secondary,
        lineHeight: 22,
    },
    readMore: {
        color: COLORS.primary,
        fontWeight: FONT_WEIGHT.semiBold,
        fontSize: FONT_SIZE.sm,
        marginTop: SPACING.xs,
    },
    actionsContainer: {
        flexDirection: 'row',
        padding: SPACING.lg,
        gap: SPACING.md,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        ...SHADOW.md,
    },
    favBtn: {
        flex: 1,
    },
    cartBtn: {
        flex: 1,
    },
});

export default ProductDetailInfo;