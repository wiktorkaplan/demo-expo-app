import { useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ArrowUp, Sparkles } from 'lucide-react-native';
import { KeyboardController } from 'react-native-keyboard-controller';
import Animated, {
  runOnJS,
  runOnUI,
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  type AnimatedRef,
} from 'react-native-reanimated';
import { CatalogSkeleton } from '@/components/catalog/CatalogSkeleton';
import { visibleProductCount } from '@/domain/catalog';
import type { Catalog, Product } from '@/domain/types';
import { ArticleList } from '@/features/article/ArticleList';
import { useArticleWindow } from '@/features/article/use-article-window';
import { CategoryGrid } from '@/features/category/CategoryGrid';
import { HomeFrame } from '@/features/home/HomeFrame';
import { HomeHeader } from '@/features/home/HomeHeader';
import { subscribeHomeTabPress } from '@/features/home/home-tab-press';
import {
  isBottomOverscroll,
  keepHeaderHidden,
  revealHeader,
  snapHeader,
  trackHeaderScroll,
  useCollapsingHeader,
} from '@/features/home/use-collapsing-header';
import { useDisplayedCatalog } from '@/features/home/use-displayed-catalog';
import { ProductCard } from '@/features/product/ProductCard';
import { useReduceMotion } from '@/hooks/use-reduce-motion';
import { pl } from '@/services/i18n';
import { useCartStore } from '@/state/cart-store';
import { useSheetStore } from '@/state/sheet-store';
import { useToastStore } from '@/state/toast-store';
import * as tokens from '@/theme/tokens';

const ASSISTANT_BANNER_IMAGE =
  'https://www.foodengineeringmag.com/ext/resources/Issues/2024/12-December/1224FE_AI_Img1.webp';
const INITIAL_PRODUCT_ROW_HEIGHT = 332;
const BACK_TO_TOP_SIZE = 56;

