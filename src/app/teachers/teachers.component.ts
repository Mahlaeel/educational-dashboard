import { AfterViewInit, Component, OnInit } from '@angular/core';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';
import { Modal } from 'bootstrap';
import { InstituteService } from '../services/institute.service';

@Component({
  selector: 'app-teachers',
  templateUrl: './teachers.component.html',
  styleUrls: ['./teachers.component.css']
})
export class TeachersComponent implements OnInit, AfterViewInit {

  constructor(
    private instituteService: InstituteService
  ) {}

  isLoading = true;

  newTeacher = {
    id: 1,
    name: '',
    email: '',
    subject: '',
    phone: '',
    photo: '',
  };

  teachers: any[] = [];

  dataTable: any;

   ngAfterViewInit(): void {
   
  }

  addTeacher() {
  this.teachers.push({ ...this.newTeacher });
  this.resetForm();

  // إغلاق المودال
  const modalElement = document.getElementById('addTeacherModal');
  if (modalElement) {
    const modal = Modal.getInstance(modalElement) || new Modal(modalElement);
    modal.hide();

    // تنظيف أي ظلال باقية
    setTimeout(() => {
      document.body.classList.remove('modal-open');
      const backdrops = document.querySelectorAll('.modal-backdrop');
      backdrops.forEach(el => el.remove());
    }, 300);
  }
  }
resetForm() {
  this.newTeacher = {
    id: 1,
    name: '',
    email: '',
    phone: '',
    subject: '',
    photo: ''
  };
  }

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const tenantKey = JSON.parse(localStorage.getItem('tenant') || '{}').key;

    this.getTeachers(token, tenantKey);
  }

  getTeachers(token: any, tenantKey: any) {
    this.isLoading = true;
    this.instituteService.getTeachers(token, tenantKey).subscribe({
      next: (res: any) => {
        this.teachers = res.teachers
        console.log(res.teachers)
        this.isLoading = false;

        setTimeout(() => {
          if ($.fn.DataTable.isDataTable('#teachersTable')) {
          ($('#teachersTable') as any).DataTable().destroy();
        }
         this.dataTable = ($('#teachersTable') as any).DataTable({
      pagingType: 'simple_numbers',
      language: {
        url: 'assets/i18n/dataTabels-ar.json'
      },
      lengthMenu: [10, 15, 20],
      pageLength: 10,
      responsive: true,
      columnDefs: [
        { orderable: false, targets: 4 } // Disable ordering on the action buttons column
      ],
    });
        }, 0);
      },
      error: err => {
        console.log(err);
        this.isLoading = false;
      }
    })
  }
}
