import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InstituteService } from 'src/app/services/institute.service';

@Component({
  selector: 'app-teacher',
  templateUrl: './teacher.component.html',
  styleUrls: ['./teacher.component.css']
})
export class TeacherComponent implements OnInit {

  teacherId!: number;

  teacher: any = {};

  isLoading = true;

  constructor(private route: ActivatedRoute,
    private instituteService: InstituteService
  ) {}

  ngOnInit(): void {
    this.teacherId = +this.route.snapshot.paramMap.get('id')!;
    const token = localStorage.getItem('token');
    const tenantKey = JSON.parse(localStorage.getItem('tenant') || '{}').key;
    this.isLoading = true;
    this.instituteService.getTeacher(this.teacherId, token, tenantKey).subscribe({
      next: (res: any) => {
        this.teacher = res.teacher
        this.isLoading = false;
        console.log(res.teacher)
      },
      error: err => {
        console.log(err)
        this.isLoading = false;
      }
    })
  }

}
