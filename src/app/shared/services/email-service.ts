import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private serviceId = 'service_zcxw2gf';
  private templateId = 'template_n1s4iaq';
  private publicKey = 'zvMODLJ39oEzjtqOR';

  sendEmail(formData: { name: string; email: string; title: string; message: string }) {
    return emailjs.send(this.serviceId, this.templateId, formData, {
      publicKey: this.publicKey,
    });
  }
}
