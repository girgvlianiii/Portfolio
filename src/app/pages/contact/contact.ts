import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { EmailService } from '../../shared/services/email-service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, ScrollReveal, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private fb = inject(FormBuilder);
  private emailService = inject(EmailService);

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

      this.successMessage = 'MESSAGE SENT! THANK YOU FOR REACHING OUT.';
      this.contactForm.reset();
    } catch (error) {
      console.error('Email sending failed:', error);
      this.errorMessage = 'SOMETHING WENT WRONG. PLEASE TRY AGAIN.';
    } finally {
      this.isSending = false;
    }
  }
}
