import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppBottomSheet } from '@/components/overlay/AppBottomSheet';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { hapticForDecrement, hapticForIncrement } from '@/domain/cart';
import { findProductById } from '@/domain/catalog';
import { formatPrice } from '@/domain/price';
import type { Product } from '@/domain/types';
import {
  AddToCartButton,
  CartControlSwitch,
  playCartHaptic,
} from '@/features/product/ProductCard';
import { useHaptic } from '@/hooks/use-haptic';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import { useSheetStore } from '@/state/sheet-store';
import * as tokens from '@/theme/tokens';

const GALLERY_HEIGHT = 220;

export function ProductSheet() {
  const productId = useSheetStore((state) => state.productId);
  const closeProduct = useSheetStore((state) => state.closeProduct);
  const resolved = productId ? findProductById(productId) : null;
  const [displayed, setDisplayed] = useState<Product | null>(null);

  if (resolved && resolved.id !== displayed?.id) {
    setDisplayed(resolved);
  }

  const product = displayed;

  return (
    <AppBottomSheet visible={resolved !== null} onClose={closeProduct}>
      {product ? <ProductSheetBody product={product} /> : null}
    </AppBottomSheet>
  );
}

function ProductSheetBody({ product }: { product: Product }) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const haptic = useHaptic();
  const quantity = useCartStore((state) => state.lines[product.id] ?? null);
  const add = useCartStore((state) => state.add);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const bodyHeight = Math.max(0, Math.round(height * 0.92) - 28);

  const changeQuantity = (action: 'add' | 'increment' | 'decrement') => {
    const lines = useCartStore.getState().lines;
    const kind =
      action === 'decrement'
        ? hapticForDecrement(lines, product.id)
        : hapticForIncrement(lines, product.id);
    playCartHaptic(kind, haptic);

    if (action === 'add') {
      add(product.id);
      return;
    }

    if (action === 'increment') {
      increment(product.id);
      return;
    }

    decrement(product.id);
  };

  const rows = [
    { label: pl.product.articleNumber, value: product.articleNumber },
    { label: pl.product.ean, value: product.ean },
    { label: pl.product.manufacturer, value: product.manufacturer },
    ...product.specs,
    { label: pl.product.internalNumber, value: product.internalNumber },
    { label: pl.product.condition, value: product.condition },
  ];

  return (
    <View testID="product-sheet" style={{ height: bodyHeight }}>
      <BottomSheetScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: tokens.space.x16,
          paddingBottom: tokens.space.x16,
        }}
      >
        <ProductGallery product={product} />
        <Text
          accessibilityRole="header"
          style={[
            tokens.type.productSheetTitle,
            { color: tokens.colors.navy, marginTop: tokens.space.x16 },
          ]}
        >
          {`${product.name} ${product.articleNumber} ${product.manufacturer}`.toUpperCase()}
        </Text>
        <View style={{ marginTop: tokens.space.x12 }}>
          {rows.map((row) => (
            <View
              key={`${row.label}-${row.value}`}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: tokens.space.x12,
                paddingVertical: tokens.space.x8,
                borderBottomWidth: 1,
                borderBottomColor: tokens.colors.line,
              }}
            >
              <Text
                style={[
                  tokens.type.body,
                  { color: tokens.colors.textSecondary },
                ]}
              >
                {row.label}
              </Text>
              <Text
                style={[
                  tokens.type.body,
                  {
                    color: tokens.colors.navy,
                    flexShrink: 1,
                    textAlign: 'right',
                  },
                ]}
              >
                {row.value}
              </Text>
            </View>
          ))}
        </View>
      </BottomSheetScrollView>
      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: tokens.colors.line,
          backgroundColor: tokens.colors.surface,
          paddingHorizontal: tokens.space.x16,
          paddingTop: tokens.space.x12,
          paddingBottom: insets.bottom + tokens.space.x16,
          gap: tokens.space.x8,
        }}
      >
        <Text style={[tokens.type.price, { color: tokens.colors.navy }]}>
          {formatPrice(product.price)}
        </Text>
        <CartControlSwitch
          quantity={quantity}
          add={<AddToCartButton onPress={() => changeQuantity('add')} />}
          stepper={
            <QuantityStepper
              quantity={quantity ?? 1}
              onIncrement={() => changeQuantity('increment')}
              onDecrement={() => changeQuantity('decrement')}
            />
          }
        />
      </View>
    </View>
  );
}

function ProductGallery({ product }: { product: Product }) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [frameWidth, setFrameWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryProductId, setGalleryProductId] = useState(product.id);

  if (product.id !== galleryProductId) {
    setGalleryProductId(product.id);
    setActiveIndex(0);
  }

  useEffect(() => {
    scrollRef.current?.scrollTo({ x: 0, animated: false });
  }, [product.id]);

  return (
    <View>
      <ScrollView
        ref={scrollRef}
        testID="product-sheet-gallery"
        horizontal
        pagingEnabled
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onLayout={(event) => {
          setFrameWidth(event.nativeEvent.layout.width);
        }}
        onScroll={(event) => {
          if (frameWidth <= 0) {
            return;
          }

          const next = Math.round(
            event.nativeEvent.contentOffset.x / frameWidth,
          );
          const clamped = Math.min(
            product.imageUrls.length - 1,
            Math.max(0, next),
          );
          setActiveIndex((current) =>
            current === clamped ? current : clamped,
          );
        }}
        style={{
          height: GALLERY_HEIGHT,
          borderRadius: tokens.radius.control,
          backgroundColor: tokens.colors.imageBackdrop,
        }}
      >
        {product.imageUrls.map((url, index) => (
          <Image
            key={`${product.id}-image-${index}`}
            source={{ uri: url }}
            contentFit="cover"
            accessible={false}
            style={{
              width: frameWidth,
              height: GALLERY_HEIGHT,
              backgroundColor: tokens.colors.imageBackdrop,
            }}
          />
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          gap: tokens.space.x8,
          marginTop: tokens.space.x8,
        }}
      >
        {product.imageUrls.map((_, index) => (
          <View
            key={`${product.id}-dot-${index}`}
            style={{
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor:
                index === activeIndex
                  ? tokens.colors.orange
                  : tokens.colors.borderLight,
            }}
          />
        ))}
      </View>
    </View>
  );
}
