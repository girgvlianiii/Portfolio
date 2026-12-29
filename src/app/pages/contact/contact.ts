import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { EmailService } from '../../shared/services/email-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '../../core/i18n/language-service';
import { SeoService } from '../../shared/services/seo';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, ScrollReveal, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  private fb = inject(FormBuilder);
  private emailService = inject(EmailService);
  private languageService = inject(LanguageService);
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateTitle('Contact — jiggy®');

    this.seo.updateMeta(
      'Get in touch with Grigol Girgvliani, a front-end developer from Tbilisi, Georgia, for collaborations and opportunities.',
    );

    this.seo.updateOpenGraph(
      'Contact — jiggy®',
      'Have a project or opportunity in mind? Get in touch with Grigol.',
    );
  }

  text = this.languageService.text;

  isSending = false;
  successMessage = '';
  errorMessage = '';

  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    title: ['', Validators.required],
    message: ['', Validators.required],
  });

  async onSubmit() {
    if (this.contactForm.invalid || this.isSending) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    try {
      await this.emailService.sendEmail(
        this.contactForm.getRawValue() as {
          name: string;
          email: string;
          title: string;
          message: string;
        },
      );

      this.successMessage = 'success';
      this.contactForm.reset();
    } catch (error) {
      console.error('Email sending failed:', error);
      this.errorMessage = 'error';
    } finally {
      this.isSending = false;
    }
  }
}
