import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8000/api';

  constructor(
    private http: HttpClient
  ) { }

  login(credintials: {email: string, password: string, tenant_key: string}) {
    // const headers = new HttpHeaders({
    //   'X-Tenant-Key': tenantKey
    // });

    return this.http.post(this.apiUrl + '/login', credintials);
  }

  logout(token: any) {
    return this.http.post(this.apiUrl + '/logout', {}, {
      headers: {
        Authorization: `Berear ${token}`
      }
    })
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

}
