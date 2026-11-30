import { requireNativeView } from 'expo';
import * as React from 'react';

import type { CaptainSelectionMenuViewProps } from './CaptainNative.types';

/** Required on first use, so a screen that never draws a message does not load it. */
let NativeView: React.ComponentType<CaptainSelectionMenuViewProps> | null = null;

export default function CaptainSelectionMenuView(props: CaptainSelectionMenuViewProps) {
  NativeView ??= requireNativeView('CaptainNative', 'CaptainSelectionMenuView');
  return <NativeView {...props} />;
}
