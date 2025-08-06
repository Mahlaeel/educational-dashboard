import { AfterViewInit, Component, OnInit } from '@angular/core';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';
import { InstituteService } from '../services/institute.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit, AfterViewInit {

  constructor(
    private instituteService: InstituteService
  ) {}

  courses: any[] = [];
  dataTable: any;

  isLoading = true;

  newCourse = { name: '', category: '', students: 0, status: 'نشطة' };

  ngAfterViewInit(): void {

  }
  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const tenantKey = JSON.parse(localStorage.getItem('tenant') || '{}').key;
    this.getCourses(token, tenantKey);
  }

  getCourses(token: any, tenantKey: any) {
    this.isLoading = true;
    this.instituteService.getCourses(token, tenantKey).subscribe({
      next: (res: any) => {
        this.courses = res.courses
        this.isLoading = false;
        console.log(res.courses);

        setTimeout(() => {
          if ($.fn.DataTable.isDataTable('#coursesTable')) {
          ($('#coursesTable') as any).DataTable().destroy();
        }
      this.dataTable = ($('#coursesTable') as any).DataTable({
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
    }, 0);
      },
      error: err => {
        this.isLoading = false;
        console.log(err)
      }
    })
  }

  addCourse() {
    const id = this.courses.length + 1;
    this.courses.push({ ...this.newCourse, id });
    this.newCourse = { name: '', category: '', students: 0, status: 'نشطة' };
    ($('#addCourseModal') as any).modal('hide');
  }

  deleteCourse(index: number) {
    this.courses.splice(index, 1);
  }

}
