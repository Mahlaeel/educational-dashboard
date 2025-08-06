import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  token = localStorage.getItem('token')?.toString();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  institute: any = localStorage.getItem('tenant')

  name = JSON.parse(this.institute);

  logout() {
    this.authService.logout(this.token).subscribe((res: any) => {
      window.alert(res.message);
    })
    localStorage.clear();

    this.router.navigate(['login']);
  }
}
