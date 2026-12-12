import { Component } from '@angular/core';
// The buildfree package has no type information, so let this line through
// @ts-ignore
import { BuildFree } from 'buildfree';

@Component({
  selector: 'app-root',
  template: `
    <button (click)="send()">Send a test message</button>
    <p>Click the button, then open the console (press F12) to see the result.</p>
  `,
})
export class App {
  private buildfree = new BuildFree({ apiKey: 'cms_live_paste-your-api-key-here' });

  async send() {
    const result = await this.buildfree.submitForm({
      projectSlug: 'your-project-slug', // your project's slug
      formSlug: 'contact-form', // your form's slug
      data: { name: 'Test Customer', email: 'test@example.com', message: 'Hello from my page!' },
    });
    console.log(result);
  }
}
