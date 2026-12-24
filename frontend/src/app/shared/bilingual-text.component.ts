import { Component, booleanAttribute, computed, inject, input } from '@angular/core';
import { LanguageService } from '../core/language.service';

/**
 * Bangla / English text pair, shown according to the selected language mode.
 *
 * - "both": Bangla is the main text, English sits beneath it in a lighter, smaller style
 * - "bn" / "en": only the selected language
 *
 * Use `short` for badges, tabs and other compact labels: they stay on one line and
 * show Bangla only in "both" mode.
 */
@Component({
  selector: 'app-bi',
  standalone: true,
  host: { class: 'bi' },
  template: `@if (showBangla()) {<span class="bi-bn" lang="bn">{{ bn() }}</span>}@if (showEnglish()) {<span [class]="showBangla() ? 'bi-en' : 'bi-bn'" lang="en">{{ en() }}</span>}`
})
export class BilingualTextComponent {
  private readonly langService = inject(LanguageService);

  readonly bn = input.required<string>();
  readonly en = input.required<string>();
  readonly short = input(false, { transform: booleanAttribute });

  readonly showBangla = computed(() => !this.langService.isEnglish() || !this.en());
  readonly showEnglish = computed(
    () => !!this.en() && (this.langService.isEnglish() || (this.langService.isBoth() && !this.short()))
  );
}
