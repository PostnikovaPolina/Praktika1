import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon = null,
  style,
}) {
  const isDisabled = disabled || loading;
  const primaryColor = COLORS.PRIMARY || COLORS.primary || '#1B4332';

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          container: { backgroundColor: '#E6F0EC', borderWidth: 0 },
          text: { color: primaryColor },
          loaderColor: primaryColor,
        };
      case 'outline':
        return {
          container: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: primaryColor },
          text: { color: primaryColor },
          loaderColor: primaryColor,
        };
      case 'danger':
        return {
          container: { backgroundColor: '#9B2226', borderWidth: 0 },
          text: { color: '#FFFFFF' },
          loaderColor: '#FFFFFF',
        };
      case 'primary':
      default:
        return {
          container: { backgroundColor: primaryColor, borderWidth: 0 },
          text: { color: '#FFFFFF' },
          loaderColor: '#FFFFFF',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: 8, paddingHorizontal: 14, fontSize: 13 };
      case 'lg':
        return { paddingVertical: 16, paddingHorizontal: 24, fontSize: 17 };
      case 'md':
      default:
        return { paddingVertical: 12, paddingHorizontal: 20, fontSize: 15 };
    }
  };

  const variantStyle = getVariantStyles();
  const sizeStyle = getSizeStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        variantStyle.container,
        {
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantStyle.loaderColor} />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.iconWrapper}>{leftIcon}</View>}
          <Text style={[styles.text, variantStyle.text, { fontSize: sizeStyle.fontSize }]}>
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  iconWrapper: { marginRight: 8 },
  text: { fontWeight: '600' },
});
