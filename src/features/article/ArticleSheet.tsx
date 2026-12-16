import { useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Info, X } from 'lucide-react-native';
import { WebView } from 'react-native-webview';
import { AppBottomSheet } from '@/components/overlay/AppBottomSheet';
import { IconButton } from '@/components/ui/IconButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { findArticleById } from '@/domain/catalog';
import type { Article } from '@/domain/types';
import { pl } from '@/services/i18n';
import { useSheetStore } from '@/state/sheet-store';
import * as tokens from '@/theme/tokens';

export function ArticleSheet() {
  const articleId = useSheetStore((state) => state.articleId);
  const closeArticle = useSheetStore((state) => state.closeArticle);
  const article = articleId ? findArticleById(articleId) : null;

  return (
    <AppBottomSheet visible={article !== null} onClose={closeArticle}>
      {article ? (
        <ArticleSheetBody article={article} onClose={closeArticle} />
      ) : null}
    </AppBottomSheet>
  );
}

function ArticleSheetBody({
  article,
  onClose,
}: {
  article: Article;
  onClose: () => void;
}) {
  const { height } = useWindowDimensions();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [activeArticleId, setActiveArticleId] = useState(article.id);
  const bodyHeight = Math.max(0, Math.round(height * 0.92) - 28);
  const externalUrl = article.source.type === 'url' ? article.source.url : null;
  const sourceLabel = pl.article.externalSource;
  const sourceDetail = externalUrl ? articleSourceHostname(externalUrl) : null;

  if (article.id !== activeArticleId) {
    setActiveArticleId(article.id);
    setLoading(false);
    setFailed(false);
    setAttempt(0);
  }

  const source =
    article.source.type === 'html'
      ? { html: article.source.html }
      : { uri: article.source.url };

  return (
    <View testID="article-sheet" style={{ height: bodyHeight }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: tokens.space.x12,
          paddingHorizontal: tokens.space.x16,
          paddingBottom: tokens.space.x12,
          borderBottomWidth: 1,
          borderBottomColor: tokens.colors.line,
        }}
      >
        {externalUrl && sourceDetail ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${sourceLabel}. ${sourceDetail}`}
            testID="article-source"
            onPress={() => {
              Alert.alert(sourceLabel, externalUrl, [
                {
                  text: pl.article.cancel,
                  style: 'cancel',
                },
                {
                  text: pl.article.openInBrowser,
                  onPress: () => {
                    void Linking.openURL(externalUrl);
                  },
                },
              ]);
            }}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: 48,
              flexDirection: 'row',
              alignItems: 'center',
              gap: tokens.space.x8,
              borderRadius: tokens.radius.control,
              borderWidth: 1.5,
              borderColor: tokens.colors.borderLight,
              backgroundColor: tokens.colors.surface,
              paddingHorizontal: tokens.space.x12,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Info color={tokens.colors.navy} size={18} />
            <Text
              numberOfLines={1}
              style={[
                tokens.type.caption,
                { flex: 1, color: tokens.colors.navy },
              ]}
            >
              {sourceLabel}
            </Text>
          </Pressable>
        ) : (
          <View style={{ flex: 1 }} />
        )}
        <IconButton
          testID="article-close"
          accessibilityLabel={pl.article.close}
          icon={<X color={tokens.colors.navy} size={22} />}
          onPress={onClose}
        />
      </View>
      <View style={{ flex: 1 }}>
        <WebView
          key={`${article.id}-${attempt}`}
          source={source}
          setSupportMultipleWindows={false}
          originWhitelist={['*']}
          onLoadStart={() => {
            setLoading(true);
            setFailed(false);
          }}
          onError={() => {
            setFailed(true);
          }}
          onLoadEnd={() => {
            setLoading(false);
          }}
          style={{ flex: 1, backgroundColor: tokens.colors.surface }}
        />
        {loading || failed ? (
          <View
            pointerEvents={failed ? 'auto' : 'none'}
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              backgroundColor: tokens.colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: tokens.space.x16,
              gap: tokens.space.x12,
            }}
          >
            {loading ? (
              <Text style={[tokens.type.body, { color: tokens.colors.navy }]}>
                {pl.article.loading}
              </Text>
            ) : null}
            {failed ? (
              <>
                <Text
                  style={[
                    tokens.type.body,
                    { color: tokens.colors.navy, textAlign: 'center' },
                  ]}
                >
                  {pl.article.error}
                </Text>
                <SecondaryButton
                  testID="article-retry"
                  label={pl.article.retry}
                  onPress={() => {
                    setAttempt((current) => current + 1);
                  }}
                />
              </>
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
}

function articleSourceHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
