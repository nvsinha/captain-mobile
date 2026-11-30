import ActivityKit
import SwiftUI
import WidgetKit

/// The widget extension `plugins/withWidgets.js` adds to the app: the presentations of the one Captain Live
/// Activity and the Home Screen widgets (`modules/captain-widgets/ios/Extension`). The app starts and updates the
/// activity (`CaptainLiveActivityModule.swift`) and writes the widgets' snapshot; the extension only renders what it
/// is given and never reaches the network.
@main
struct CaptainLiveActivityBundle: WidgetBundle {
  var body: some Widget {
    CaptainLiveActivityWidget()
    CaptainStatusWidget()
  }
}

struct CaptainLiveActivityWidget: Widget {
  var body: some WidgetConfiguration {
    ActivityConfiguration(for: CaptainActivityAttributes.self) { context in
      LockScreenCard(content: context.state, isStale: context.isStale)
        .activityBackgroundTint(ActivityStyle.surface)
        .activitySystemActionForegroundColor(ActivityStyle.text)
    } dynamicIsland: { context in
      DynamicIsland {
        DynamicIslandExpandedRegion(.leading) {
          CountLabel(kind: .working, count: context.state.counts.working, showsWord: false)
            .padding(.leading, 6)
        }
        DynamicIslandExpandedRegion(.trailing) {
          CountLabel(kind: .waiting, count: context.state.counts.waiting, showsWord: false)
            .padding(.trailing, 6)
        }
        DynamicIslandExpandedRegion(.bottom) {
          ExpandedRows(content: context.state, isStale: context.isStale)
        }
      } compactLeading: {
        CompactCount(kind: .working, count: context.state.counts.working, isStale: context.isStale)
      } compactTrailing: {
        CompactCount(kind: .waiting, count: context.state.counts.waiting, isStale: context.isStale)
      } minimal: {
        MinimalCounts(counts: context.state.counts, isStale: context.isStale)
      }
      .keylineTint(ActivityStyle.waiting)
    }
  }
}
