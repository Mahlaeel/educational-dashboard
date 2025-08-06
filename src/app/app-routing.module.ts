import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StudentsComponent } from './students/students.component';
import { StudentComponent } from './students/student/student.component';
import { TeachersComponent } from './teachers/teachers.component';
import { TeacherComponent } from './teachers/teacher/teacher.component';
import { CoursesComponent } from './courses/courses.component';
import { CourseComponent } from './courses/course/course.component';
import { ProfileComponent } from './profile/profile.component';
import { CourseStudentsComponent } from './courses/course-students/course-students.component';
import { RequestsComponent } from './requests/requests.component';
import { ClassroomComponent } from './classroom/classroom.component';
import { authGuard } from './guards/auth.guard';
import { AttendanceComponent } from './attendance/attendance.component';
import { userTypeGuard } from './guards/user_type.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: DashboardComponent, canActivate: [authGuard, userTypeGuard]},
  { path: 'students', component: StudentsComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'student/:id', component: StudentComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'teachers', component: TeachersComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'teacher/:id', component: TeacherComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'courses', component: CoursesComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'course/:id', component: CourseComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'course/:id/students', component: CourseStudentsComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'requests', component: RequestsComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'classroom', component: ClassroomComponent, canActivate: [authGuard, userTypeGuard] },
  { path: 'attendance', component: AttendanceComponent, canActivate: [authGuard, userTypeGuard] },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
