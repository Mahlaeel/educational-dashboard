import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-course',
  templateUrl: './course.component.html',
  styleUrls: ['./course.component.css']
})
export class CourseComponent implements OnInit {

  courseId!: number;

  course = {
    id: 1,
    title: 'الرياضيات المتقدمة',
    teacher: 'د. أحمد الزهراني',
    description: `تهدف هذه الدورة إلى تطوير المهارات المتقدمة في الرياضيات وشرح مفصل للمواضيع المعقدة في الجبر والهندسة والتفاضل والتكامل.`,
    duration: '10 أسابيع',
    students: 80,
    targetGroup: 'طلاب المرحلة الثانوية',
    startDate: '2025-07-01',
    image: 'https://images.unsplash.com/photo-1581092334513-21931c3a235b',
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.courseId = +this.route.snapshot.paramMap.get('id')!;
    // يمكن لاحقًا تحميل الدورة من API
  }
  
}
