/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Step {
  id: number;
  badge: string;        // e.g. "အဆင့် ၁" (Step 1 in Burmese)
  instruction: string;  // Burmese instruction
  englishTitle: string; // English guide/title for completeness
  imageFilename: string; // The file name the user can drop into `/images/`
  description: string;  // Detailed explanation of what to do
  hint?: string;        // Extra helpful tip
}

export interface SupportContact {
  platform: 'telegram' | 'messenger' | 'whatsapp' | 'viber' | 'phone';
  usernameOrPhone: string;
  displayName: string;
  url: string;
  iconName: string;
}
