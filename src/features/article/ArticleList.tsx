import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { ChevronRight } from 'lucide-react-native';
import type { ArticleListItem } from '@/domain/types';
import { pl } from '@/services/i18n';
import * as tokens from '@/theme/tokens';

type ArticleListProps = {
  articles: ArticleListItem[];
  onOpen: (articleId: string) => void;
};

export function ArticleList({ articles, onOpen }: ArticleListProps) {
  return (
    <View style={{ gap: tokens.space.x12 }}>
      {articles.map((article) => (
        <Pressable
          key={article.listKey}
          accessibilityRole="button"
          accessibilityLabel={`${article.title}. ${pl.home.readMore}`}
          testID={`article-card-${article.listKey}`}
          onPress={() => {
            onOpen(article.id);
          }}
          style={{
            flexDirection: 'row',
            gap: tokens.space.x12,
            borderRadius: tokens.radius.card,
            backgroundColor: tokens.colors.surface,
            padding: 10,
          }}
        >
          <Image
            source={{ uri: article.imageUrl }}
            contentFit="cover"
            accessible={false}
            style={{
              width: 88,
              height: 88,
              borderRadius: tokens.radius.control,
              backgroundColor: tokens.colors.imageBackdrop,
            }}
          />
          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={2}
              style={[tokens.type.cardTitle, { color: tokens.colors.navy }]}
            >
              {article.title}
            </Text>
            <Text
              numberOfLines={2}
              style={[
                tokens.type.caption,
                {
                  color: tokens.colors.textSecondary,
                  marginTop: tokens.space.x4,
                },
              ]}
            >
              {article.excerpt}
            </Text>
            <View
              accessible={false}
              style={{
                marginTop: tokens.space.x8,
                alignItems: 'flex-end',
              }}
            >
              <ChevronRight color={tokens.colors.orange} size={18} />
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
