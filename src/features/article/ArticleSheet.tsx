import { useState } from 'react';
import { Text, View, useWindowDimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import { AppBottomSheet } from '@/components/overlay/AppBottomSheet';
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
      {article ? <ArticleSheetBody article={article} /> : null}
    </AppBottomSheet>
  );
}

function ArticleSheetBody({ article }: { article: Article }) {
  const { height } = useWindowDimensions();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [activeArticleId, setActiveArticleId] = useState(article.id);
  const bodyHeight = Math.max(0, Math.round(height * 0.92) - 28);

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
  );
}
