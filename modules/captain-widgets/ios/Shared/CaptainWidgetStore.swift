import Foundation

/// Where the widget snapshot lives: one JSON file in the App Group container the app and the widget extension share.
/// Compiled into the app (`CaptainWidgetsModule`, which writes it) and into the widget extension (which reads it).
///
/// The group id comes from each bundle's Info.plist (`CaptainAppGroup`, the build setting `CAPTAIN_APP_GROUP` that
/// `plugins/withWidgets.js` sets from app.json's entitlement), so a build signed by another team can use its own
/// group by overriding that one setting.
enum CaptainWidgetStore {
  /// The widgets' kind, also the kind the app reloads.
  static let kind = "CaptainStatus"
  static let fileName = "widget-snapshot.json"

  static func snapshotURL() -> URL? {
    guard
      let group = Bundle.main.object(forInfoDictionaryKey: "CaptainAppGroup") as? String, !group.isEmpty,
      let container = FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group)
    else { return nil }
    return container.appendingPathComponent(fileName, isDirectory: false)
  }
}
