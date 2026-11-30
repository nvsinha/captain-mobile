import { requireNativeView } from 'expo';
import * as React from 'react';

import type { CaptainTerminalViewProps } from './CaptainNative.types';

const NativeView: React.ComponentType<CaptainTerminalViewProps> = requireNativeView(
  'CaptainNative',
  'CaptainTerminalView',
);

export default function CaptainTerminalView(props: CaptainTerminalViewProps) {
  return <NativeView {...props} />;
}
