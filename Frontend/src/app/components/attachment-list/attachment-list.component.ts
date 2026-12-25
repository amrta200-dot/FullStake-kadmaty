import { Component, input } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { inject } from '@angular/core';

import { Attachment } from '../../models/market.models';

@Component({
  selector: 'app-attachment-list',
  templateUrl: './attachment-list.component.html',
  styleUrl: './attachment-list.component.css',
})
export class AttachmentListComponent {
  readonly attachments = input.required<Attachment[]>();
  private readonly sanitizer = inject(DomSanitizer);

  /** Local preview links (blob:) need to be marked as safe. Other URLs stay sanitised. */
  protected link(url: string): SafeUrl | string {
    return url.startsWith('blob:') ? this.sanitizer.bypassSecurityTrustUrl(url) : url;
  }

  protected hide(event: Event): void {
    (event.target as HTMLImageElement).hidden = true;
  }
}
