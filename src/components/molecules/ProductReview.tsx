import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';

import { ProductReview } from '../../types';
import AppText from '../atoms/AppText';
import RatingStars from '../atoms/RatingStars';

interface ReviewCardProps {
    review: ProductReview;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    const formattedDate = new Date(review.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <AppText style={styles.avatarText}>
                        {review.reviewerName.charAt(0).toUpperCase()}
                    </AppText>
                </View>
                <View style={styles.meta}>
                    <AppText style={styles.name}>{review.reviewerName}</AppText>
                    <AppText style={styles.date}>{formattedDate}</AppText>
                </View>
                <RatingStars rating={review.rating} size="sm" showValue={false} />
            </View>
            <AppText style={styles.comment}>{review.comment}</AppText>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.grey[100],
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.lg,
        marginBottom: SPACING.md,
        gap: SPACING.sm,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: BORDER_RADIUS.circle,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: COLORS.white,
        fontWeight: FONT_WEIGHT.bold,
        fontSize: FONT_SIZE.md,
    },
    meta: {
        flex: 1,
    },
    name: {
        fontWeight: FONT_WEIGHT.semiBold,
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.primary,
    },
    date: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.text.tertiary,
    },
    comment: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
        lineHeight: 20,
    },
});

export default ReviewCard;