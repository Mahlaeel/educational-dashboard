import { AfterViewInit, Component } from '@angular/core';
import * as $ from 'jquery';
import 'datatables.net';
import 'datatables.net-bs5';

@Component({
  selector: 'app-classroom',
  templateUrl: './classroom.component.html',
  styleUrls: ['./classroom.component.css']
})
export class ClassroomComponent implements AfterViewInit {

classrooms = [
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  {
    id: 1,
    name: 'قاعة A101',
    capacity: 40,
    lecturesCount: 5,
    schedule: [
      { day: 'الأحد', time: '10:00 - 12:00', status: 'مشغولة' },
      { day: 'الإثنين', time: '12:00 - 14:00', status: 'متاحة' },
    ]
  },
  // قاعات أخرى...
];

  newClassroom = { name: '', capacity: 0 };

  ngAfterViewInit(): void {
    setTimeout(() => {
      $('#classroomsTable').DataTable({
        pageLength: 5,
        language: { url: 'https://cdn.datatables.net/plug-ins/1.10.25/i18n/Arabic.json' }
      });
    }, 200);
  }

  addClassroom() {
    // const id = this.classrooms.length + 1;
    // this.classrooms.push({
    //   id,
    //   name: this.newClassroom.name,
    //   capacity: this.newClassroom.capacity,
    //   lecturesCount: 0
    // });
    this.newClassroom = { name: '', capacity: 0 };
    ($('#addClassroomModal') as any).modal('hide');
  }

  deleteClassroom(index: number) {
    this.classrooms.splice(index, 1);
  }

selectedSchedule: any[] = [];
selectedRoomName = '';

showSchedule(classroom: any) {
  this.selectedSchedule = classroom.schedule;
  this.selectedRoomName = classroom.name;
  ($('#scheduleModal') as any).modal('show');
}

}
