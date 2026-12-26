/**
 * Compile-time checks of the types `area-framework types` writes for an app with a legacy list
 * (test/legacy.fixture.yaml, generated into test/generated/ by `yarn fixture`). A line under
 * @ts-expect-error must not compile.
 */

import type { AppEventName, AppPropertiesOf } from './generated/legacy.ts';
import { LEGACY_EVENTS } from './generated/legacy.ts';

type App = { core_action_type: 'run_logged' };

// A legacy event keeps its name, with its own property names…
export const saved: AppPropertiesOf<'workout_saved'> = { workout_kind: 'run' };
// …and the app's own lists still apply through the mapping.
export const run: AppPropertiesOf<'workout_saved', App> = { workout_kind: 'run_logged' };
// @ts-expect-error a value outside the app's list, through the mapping
export const walk: AppPropertiesOf<'workout_saved', App> = { workout_kind: 'walk' };
// @ts-expect-error the AREA property name, which the legacy event does not send
export const areaName: AppPropertiesOf<'workout_saved'> = { core_action_type: 'run' };

// Mapped values replace the AREA values they fill; the others stay.
export const opened: AppPropertiesOf<'App Opened'> = { source: 'push', first_launch: true };
export const link: AppPropertiesOf<'App Opened'> = { source: 'link', first_launch: false };
// @ts-expect-error an AREA value the app sends under another name
export const notification: AppPropertiesOf<'App Opened'> = { source: 'notification', first_launch: false };

// A property left out of the mapping keeps its AREA name.
export const done: AppPropertiesOf<'onboarding_done'> = { onboarding_version: 'v2' };

// An own event keeps its name and its properties, whatever they are.
export const logout: AppPropertiesOf<'account_logout'> = {};
export const exported: AppPropertiesOf<'export_completed'> = { success: true, formats: ['pdf'] };
export const own: AppEventName = 'account_logout';
// @ts-expect-error an own event fills no AREA event
export const ownFills = LEGACY_EVENTS.account_logout;

// AREA events the list does not fill stay available.
export const name: AppEventName = 'feature_used';
export const used: AppPropertiesOf<'feature_used'> = { feature_name: 'export' };

// @ts-expect-error an AREA event a legacy event fills: the app sends the legacy name instead
export const filled: AppEventName = 'core_action_completed';
// @ts-expect-error a name neither AREA nor the list knows
export const invented: AppEventName = 'workout_logged';

export const fills: 'core_action_completed' = LEGACY_EVENTS.workout_saved;