export function HomeScreen() {
  const catalog = useDisplayedCatalog();
  const [headerHeight, setHeaderHeight] = useState(0);
  const collapsingHeader = useCollapsingHeader(headerHeight);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const [articlesY, setArticlesY] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const toastMessage = useToastStore((state) => state.message);
  const reduceMotion = useReduceMotion();

  const showBackToTop =
    toastMessage == null && articlesY > 0 && scrollY > articlesY;

  const scrollHomeToTop = () => {
    const animated = !reduceMotion;
    runOnUI(() => {
      'worklet';
      scrollTo(scrollRef, 0, 0, animated);
      revealHeader(
        collapsingHeader.translateY,
        collapsingHeader.buffer,
        collapsingHeader.lastOffsetY,
      );
    })();
    setScrollY(0);
  };

  useEffect(() => {
    return subscribeHomeTabPress(() => {
      const animated = !reduceMotion;
      runOnUI(() => {
        'worklet';
        scrollTo(scrollRef, 0, 0, animated);
        revealHeader(
          collapsingHeader.translateY,
          collapsingHeader.buffer,
          collapsingHeader.lastOffsetY,
        );
      })();
      setScrollY(0);
    });
  }, [
    collapsingHeader.buffer,
    collapsingHeader.lastOffsetY,
    collapsingHeader.translateY,
    reduceMotion,
    scrollRef,
  ]);

  return (
    <HomeFrame>
      <HomeHeader
        animatedStyle={collapsingHeader.style}
        onHeight={(height) => {
          setHeaderHeight((current) => (current === height ? current : height));
        }}
      />
      {headerHeight === 0 ? null : catalog.status === 'loading' ? (
        <CatalogSkeleton paddingTop={headerHeight + tokens.space.x24} />
      ) : (
        <HomeContent
          catalog={catalog.catalog}
          paddingTop={headerHeight + tokens.space.x24}
          collapsingHeader={collapsingHeader}
          scrollRef={scrollRef}
          onArticlesY={setArticlesY}
          onScrollY={setScrollY}
        />
      )}
      {showBackToTop ? (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            right: tokens.space.x16,
            // HomeFrame already ends above the tab bar, so only nudge from that edge.
            bottom: tokens.space.x16,
          }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={pl.home.backToTop}
            testID="back-to-top"
            onPress={scrollHomeToTop}
            style={({ pressed }) => ({
              width: BACK_TO_TOP_SIZE,
              height: BACK_TO_TOP_SIZE,
              borderRadius: tokens.radius.control,
              borderWidth: 1.5,
              borderColor: tokens.colors.borderLight,
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <ArrowUp color={tokens.colors.navy} size={22} />
          </Pressable>
        </View>
      ) : null}
    </HomeFrame>
  );
}

function HomeContent({
  catalog,
  paddingTop,
  collapsingHeader,
  scrollRef,
  onArticlesY,
  onScrollY,
}: {
  catalog: Catalog;
  paddingTop: number;
  collapsingHeader: ReturnType<typeof useCollapsingHeader>;
  scrollRef: AnimatedRef<Animated.ScrollView>;
  onArticlesY: (y: number) => void;
  onScrollY: (y: number) => void;
}) {
  const openArticle = useSheetStore((state) => state.openArticle);
  const { articles, appendIfNearEnd } = useArticleWindow(catalog.id);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      trackHeaderScroll(
        event.contentOffset.y,
        event.contentSize.height,
        event.layoutMeasurement.height,
        collapsingHeader.translateY,
        collapsingHeader.buffer,
        collapsingHeader.lastOffsetY,
        collapsingHeader.headerHeightSv,
      );

      runOnJS(onScrollY)(event.contentOffset.y);
      runOnJS(appendIfNearEnd)(
        event.contentSize.height -
          (event.contentOffset.y + event.layoutMeasurement.height),
        event.contentSize.height,
      );
    },
    onEndDrag: (event) => {
      if (
        isBottomOverscroll(
          event.contentOffset.y,
          event.contentSize.height,
          event.layoutMeasurement.height,
        )
      ) {
        keepHeaderHidden(
          collapsingHeader.translateY,
          collapsingHeader.buffer,
          collapsingHeader.headerHeightSv,
          collapsingHeader.reduceMotionSv,
        );
        return;
      }

      if (event.contentOffset.y <= 0) {
        revealHeader(
          collapsingHeader.translateY,
          collapsingHeader.buffer,
          collapsingHeader.lastOffsetY,
        );
        return;
      }

      snapHeader(
        collapsingHeader.translateY,
        collapsingHeader.buffer,
        collapsingHeader.headerHeightSv,
        collapsingHeader.reduceMotionSv,
      );
    },
  });

  return (
    <Animated.ScrollView
      ref={scrollRef}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      onTouchEnd={() => {
        void KeyboardController.dismiss();
      }}
      style={{ flex: 1, backgroundColor: tokens.colors.canvas }}
      contentContainerStyle={{
        paddingTop,
        paddingBottom: tokens.space.x24,
      }}
    >
      <Text
        accessibilityRole="header"
        style={[
          tokens.type.sectionTitle,
          {
            color: tokens.colors.navy,
            paddingHorizontal: tokens.space.x16,
          },
        ]}
      >
        {pl.home.popular}
      </Text>
      <PopularProducts key={catalog.id} products={catalog.products} />
      <View
        style={{
          marginTop: tokens.space.x24,
          paddingHorizontal: tokens.space.x16,
        }}
      >
        <Text
          accessibilityRole="header"
          style={[
            tokens.type.sectionTitle,
            { color: tokens.colors.navy, marginBottom: tokens.space.x12 },
          ]}
        >
          {pl.home.categories}
        </Text>
        <CategoryGrid key={catalog.id} categories={catalog.categories} />
      </View>
      <View style={{ paddingHorizontal: tokens.space.x16 }}>
        <AssistantBanner />
      </View>
      <View
        onLayout={(event) => {
          onArticlesY(event.nativeEvent.layout.y);
        }}
        style={{
          marginTop: tokens.space.x24,
          paddingHorizontal: tokens.space.x16,
        }}
      >
        <ArticleList
          articles={articles}
          onOpen={(articleId) => {
            openArticle(articleId);
          }}
        />
      </View>
    </Animated.ScrollView>
  );
}

