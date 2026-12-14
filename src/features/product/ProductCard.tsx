import { ReactNode } from 'react';
import { ShoppingCart } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';
import {
  hapticForDecrement,
  hapticForIncrement,
  type CartHaptic,
} from '@/domain/cart';
import { formatPrice } from '@/domain/price';
import type { Product } from '@/domain/types';
import { useHaptic } from '@/hooks/use-haptic';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import * as tokens from '@/theme/tokens';
import { QuantityStepper } from '@/components/ui/QuantityStepper';

const PRODUCT_IMAGE_HEIGHT = 112;

type ProductCardProps = {
  product: Product;
  quantity: number | null;
  onOpen: () => void;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
};

export function playCartHaptic(
  kind: CartHaptic,
  haptic: (level: 'light' | 'medium') => void,
): void {
  if (kind === 'remove') {
    haptic('medium');
    return;
  }

  if (kind === 'none') {
    return;
  }

  haptic('light');
}

export function ProductCard({
  product,
  quantity,
  onOpen,
  onAdd,
  onIncrement,
  onDecrement,
}: ProductCardProps) {
  const haptic = useHaptic();

  const addToCart = () => {
    playCartHaptic(
      hapticForIncrement(useCartStore.getState().lines, product.id),
      haptic,
    );
    onAdd();
  };

  const increase = () => {
    playCartHaptic(
      hapticForIncrement(useCartStore.getState().lines, product.id),
      haptic,
    );
    onIncrement();
  };

  const decrease = () => {
    playCartHaptic(
      hapticForDecrement(useCartStore.getState().lines, product.id),
      haptic,
    );
    onDecrement();
  };

  return (
    <View
      style={{
        width: 168,
        borderRadius: tokens.radius.card,
        backgroundColor: tokens.colors.surface,
        padding: 10,
        overflow: 'hidden',
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={product.name}
        testID={`product-card-${product.id}`}
        onPress={onOpen}
      >
        <Image
          source={{ uri: product.imageUrls[0] }}
          contentFit="cover"
          accessible={false}
          style={{
            height: PRODUCT_IMAGE_HEIGHT,
            width: '100%',
            borderRadius: tokens.radius.control,
            backgroundColor: tokens.colors.imageBackdrop,
          }}
        />
        <Text
          numberOfLines={2}
          style={[
            tokens.type.cardTitle,
            {
              color: tokens.colors.navy,
              marginTop: tokens.space.x8,
              minHeight: tokens.type.cardTitle.lineHeight * 2,
            },
          ]}
        >
          {product.name}
        </Text>
        <Text
          numberOfLines={1}
          style={[
            tokens.type.caption,
            { color: tokens.colors.textSecondary, marginTop: tokens.space.x4 },
          ]}
        >
          {product.manufacturer}
        </Text>
        {product.features.map((feature, index) => (
          <Text
            key={`${product.id}-feature-${index}`}
            numberOfLines={1}
            style={[
              tokens.type.caption,
              {
                color: tokens.colors.textSecondary,
                marginTop: index === 0 ? tokens.space.x4 : 2,
              },
            ]}
          >
            {feature}
          </Text>
        ))}
        <Text
          style={[
            tokens.type.price,
            { color: tokens.colors.navy, marginTop: tokens.space.x8 },
          ]}
        >
          {formatPrice(product.price)}
        </Text>
      </Pressable>
      <View style={{ marginTop: tokens.space.x8, overflow: 'hidden' }}>
        <CartControlSwitch
          quantity={quantity}
          add={
            <AddToCartButton
              testID={`product-add-${product.id}`}
              onPress={addToCart}
            />
          }
          stepper={
            <QuantityStepper
              quantity={quantity ?? 1}
              onIncrement={increase}
              onDecrement={decrease}
              incrementTestID={`product-increment-${product.id}`}
              decrementTestID={`product-decrement-${product.id}`}
            />
          }
        />
      </View>
    </View>
  );
}

export function CartControlSwitch({
  quantity,
  add,
  stepper,
}: {
  quantity: number | null;
  add: ReactNode;
  stepper: ReactNode;
}) {
  const reduceMotion = useReduceMotion();
  const inCart = quantity !== null;

  if (reduceMotion) {
    return inCart ? stepper : add;
  }

  const entering = ZoomIn.duration(160);
  const exiting = ZoomOut.duration(120);

  if (inCart) {
    return (
      <Animated.View key="stepper" entering={entering} exiting={exiting}>
        {stepper}
      </Animated.View>
    );
  }

  return (
    <Animated.View key="add" entering={entering} exiting={exiting}>
      {add}
    </Animated.View>
  );
}

export function AddToCartButton({
  onPress,
  testID,
}: {
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={pl.cart.add}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => ({
        height: 48,
        borderRadius: tokens.radius.control,
        backgroundColor: pressed
          ? tokens.colors.orangePress
          : tokens.colors.orange,
        alignItems: 'center',
        justifyContent: 'center',
      })}
    >
      <ShoppingCart color={tokens.colors.surface} size={22} />
    </Pressable>
  );
}
