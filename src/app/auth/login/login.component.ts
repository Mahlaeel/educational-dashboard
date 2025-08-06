import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, 
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      tenantKey: ['', Validators.required]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.loginForm.invalid) return;
    const credintials = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password,
      tenant_key: this.loginForm.value.tenantKey
    }

    // const tenantKey = this.loginForm.value.tenantKey
    this.authService.login(credintials).subscribe({
      next: (res: any) => {
        console.log(res);
        localStorage.setItem('tenant', JSON.stringify(res.tenant));
        localStorage.setItem('user', JSON.stringify(res.user));
        localStorage.setItem('token', res.token);

        if(res.user.user_type === 'intitute'){
        this.router.navigate(['/home']);
        }
        if(res.user.user_type === 'teacher'){
          this.router.navigate(['/attendance']);
        }
      },
      error: err => {
        window.alert(err.error.message);
        console.log(err)
      }
    })
  }

}
