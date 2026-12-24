import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../core/language.service';
import { BilingualTextComponent } from './bilingual-text.component';
import { SafetyEscalationService } from '../core/safety-escalation.service';

@Component({
  selector: 'app-safety-breakout-modal',
  standalone: true,
  imports: [CommonModule, BilingualTextComponent],
  template: `
    @if (safetyService.isEscalated() && !safetyService.isDismissed()) {
      <div class="safety-backdrop animate-fade-in" role="alertdialog" aria-modal="true" aria-labelledby="safety-title" (click)="safetyService.dismissModal()">
        <div class="safety-dialog animate-scale-up" (click)="$event.stopPropagation()">
          <!-- Clean Minimalist Header -->
          <div class="safety-header">
            <div class="header-left">
              <div class="alert-icon-box">
                <span class="alert-symbol">🚨</span>
              </div>
              <div>
                <div class="badge-row">
                  <span class="soft-alert-badge">BREAK-OUT</span>
                  <span class="badge-sub"><app-bi bn="জরুরি নিরাপত্তা সতর্কতা" en="Urgent safety alert" short></app-bi></span>
                </div>
                <h2 id="safety-title" class="safety-title"><app-bi bn="নিরাপত্তা সহায়তা ও দিকনির্দেশনা" en="Safety help and guidance"></app-bi></h2>
              </div>
            </div>
            <button
              type="button"
              class="close-icon-btn"
              (click)="safetyService.dismissModal()"
              [title]="langService.t('পপআপ বন্ধ করুন', 'Close this message')"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <!-- Main Content Body -->
          <div class="safety-body">
            <!-- Primary Urgent Prompt Box -->
            <div class="alert-prompt-box">
              <div class="prompt-icon">⚠️</div>
              <div class="prompt-text">
                <h3 class="prompt-headline"><app-bi bn="আপনি এখনই বিপদে আছেন বলে মনে হচ্ছে।" en="It seems you may be in danger right now."></app-bi></h3>
                <p class="prompt-reason">
                  {{
                    safetyService.safetyReason() ||
                    langService.t('শারীরিক নির্যাতন, হুমকি বা তাৎক্ষণিক ঝুঁকির ইঙ্গিত পাওয়া গেছে। আপনার সুরক্ষা সবার আগে।', 'Signs of violence, threats or immediate risk were found. Your safety comes first.')
                  }}
                </p>
                <p class="prompt-instruction">
                  <app-bi bn="স্বয়ংক্রিয় ফরম পূরণ স্থগিত করা হয়েছে। তাৎক্ষণিক সুরক্ষার জন্য নিচে সরাসরি কল করুন:" en="The form has been paused. For immediate protection, call one of these numbers:"></app-bi>
                </p>
              </div>
            </div>

            <!-- Subtle Voice Status Bar -->
            <div class="voice-status-bar">
              <div class="voice-status-left">
                <span class="speaker-icon">🔊</span>
                <span><app-bi bn="ভয়েসে জরুরি দিকনির্দেশনা শোনানো হচ্ছে" en="Emergency guidance is being read aloud" short></app-bi></span>
              </div>
              <div class="voice-status-actions">
                <button type="button" class="voice-ctrl-btn" (click)="safetyService.speakEmergencyNotice()">
                  🔁 <app-bi bn="পুনরায় শুনুন" en="Replay" short></app-bi>
                </button>
                <button type="button" class="voice-ctrl-btn mute" (click)="safetyService.stopSpeaking()">
                  🔇 <app-bi bn="নিঃশব্দ" en="Mute" short></app-bi>
                </button>
              </div>
            </div>

            <!-- Unified Helplines Section -->
            <div class="helplines-container">
              <!-- 1. National Legal Aid Helpline 16430 -->
              <div class="helpline-row">
                <div class="row-info">
                  <span class="service-label"><app-bi bn="জাতীয় হেল্পলাইন (টোল-ফ্রি)" en="National helpline (toll-free)"></app-bi></span>
                  <div class="service-number-group">
                    <span class="service-icon">📞</span>
                    <strong class="service-number"><app-bi bn="১৬৪৩০" en="16430"></app-bi></strong>
                  </div>
                  <span class="service-desc"><app-bi bn="সরকারি জাতীয় আইনি সহায়তা ও পরামর্শ" en="Government legal aid and advice" short></app-bi></span>
                </div>
                <a href="tel:16430" class="call-btn btn-primary">
                  <span>📞 <app-bi bn="এখনই কল করুন" en="Call now" short></app-bi></span>
                </a>
              </div>

              <!-- 2. National Emergency Service 999 -->
              <div class="helpline-row">
                <div class="row-info">
                  <span class="service-label"><app-bi bn="জরুরি পুলিশ ও উদ্ধার" en="Police and rescue"></app-bi></span>
                  <div class="service-number-group">
                    <span class="service-icon">🚨</span>
                    <strong class="service-number text-alert"><app-bi bn="৯৯৯" en="999"></app-bi></strong>
                  </div>
                  <span class="service-desc"><app-bi bn="তাৎক্ষণিক পুলিশ ও অ্যাম্বুলেন্স সহায়তা" en="Immediate police and ambulance support" short></app-bi></span>
                </div>
                <a href="tel:999" class="call-btn btn-alert">
                  <span>🚨 <app-bi bn="৯৯৯-এ কল করুন" en="Call 999" short></app-bi></span>
                </a>
              </div>

              <!-- 3. Legal Aid Clinic Center Phone -->
              <div class="helpline-row">
                <div class="row-info">
                  <span class="service-label">{{ safetyService.clinicName() }}</span>
                  <div class="service-number-group">
                    <span class="service-icon">⚖️</span>
                    <strong class="service-number text-clinic">{{ safetyService.clinicPhone() }}</strong>
                  </div>
                  <span class="service-desc"><app-bi bn="নিকটস্থ আইন সহায়তা কেন্দ্র ও প্যানেল আইনজীবী" en="Nearest legal aid centre and panel advocate" short></app-bi></span>
                </div>
                <a [href]="'tel:' + safetyService.clinicPhone()" class="call-btn btn-outline">
                  <span>📞 <app-bi bn="কেন্দ্রে কল করুন" en="Call the centre" short></app-bi></span>
                </a>
              </div>

              <!-- 4. Women and Children Repression Prevention Helpline 109 -->
              <div class="helpline-row">
                <div class="row-info">
                  <span class="service-label"><app-bi bn="নারী ও শিশু নির্যাতন প্রতিরোধ সেল" en="Violence against women and children cell"></app-bi></span>
                  <div class="service-number-group">
                    <span class="service-icon">🛡️</span>
                    <strong class="service-number"><app-bi bn="১০৯" en="109"></app-bi></strong>
                  </div>
                  <span class="service-desc"><app-bi bn="টোল-ফ্রি জরুরি সহায়তা ও আশ্রয় সেল" en="Toll-free emergency support and shelter" short></app-bi></span>
                </div>
                <a href="tel:109" class="call-btn btn-secondary">
                  <span>📞 <app-bi bn="১০৯ এ কল করুন" en="Call 109" short></app-bi></span>
                </a>
              </div>
            </div>
          </div>

          <!-- Clean Minimalist Footer -->
          <div class="safety-footer">
            <button
              type="button"
              class="safe-exit-btn"
              (click)="safetyService.quickSafeExit()"
              [title]="langService.t('স্ক্রিন থেকে অবিলম্বে বের হয়ে নিরাপদ পেজে যান', 'Leave this screen immediately for a safe page')"
            >
              🚪 <app-bi bn="নিরাপদ প্রস্থান" en="Quick Exit" short></app-bi>
            </button>
            <button
              type="button"
              class="dismiss-action-btn"
              (click)="safetyService.dismissModal()"
            >
              <app-bi bn="পপআপ বন্ধ করুন" en="Close this message" short></app-bi>
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    /* -----------------------------------------------------------
       Odhikar Clean Dashboard Alert Theme Palette:
       Primary Dark Green: #005A44
       Background Cream:   #F6F3EC
       Surface White:      #FFFFFF
       Soft Gold / Amber:  #FAF0DB
       Soft Gold Border:   #F3DDAC
       Soft Red Alert:     #FDF0ED
       Soft Red Text:      #E37365
       Mint Sage Green:    #EBF4F0
       Primary Text:       #1A2421
       Secondary Text:     #6C7873
       Card Border / Line: #E2E6E3
    ----------------------------------------------------------- */

    .safety-backdrop {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(26, 36, 33, 0.65);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.25rem;
    }

    .safety-dialog {
      background: #FFFFFF;
      border-radius: 20px;
      max-width: 580px;
      width: 100%;
      border: 1px solid #E2E6E3;
      border-top: 4px solid #E37365;
      box-shadow: 0 20px 45px -10px rgba(26, 36, 33, 0.2), 0 0 0 1px rgba(226, 230, 227, 0.8);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 92vh;
      animation: smoothPopIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes smoothPopIn {
      0% { opacity: 0; transform: scale(0.96) translateY(10px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }

    /* Header */
    .safety-header {
      background: #FFFFFF;
      border-bottom: 1px solid #E2E6E3;
      padding: 1.15rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }

    .alert-icon-box {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: #FDF0ED;
      border: 1px solid #F3DDAC;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .alert-symbol {
      font-size: 1.35rem;
    }

    .badge-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.15rem;
    }

    .soft-alert-badge {
      background: #FDF0ED;
      color: #E37365;
      border: 1px solid #F3DDAC;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      padding: 0.15rem 0.5rem;
      border-radius: 6px;
    }

    .badge-sub {
      color: #6C7873;
      font-size: 0.72rem;
      font-weight: 600;
    }

    .safety-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: #1A2421;
      margin: 0;
      line-height: 1.25;
    }

    .close-icon-btn {
      background: #F6F3EC;
      border: 1px solid #E2E6E3;
      color: #6C7873;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.15s;
    }
    .close-icon-btn:hover {
      background: #E2E6E3;
      color: #1A2421;
    }

    /* Body */
    .safety-body {
      padding: 1.25rem 1.5rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
      background: #FFFFFF;
    }

    /* Urgent Box */
    .alert-prompt-box {
      background: #FDF0ED;
      border: 1.5px solid #F3DDAC;
      border-radius: 14px;
      padding: 1rem 1.15rem;
      display: flex;
      gap: 0.85rem;
      align-items: flex-start;
    }

    .prompt-icon {
      font-size: 1.5rem;
      line-height: 1.1;
      flex-shrink: 0;
    }

    .prompt-text {
      flex: 1;
    }

    .prompt-headline {
      font-size: 1.15rem;
      font-weight: 800;
      color: #1A2421;
      margin: 0 0 0.25rem 0;
      line-height: 1.3;
    }

    .prompt-reason {
      font-size: 0.84rem;
      color: #E37365;
      font-weight: 600;
      margin: 0 0 0.35rem 0;
      line-height: 1.4;
    }

    .prompt-instruction {
      font-size: 0.78rem;
      color: #6C7873;
      margin: 0;
      line-height: 1.35;
    }

    /* Voice Bar */
    .voice-status-bar {
      background: #EBF4F0;
      border: 1px solid #D5E7DF;
      border-radius: 10px;
      padding: 0.55rem 0.85rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .voice-status-left {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.78rem;
      font-weight: 700;
      color: #005A44;
    }

    .speaker-icon {
      font-size: 0.95rem;
    }

    .voice-status-actions {
      display: flex;
      gap: 0.4rem;
    }

    .voice-ctrl-btn {
      background: #FFFFFF;
      border: 1px solid #D5E7DF;
      color: #005A44;
      font-size: 0.72rem;
      font-weight: 700;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      cursor: pointer;
      transition: background 0.15s;
    }
    .voice-ctrl-btn:hover {
      background: #F6F3EC;
    }
    .voice-ctrl-btn.mute {
      color: #6C7873;
      border-color: #E2E6E3;
    }

    /* Helpline List */
    .helplines-container {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .helpline-row {
      background: #FFFFFF;
      border: 1px solid #E2E6E3;
      border-radius: 12px;
      padding: 0.75rem 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.85rem;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .helpline-row:hover {
      border-color: #005A44;
      box-shadow: 0 2px 8px rgba(26, 36, 33, 0.05);
    }

    .row-info {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }

    .service-label {
      font-size: 0.7rem;
      font-weight: 700;
      color: #6C7873;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }

    .service-number-group {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .service-icon {
      font-size: 0.95rem;
    }

    .service-number {
      font-size: 1.25rem;
      font-weight: 800;
      color: #1A2421;
      line-height: 1.2;
    }
    .service-number.text-alert {
      color: #E37365;
    }
    .service-number.text-clinic {
      font-size: 1.05rem;
      color: #005A44;
    }

    .service-desc {
      font-size: 0.72rem;
      color: #6C7873;
    }

    /* Buttons */
    .call-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.55rem 1rem;
      border-radius: 10px;
      font-size: 0.82rem;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      transition: all 0.15s;
    }

    .btn-primary {
      background: #005A44;
      color: #FFFFFF;
    }
    .btn-primary:hover {
      background: #004533;
    }

    .btn-alert {
      background: #FDF0ED;
      color: #E37365;
      border: 1px solid #E37365;
    }
    .btn-alert:hover {
      background: #E37365;
      color: #FFFFFF;
    }

    .btn-outline {
      background: #FAF0DB;
      color: #1A2421;
      border: 1px solid #F3DDAC;
    }
    .btn-outline:hover {
      background: #F3DDAC;
    }

    .btn-secondary {
      background: #F6F3EC;
      color: #1A2421;
      border: 1px solid #E2E6E3;
    }
    .btn-secondary:hover {
      background: #E2E6E3;
    }

    /* Footer */
    .safety-footer {
      background: #F6F3EC;
      border-top: 1px solid #E2E6E3;
      padding: 0.85rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .safe-exit-btn {
      background: #1A2421;
      color: #FFFFFF;
      border: none;
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.55rem 0.9rem;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.15s;
    }
    .safe-exit-btn:hover {
      background: #000000;
    }

    .dismiss-action-btn {
      background: transparent;
      border: 1px solid #E2E6E3;
      color: #6C7873;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.5rem 0.85rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .dismiss-action-btn:hover {
      background: #FFFFFF;
      color: #1A2421;
    }
  `]
})
export class SafetyBreakoutModalComponent {
  readonly langService = inject(LanguageService);
  readonly safetyService = inject(SafetyEscalationService);
}
