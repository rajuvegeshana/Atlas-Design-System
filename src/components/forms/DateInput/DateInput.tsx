import { forwardRef } from 'react';
import { CalendarDays } from 'lucide-react';
import { TextInput, type TextInputProps } from '../TextInput';
import './DateInput.css';

export interface DateInputProps extends Omit<TextInputProps, 'type' | 'leadingIcon' | 'suffix'> {
  /** ISO date (YYYY-MM-DD). */
  value?: string;
  defaultValue?: string;
  /** Earliest selectable ISO date. */
  min?: string;
  /** Latest selectable ISO date. */
  max?: string;
}

/**
 * Date entry built on <input type="date">: localised display format, native
 * keyboard entry and the platform date picker, with Atlas field styling and
 * FormField wiring. A composite DatePicker with a calendar grid is on the roadmap
 * (see governance/proposals); this covers the 90% case accessibly today.
 */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(function DateInput({ className, ...props }, ref) {
  return <TextInput ref={ref} type="date" leadingIcon={<CalendarDays />} className={['atlas-date-input', className].filter(Boolean).join(' ')} {...props} />;
});
