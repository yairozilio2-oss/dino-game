import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GAME_HTML } from '@/constants/gameHtml';

let WebViewComponent: React.ComponentType<any> | null = null;
if (Platform.OS !== 'web') {
  WebViewComponent = require('react-native-webview').default;
}

function WebIframe() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const node = containerRef.current;
    if (!node) return;
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.backgroundColor = '#0d0d12';
    iframe.style.display = 'block';
    iframe.style.position = 'absolute';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.zIndex = '10';
    iframe.style.touchAction = 'manipulation';
    iframe.setAttribute('allow', 'autoplay');
    iframe.srcdoc = GAME_HTML;
    node.appendChild(iframe);
    return () => {
      if (node.contains(iframe)) {
        node.removeChild(iframe);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative' as const,
        flex: 1,
        width: '100%',
        height: '100%',
        backgroundColor: '#0d0d12',
        overflow: 'hidden',
      }}
    />
  );
}

function GameWebView() {
  if (Platform.OS === 'web') {
    return <WebIframe />;
  }

  if (!WebViewComponent) return null;
  return (
    <WebViewComponent
      source={{ html: GAME_HTML }}
      style={styles.webview}
      originWhitelist={['*']}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      scrollEnabled={false}
      bounces={false}
      overScrollMode="never"
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      setBuiltInZoomControls={false}
      allowsInlineMediaPlayback={true}
      allowsBackForwardNavigationGestures={false}
      allowsLinkPreview={false}
      automaticallyAdjustContentInsets={false}
      contentMode="mobile"
      mediaPlaybackRequiresUserAction={false}
      allowFileAccessFromFileURLs={true}
      allowUniversalAccessFromFileURLs={true}
    />
  );
}

export default function GameScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" hidden />
      <GameWebView />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d12',
  },
  webview: {
    flex: 1,
    backgroundColor: '#0d0d12',
  },
});
