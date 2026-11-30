import { requireNativeView } from 'expo';
import * as React from 'react';
import { Platform, View } from 'react-native';

import type { CaptainImageIntakeViewProps } from './CaptainNative.types';

/** Required on first use; iOS has no intake view yet, so it draws a plain view. */
let NativeView: React.ComponentType<CaptainImageIntakeViewProps> | null = null;

export default function CaptainImageIntakeView(props: CaptainImageIntakeViewProps) {
  if (Platform.OS !== 'android') {
    const { dropTarget: _dropTarget, onImages: _onImages, onDropActive: _onDropActive, ...viewProps } = props;
    return <View {...viewProps} />;
  }
  NativeView ??= requireNativeView('CaptainNative', 'CaptainImageIntakeView');
  return <NativeView {...props} />;
}