function PopularProducts({ products }: { products: Product[] }) {
  const [pages, setPages] = useState(1);
  const [rowHeight, setRowHeight] = useState(INITIAL_PRODUCT_ROW_HEIGHT);
  const scrolled = useRef(false);
  const visibleCount = visibleProductCount(pages);
  const data = products.slice(0, visibleCount);

  return (
    <FlatList
      horizontal
      nestedScrollEnabled
      data={data}
      keyExtractor={(product) => product.id}
      showsHorizontalScrollIndicator={false}
      style={{
        height: rowHeight,
        width: '100%',
        marginTop: tokens.space.x12,
      }}
      contentContainerStyle={{
        paddingHorizontal: tokens.space.x16,
        gap: tokens.space.x12,
      }}
      onScrollBeginDrag={() => {
        scrolled.current = true;
      }}
      onEndReachedThreshold={0.4}
      onEndReached={() => {
        if (!scrolled.current) {
          return;
        }

        setPages((current) => {
          if (
            visibleProductCount(current + 1) === visibleProductCount(current)
          ) {
            return current;
          }

          return current + 1;
        });
      }}
      renderItem={({ item }) => (
        <PopularProduct
          product={item}
          onHeight={(height) => {
            setRowHeight((current) => (height > current ? height : current));
          }}
        />
      )}
    />
  );
}

function PopularProduct({
  product,
  onHeight,
}: {
  product: Product;
  onHeight: (height: number) => void;
}) {
  const quantity = useCartStore((state) => state.lines[product.id] ?? null);
  const add = useCartStore((state) => state.add);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const openProduct = useSheetStore((state) => state.openProduct);

  return (
    <View
      onLayout={(event) => {
        onHeight(event.nativeEvent.layout.height);
      }}
    >
      <ProductCard
        product={product}
        quantity={quantity}
        onOpen={() => {
          openProduct(product.id);
        }}
        onAdd={() => {
          add(product.id);
        }}
        onIncrement={() => {
          increment(product.id);
        }}
        onDecrement={() => {
          decrement(product.id);
        }}
      />
    </View>
  );
}

function AssistantBanner() {
  const router = useRouter();

  const openAssistant = () => {
    router.navigate('/assistant');
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${pl.home.assistantBannerTitle}. ${pl.home.assistantBannerBody}`}
      testID="assistant-banner"
      onPress={openAssistant}
      style={{
        marginTop: tokens.space.x24,
        borderRadius: tokens.radius.sheet,
        overflow: 'hidden',
        backgroundColor: tokens.colors.navy,
      }}
    >
      <Image
        source={{ uri: ASSISTANT_BANNER_IMAGE }}
        contentFit="cover"
        contentPosition="center"
        accessible={false}
        style={{ width: '100%', height: 210 }}
      />
      <View style={{ height: 3, backgroundColor: tokens.colors.orange }} />
      <View
        style={{
          paddingHorizontal: tokens.space.x16,
          paddingTop: tokens.space.x16,
          paddingBottom: tokens.space.x16,
          gap: tokens.space.x8,
        }}
      >
        <Text
          style={[tokens.type.sectionTitle, { color: tokens.colors.surface }]}
        >
          {pl.home.assistantBannerTitle}
        </Text>
        <Text
          style={[tokens.type.caption, { color: tokens.colors.textOnNavy }]}
        >
          {pl.home.assistantBannerBody}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: tokens.space.x8,
            marginTop: tokens.space.x4,
          }}
        >
          <Sparkles color={tokens.colors.orange} size={18} />
          <Text style={[tokens.type.button, { color: tokens.colors.orange }]}>
            {pl.home.assistantBannerAction}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
