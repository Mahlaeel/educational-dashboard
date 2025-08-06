import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { Modal } from 'bootstrap';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';
import { InstituteService } from '../services/institute.service';
import { FormBuilder, Validators } from '@angular/forms';



@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent implements AfterViewInit, OnInit {

  constructor(
    private instituteService: InstituteService,
    private fb: FormBuilder
  ) {}

  isLoading = true;

    studentForm = this.fb.group({
    first_name: ['', Validators.required],
    last_name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    gender: ['', Validators.required],
    birthdate: ['', Validators.required],
    address: ['', Validators.required],
    interest: ['', Validators.required],
  });

  students: any[] = [];
  dataTable: any;

  newStudent = { name: '', email: '', phone: '', status: 'نشط' };

  ngAfterViewInit(): void {
    // this.dataTable = ($('#studentsTable') as any).DataTable({
    //   pagingType: 'simple_numbers',
    //   language: {
    //     search: '_INPUT_',
    //     searchPlaceholder: 'Search students...',
    //   },
    //   lengthMenu: [10, 15, 20],
    //   pageLength: 10,
    //   responsive: true,
    //   columnDefs: [
    //     { orderable: false, targets: 4 } // Disable ordering on the action buttons column
    //   ],
    // });
  }

  onSubmit() {
if (this.studentForm.valid) {
      const tenant = JSON.parse(localStorage.getItem('tenant') || '{}');
      const token = localStorage.getItem('token');
      const payload = {
        ...this.studentForm.value,
        tenant_id: tenant?.id,
        user_type: 'student',
        balance: 123
      };

      this.instituteService.addStudent(payload, token, tenant?.key).subscribe({
        next: (res) => {
          console.log('تمت الإضافة');
          this.studentForm.reset();
          window.location.reload();
        },
        error: (err) => console.error(err),
      });
    }
    ($('#addStudentModal') as any).modal('hide');
    
  }



  deleteStudent(id: any) {
    const token: any = localStorage.getItem('token');
    const tenant: any = JSON.parse(localStorage.getItem('tenant') || '{}');

    this.instituteService.deleteStudent(id, token, tenant.key).subscribe({
      next: (res: any) => {
        window.alert(res.message)
        window.location.reload()
      },
      error: err => console.log(err)
    })
  }

  ngOnInit(): void {
    const token: any = localStorage.getItem('token');
    const tenant: any = localStorage.getItem('tenant');
    this.getStudents(token, JSON.parse(tenant).key)
  }

  getStudents(token: string, tenant: string) {
    this.isLoading = true;
    this.instituteService.getStudents(token, tenant).subscribe({
      next: (res: any) => {
        this.students = res.students
        this.isLoading = false;
        console.log(this.students);
        setTimeout(() => {
        // Destroy الجدول إذا كان موجود سابقًا (لتفادي تكرار التهيئة)
        if ($.fn.DataTable.isDataTable('#studentsTable')) {
          ($('#studentsTable') as any).DataTable().destroy();
        }

        // إعادة التهيئة بعد وصول البيانات
        this.dataTable = ($('#studentsTable') as any).DataTable({
          pagingType: 'simple_numbers',
          language: {
            url: 'assets/i18n/dataTabels-ar.json'
          },
          lengthMenu: [10, 15, 20],
          pageLength: 10,
          responsive: true,
          columnDefs: [
            { orderable: false, targets: 4 }
          ],
          
        });
      }, 0); // ننتظر DOM يتحدث
      },
      error: err => {
        console.log(err);
        this.isLoading = false;
      }
    })
  }
}
