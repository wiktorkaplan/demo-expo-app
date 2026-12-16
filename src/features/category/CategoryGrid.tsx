import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import type { Category } from '@/domain/types';
import { pl } from '@/services/i18n';
import { useSearchStore } from '@/state/search-store';
import * as tokens from '@/theme/tokens';

const INITIAL_VISIBLE_CATEGORIES = 6;

type CategoryGridProps = {
  categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded
    ? categories
    : categories.slice(0, INITIAL_VISIBLE_CATEGORIES);

  return (
    <View>
      <View style={{ gap: tokens.space.x8 }}>
        {visible.map((category) => (
          <CategoryTile key={category.id} category={category} />
        ))}
      </View>
      <View style={{ marginTop: tokens.space.x16 }}>
        <SecondaryButton
          testID="categories-toggle"
          label={expanded ? pl.home.showLess : pl.home.showMore}
          onPress={() => {
            setExpanded((current) => !current);
          }}
        />
      </View>
    </View>
  );
}

function CategoryTile({ category }: { category: Category }) {
  const router = useRouter();
  const selectCategory = useSearchStore((state) => state.selectCategory);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.name}
      testID={`category-card-${category.id}`}
      onPress={() => {
        selectCategory(category.id);
        router.navigate('/search');
      }}
      style={({ pressed }) => ({
        minHeight: 72,
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.space.x12,
        padding: tokens.space.x12,
        borderWidth: 1,
        borderColor: tokens.colors.borderLight,
        borderRadius: tokens.radius.card,
        backgroundColor: pressed ? tokens.colors.tint : tokens.colors.surface,
      })}
    >
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: tokens.radius.control,
          backgroundColor: tokens.colors.imageBackdrop,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Image
          source={{ uri: category.imageUrl }}
          recyclingKey={category.id}
          contentFit="contain"
          contentPosition="center"
          accessible={false}
          style={{ width: 40, height: 40 }}
        />
      </View>
      <Text
        numberOfLines={2}
        style={[tokens.type.cardTitle, { flex: 1, color: tokens.colors.navy }]}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}
