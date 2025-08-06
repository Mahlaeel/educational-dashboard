import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';

@Component({
  selector: 'app-course-students',
  templateUrl: './course-students.component.html',
  styleUrls: ['./course-students.component.css']
})
export class CourseStudentsComponent implements OnInit, AfterViewInit {
  courseId!: number;

  students = [
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 1 , name: 'أحمد محمد', email: 'ahmed@example.com', phone: '0501234567', status: 'نشط' },
    { id: 2 , name: 'سارة علي', email: 'sara@example.com', phone: '0502345678', status: 'مكتمل' },
    { id: 3 , name: 'خالد يوسف', email: 'khaled@example.com', phone: '0503456789', status: 'منسحب' },
    // أضف المزيد هنا
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.courseId = Number(this.route.snapshot.paramMap.get('id'));

    // في التطبيق الفعلي: استدعاء API لجلب الطلاب المسجلين في الدورة courseId
  }

  ngAfterViewInit(): void {
  setTimeout(() => {
    $('#studentsTable').DataTable({
      pageLength: 10,
      language: {
        url: 'https://cdn.datatables.net/plug-ins/1.10.25/i18n/Arabic.json'
      }
    });
  }, 100);
}
}
