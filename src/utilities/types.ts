/**
 * Shared prop vocabularies. Every component draws from these unions so product
 * teams learn one vocabulary ("size", "tone", "variant") that behaves identically
 * across the library, and so the Figma variant values match 1:1.
 */
export type Size = 'small' | 'medium' | 'large';
export type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'error' | 'info';
export type FeedbackTone = 'success' | 'warning' | 'error' | 'info';
export type Orientation = 'horizontal' | 'vertical';
export type Space = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
