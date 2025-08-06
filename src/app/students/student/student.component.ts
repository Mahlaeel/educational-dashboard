import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InstituteService } from 'src/app/services/institute.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {
  isLoading = true;
  student: any = {
  id: 1,
  name: 'أحمد خالد',
  email: 'ahmad@example.com',
  studentNumber: '202311001',
  level: 'الصف الثالث',
  section: 'الشعبة ب',
  status: 'منتظم',
  absences: 3,
  gpa: 3.7,
  profileImage: 'https://randomuser.me/api/portraits/men/32.jpg', // 👈 الصورة هنا
  guardian: {
    name: 'خالد إبراهيم',
    phone: '0501234567',
  },
  registeredAt: '2022-09-01',
};

  studentId!: number;

  constructor(private route: ActivatedRoute,
    private instituteService: InstituteService
  ) {}

  ngOnInit(): void {
    this.studentId = +this.route.snapshot.paramMap.get('id')!;
    const token = localStorage.getItem('token');
    const tenant = JSON.parse(localStorage.getItem('tenant') || '{}')
    this.instituteService.getStudent(this.studentId, token, tenant.key).subscribe({
      next: (res: any) => {
        console.log(res.student);
        this.isLoading = false;
      },
      error: err => {
        console.log(err)
      }
    })
  }
}
