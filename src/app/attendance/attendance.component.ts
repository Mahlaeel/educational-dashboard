import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.component.html',
  styleUrls: ['./attendance.component.css']
})
export class AttendanceComponent implements OnInit {
  

  currentUser: any = null;
   lectures = [
    { id: 1, course_name: 'Angular Basics', date: '2025-07-15' },
    { id: 2, course_name: 'Laravel Fundamentals', date: '2025-07-16' },
    { id: 3, course_name: 'Database Design', date: '2025-07-17' }
  ];

   students: any[] = [];
  selectedLectureId: number | null = null;

  attendance: { [studentId: number]: { status: string, note?: string } } = {};

  constructor(private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.currentUser = JSON.parse(userData);
    }

    // تحميل المحاضرات هنا
  }

  loadStudents() {
    // تحميل الطلاب بناءً على selectedLectureId
    // وتهيئة attendance
  }

  submitAttendance() {
    // حفظ الحضور
  }

  logout() {
     const token = localStorage.getItem('token');
      this.authService.logout(token).subscribe({
      next: () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('tenant');
        this.router.navigate(['/login']);
      },
      error: err => {
        console.error('Logout failed', err);
        // حتى لو صار خطأ بالخروج من الباك اند بنمسح التوكن كـ fallback
        localStorage.clear();
        this.router.navigate(['/login']);
      }
    });
  }

}
