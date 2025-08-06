import { AfterViewInit, Component, OnInit } from '@angular/core';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';
import { InstituteService } from '../services/institute.service';

@Component({
  selector: 'app-requests',
  templateUrl: './requests.component.html',
  styleUrls: ['./requests.component.css']
})
export class RequestsComponent implements OnInit, AfterViewInit {
  requests: any[] = [];
  isLoading = true;

  constructor(
    private instituteService: InstituteService
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const tenantKey = JSON.parse(localStorage.getItem('tenant') || '{}').key;

    this.getOrders(token, tenantKey);
  }

  ngAfterViewInit(): void {
  }

  getOrders(token: any, tenantKey: any) {
    this.isLoading =true;
    this.instituteService.getOrders(token, tenantKey).subscribe({
      next: (res: any) => {
        this.requests = res.orders
        this.isLoading = false;
        console.log(res);
        setTimeout(()=> {
          if ($.fn.DataTable.isDataTable('#requestsTable')) {
            ($('#requestsTable') as any).DataTable().destroy();
          }

          $('#requestsTable').DataTable({
            pageLength: 5,
            language: {
              url: 'assets/i18n/dataTabels-ar.json'
            },
          });
        }, 0)
      },
      error: err => {
        this.isLoading = false;
        console.log(err)
      }
    })
  }

  changeStatus(id: any, newStatus: string) {
    const token = localStorage.getItem('token');
    const tenantKey = JSON.parse(localStorage.getItem('tenant') || '{}').key;

    const confirmed = window.confirm('هل أنت متأكد من التعديل على الطلب؟');

    if(confirmed) {
    this.instituteService.updateOrder(id, token, tenantKey, newStatus).subscribe({
      next: (res: any) => {
        window.alert(res.message);
        window.location.reload();
      },
      error: err => window.alert(err.message)
    })
    }
  }

}
