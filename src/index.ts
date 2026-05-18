/**
 * @amlplugins/google-display-video-360
 *
 * Thin namespaced re-export of the native @googleapis/displayvideo SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Display & Video 360.
 */

import * as _sdk from "@googleapis/displayvideo";
export * from "@googleapis/displayvideo";
export { _sdk as sdk };
export default _sdk;
