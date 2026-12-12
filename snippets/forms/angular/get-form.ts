import { Component } from '@angular/core';
// The buildfree package has no type information, so let this line through
// @ts-ignore
import { BuildFree } from 'buildfree';

@Component({
  selector: 'app-root',
  template: `<p>Open the console (press F12) to see your form.</p>`,
})
export class App {
  constructor() {
    const buildfree = new BuildFree({ apiKey: 'cms_live_paste-your-api-key-here' });

    buildfree
      // projectSlug = your project's slug, formSlug = your form's slug
      .getForm({ projectSlug: 'your-project-slug', formSlug: 'contact-form' })
      .then((form: unknown) => console.log(form));
  }
}
