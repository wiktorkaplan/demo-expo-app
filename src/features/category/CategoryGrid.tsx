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
  const router = useRouter();
  const selectCategory = useSearchStore((state) => state.selectCategory);
  const visible = expanded
    ? categories
    : categories.slice(0, INITIAL_VISIBLE_CATEGORIES);

  const rows: Category[][] = [];
  for (let index = 0; index < visible.length; index += 2) {
    rows.push(visible.slice(index, index + 2));
  }

  return (
    <View>
      <View style={{ gap: tokens.space.x12 }}>
        {rows.map((row) => (
          <View
            key={row.map((category) => category.id).join('-')}
            style={{ flexDirection: 'row', gap: tokens.space.x12 }}
          >
            {row.map((category) => (
              <Pressable
                key={category.id}
                accessibilityRole="button"
                accessibilityLabel={category.name}
                testID={`category-card-${category.id}`}
                onPress={() => {
                  selectCategory(category.id);
                  router.navigate('/search');
                }}
                style={{
                  flex: 1,
                  borderRadius: tokens.radius.card,
                  backgroundColor: tokens.colors.surface,
                  overflow: 'hidden',
                }}
              >
                <Image
                  source={{ uri: category.imageUrl }}
                  contentFit="cover"
                  accessible={false}
                  style={{
                    height: 96,
                    width: '100%',
                    backgroundColor: tokens.colors.imageBackdrop,
                  }}
                />
                <Text
                  numberOfLines={2}
                  style={[
                    tokens.type.cardTitle,
                    {
                      color: tokens.colors.navy,
                      padding: 10,
                    },
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
            {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
          </View>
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
