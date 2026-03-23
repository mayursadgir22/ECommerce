import React, { useState } from 'react';
import { View, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZE, SHADOW } from '../../constants/spacing';
import { SortOption } from '../../types';
import STRINGS from '../../constants/strings';
import AppText from '../atoms/AppText';

interface SortItem {
    label: string;
    value: SortOption;
}

const SORT_OPTIONS: SortItem[] = [
    { label: STRINGS.sort.default, value: 'default' },
    { label: STRINGS.sort.priceLowHigh, value: 'price_asc' },
    { label: STRINGS.sort.priceHighLow, value: 'price_desc' },
    { label: STRINGS.sort.ratingHighLow, value: 'rating_desc' },
    { label: STRINGS.sort.nameAZ, value: 'name_asc' },
    { label: STRINGS.sort.nameZA, value: 'name_desc' },
];

interface SortPickerProps {
    selected: SortOption;
    onSelect: (value: SortOption) => void;
}

const SortPicker: React.FC<SortPickerProps> = ({ selected, onSelect }) => {
    const [visible, setVisible] = useState(false);
    const selectedLabel = SORT_OPTIONS.find((o) => o.value === selected)?.label ?? STRINGS.sort.default;

    return (
        <>
            <TouchableOpacity style={styles.trigger} onPress={() => setVisible(true)}>
                <AppText style={styles.triggerText}>⇅ {selectedLabel}</AppText>
            </TouchableOpacity>

            <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
                <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={() => setVisible(false)}>
                    <View style={styles.sheet}>
                        <AppText variant="subheading" style={styles.title}>{STRINGS.labels.sortBy}</AppText>
                        <FlatList
                            data={SORT_OPTIONS}
                            keyExtractor={(item) => item.value}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.option, item.value === selected && styles.optionSelected]}
                                    onPress={() => { onSelect(item.value); setVisible(false); }}
                                >
                                    <AppText style={[styles.optionText, item.value === selected && styles.optionTextSelected]}>
                                        {item.label}
                                    </AppText>
                                    {item.value === selected && <AppText style={styles.check}>✓</AppText>}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    trigger: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.white,
        marginRight: SPACING.lg,
    },
    triggerText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
    },
    backdrop: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: BORDER_RADIUS.xl,
        borderTopRightRadius: BORDER_RADIUS.xl,
        padding: SPACING.xxl,
        ...SHADOW.lg,
    },
    title: {
        marginBottom: SPACING.lg,
    },
    option: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderLight,
    },
    optionSelected: {
        backgroundColor: COLORS.grey[100],
        borderRadius: BORDER_RADIUS.sm,
        paddingHorizontal: SPACING.sm,
    },
    optionText: {
        fontSize: FONT_SIZE.md,
        color: COLORS.text.primary,
    },
    optionTextSelected: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    check: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.md,
    },
});

export default SortPicker;