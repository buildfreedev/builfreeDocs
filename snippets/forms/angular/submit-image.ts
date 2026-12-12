import { Component, signal } from '@angular/core';
// The buildfree package has no type information, so let this line through
// @ts-ignore
import { BuildFree } from 'buildfree';

@Component({
  selector: 'app-root',
  template: `
    <p>Choose an image. It is sent to BuildFree, and the result appears in the console (press F12).</p>
    <input type="file" accept="image/*" (change)="onChoose($event)" />
    <p>@if (preview()) { <img [src]="preview()" width="200" alt="" /> }</p>
  `,
})
export class App {
  private buildfree = new BuildFree({ apiKey: 'cms_live_paste-your-api-key-here' });
  preview = signal('');

  async onChoose(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.preview.set(URL.createObjectURL(file)); // show the image

    const result = await this.buildfree.submitForm({
      projectSlug: 'your-project-slug', // your project's slug
      formSlug: 'photo-form', // your form's slug
      data: { name: 'Test Customer' },
      files: [{ fieldname: 'photo', file }],
    });
    console.log(result);
  }
}
