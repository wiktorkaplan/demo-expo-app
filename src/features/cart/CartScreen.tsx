import { ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { ZoomOut } from 'react-native-reanimated';
import { Screen } from '@/components/ui/Screen';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { hapticForDecrement, hapticForIncrement } from '@/domain/cart';
import { findProductById } from '@/domain/catalog';
import { formatPrice } from '@/domain/price';
import { playCartHaptic } from '@/features/product/ProductCard';
import { useHaptic } from '@/hooks/use-haptic';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import * as tokens from '@/theme/tokens';

export function CartScreen() {
  const lines = useCartStore((state) => state.lines);
  const reduceMotion = useReduceMotion();
  const productIds = Object.keys(lines);

  return (
    <Screen title={pl.cart.title}>
      {productIds.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            gap: tokens.space.x8,
          }}
        >
          <Text
            style={[
              tokens.type.body,
              { color: tokens.colors.navy, textAlign: 'center' },
            ]}
          >
            {pl.cart.emptyTitle}
          </Text>
          <Text
            style={[
              tokens.type.body,
              { color: tokens.colors.textSecondary, textAlign: 'center' },
            ]}
          >
            {pl.cart.emptyBody}
          </Text>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingTop: tokens.space.x16,
            paddingBottom: tokens.space.x24,
          }}
        >
          {productIds.map((productId) => (
            <Animated.View
              key={productId}
              style={{ overflow: 'hidden' }}
              exiting={reduceMotion ? undefined : ZoomOut.duration(140)}
            >
              <CartRow productId={productId} quantity={lines[productId] ?? 0} />
            </Animated.View>
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}

function CartRow({
  productId,
  quantity,
}: {
  productId: string;
  quantity: number;
}) {
  const product = findProductById(productId);
  const haptic = useHaptic();
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);

  if (!product || quantity < 1) {
    return null;
  }

  const changeQuantity = (action: 'increment' | 'decrement') => {
    const lines = useCartStore.getState().lines;
    const kind =
      action === 'decrement'
        ? hapticForDecrement(lines, productId)
        : hapticForIncrement(lines, productId);
    playCartHaptic(kind, haptic);

    if (action === 'increment') {
      increment(productId);
      return;
    }

    decrement(productId);
  };

  return (
    <View
      testID={`cart-row-${productId}`}
      style={{ marginBottom: tokens.space.x16 }}
    >
      <View style={{ flexDirection: 'row', gap: tokens.space.x12 }}>
        <Image
          source={{ uri: product.imageUrls[0] }}
          contentFit="cover"
          accessible={false}
          style={{
            width: 72,
            height: 72,
            borderRadius: tokens.radius.control,
            backgroundColor: tokens.colors.imageBackdrop,
          }}
        />
        <View style={{ flex: 1 }}>
          <Text
            numberOfLines={2}
            style={[tokens.type.cardTitle, { color: tokens.colors.navy }]}
          >
            {product.name}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              tokens.type.caption,
              {
                color: tokens.colors.textSecondary,
                marginTop: tokens.space.x4,
              },
            ]}
          >
            {product.manufacturer}
          </Text>
          <Text
            style={[
              tokens.type.price,
              { color: tokens.colors.navy, marginTop: tokens.space.x4 },
            ]}
          >
            {formatPrice(product.price)}
          </Text>
        </View>
      </View>
      <View style={{ marginTop: tokens.space.x8 }}>
        <QuantityStepper
          quantity={quantity}
          onIncrement={() => {
            changeQuantity('increment');
          }}
          onDecrement={() => {
            changeQuantity('decrement');
          }}
        />
      </View>
    </View>
  );
}
