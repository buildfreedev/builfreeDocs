import { Component } from '@angular/core';
// The buildfree package has no type information, so let this line through
// @ts-ignore
import { BuildFree } from 'buildfree';

@Component({
  selector: 'app-root',
  template: `<p>Open the console (press F12) to see your products.</p>`,
})
export class App {
  constructor() {
    const buildfree = new BuildFree({ apiKey: 'cms_live_paste-your-api-key-here' });

    buildfree
      // projectSlug = your project's slug, collectionSlug = your collection's slug
      .getRecords({ projectSlug: 'your-project-slug', collectionSlug: 'products' })
      .then((result: unknown) => console.log(result));
  }
}
