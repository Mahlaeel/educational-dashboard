import { Component, NgZone, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { InstituteService } from '../services/institute.service';


@Component({
  selector: 'app-home',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit {

  constructor(
    private instituteService: InstituteService,
    private zone: NgZone
  ) {
    //   const token: any = localStorage.getItem('token');
    //   const tenant: any = localStorage.getItem('tenant');
    // this.getStydents(token, tenant);
  }


  students: any[] = [];
  female = 0;
  male = 0;
  isLoading = true;



    stats = [
    { title: 'الطلاب', count: (this.female + this.male) , icon: 'bi-people' },
    { title: 'المعلمين', count: 80, icon: 'bi-person-badge' },
    { title: 'الدورات', count: 35, icon: 'bi-book' },
    { title: 'القاعات', count: 5, icon: 'bi-building' }
  ];

  teacherChart: ChartConfiguration<'bar'> = {
    type: 'bar',
    data: {
      labels: ['Science', 'Math', 'English', 'History'],
      datasets: [
        {
          label: 'Teachers per Department',
          data: [8, 10, 6, 4],
          backgroundColor: '#0d6efd'
        }
      ]
    },
    options: { responsive: true }
  };

  studentChart: any;
  studentCahrtType: any = 'pie';
  chartOption: any;

  classroomChart: ChartConfiguration<'line'> = {
    type: 'line',
    data: {
      labels: ['Class A', 'Class B', 'Class C', 'Class D'],
      datasets: [
        {
          label: 'Occupancy Rate %',
          data: [85, 78, 92, 88],
          borderColor: '#198754',
          fill: false,
          tension: 0.3
        }
      ]
    },
    options: { responsive: true }
  };
  profitChart: ChartConfiguration<'bar'> = {
  type: 'bar',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Profit (USD)',
        data: [12000, 15000, 10000, 18000, 16000],
        backgroundColor: '#0d6efd'
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true }
    }
  }
};

ngOnInit(): void {
  const token: any = localStorage.getItem('token');
  const tenant: any = localStorage.getItem('tenant');
  this.getStydents(token, tenant);
  // this.genderCount();
  // this.loadChartdata();

  // console.log(this.students)
}

  getStydents(token: string, tenant: string) {
    this.isLoading = true;
      this.instituteService.getStudents(token, JSON.parse(tenant).key).subscribe({
        next: (res: any) => {
          this.students = res.students
            this.genderCount();
            this.isLoading = false
          console.log(this.students)
        },
        error: err => console.log(err)
      })
  }

  genderCount() {
    this.male = this.students.filter(s => s?.gender === 'male').length
    this.female = this.students.filter(s => s?.gender === 'female').length
    if(this.stats[0].title === 'الطلاب') {
      this.stats[0].count = this.male + this.female
    }
    // this.zone.run(() => {
    //   this.studentChart.data.datasets[0].data = [this.male, this.female];
    // })
    this.studentChart = {
      labels: ['ذكور', 'اناث'],
      datasets: [{
        data: [this.male, this.female],
        label: 'عدد الطلاب',
        backgroundColor: ['#0d6efd', '#dc3545']
      }]
    };

    this.chartOption = {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        title: { display: true }
      }
    }
  }

  // loadChartdata() {
  //   this.studentChart.data.datasets[0].data = [this.male, this.female];
  // }
}
