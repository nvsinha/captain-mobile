/**
 * TypeScript contract for the `captain sessions --json --mobile-summary` payload.
 * Source of truth: docs/specs/sessions-drawer.md §7, mirrored from the Android
 * reference implementation (CaptainRemoteSession / CaptainWorkspaceInventory).
 *
 * Split by concern into the files beside this one; this barrel keeps every importer's
 * path (`contract/mobileSummary`), including scripts/generate-chat-agents.mjs.
 */

export type { MobileSummaryWireRoot, MobileSummaryWireSession } from './wire';
export { EMPTY_CUSTOM_SESSION_TAGS, EMPTY_SIDEBAR_SPACES } from './model';
export type {
  CaptainAgentLauncher,
  CaptainCustomSessionTag,
  CaptainCustomSessionTags,
  CaptainGbotsBot,
  CaptainGbotsChat,
  CaptainGbotsComputer,
  CaptainProject,
  CaptainProjectCollection,
  CaptainProjectIcon,
  CaptainQuickAction,
  CaptainRecentProject,
  CaptainSessionActions,
  CaptainSessionCloudBox,
  CaptainSessionGroup,
  CaptainSessionLink,
  CaptainSessionLinks,
  CaptainSessionWork,
  CaptainSidebarSpace,
  CaptainSidebarSpaces,
  CaptainWorkspace,
  CaptainWorkspaceGroups,
  CaptainWorkspaces,
  QuickActionScope,
} from './model';
export { NO_SUMMARY_CAPABILITIES, hasQuestion, visibleSessions } from './session';
export type {
  CaptainAttentionKind,
  CaptainMobileSummary,
  CaptainQuotaWaitState,
  CaptainSession,
  CaptainSummaryCapabilities,
} from './session';
export { displayStatus, normalizeStatusToken } from './status';
export { formatLastActive } from './recency';
export {
  AGENT_NAME_ALIASES,
  agentIconTint,
  isCustomAgentId,
  resolveAgentArtId,
  resolveAgentIconId,
  sessionAgentName,
} from './agentIcons';
export type { AgentArtId, AgentIconId } from './agentIcons';
export { scanJsonObjects } from './jsonScan';
export { linkKind, parseSession } from './parseSession';
export {
  parseCustomSessionTags,
  parseMobileSummary,
  parseProjectCollections,
  parseSidebarSpaces,
  parseWorkspaces,
  withoutGlobalQuickActions,
} from './parseSummary';
