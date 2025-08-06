import { Component } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `<div class="spinner-wrapper">
  <div class="spinner-border text-primary custom-spinner" role="status">
    <span class="visually-hidden">جارٍ التحميل...</span>
  </div>
  <p class="text-primary mt-3 fw-bold">يرجى الانتظار، جاري تحميل البيانات...</p>
</div>`,
  styleUrls: ['./loading-spinner.component.css']
})
export class LoadingSpinnerComponent {

}
