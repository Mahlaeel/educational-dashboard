import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InstituteService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(
    private http: HttpClient
  ) { }

  getStudents(token: any, tenantKey: string) {
    return this.http.get(this.apiUrl + '/students', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  addStudent(data: any, token: any, tenantKey: any) {
    return this.http.post(this.apiUrl + '/addStudent', data, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  deleteStudent(id: any, token: any, tenantKey: any) {
    return this.http.delete(this.apiUrl + `/deleteStudent/${id}`,  {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    });
  }

  getStudent(id: any, token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + `/student/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  getTeachers(token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + '/teachers', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  getTeacher(id: any, token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + `/teacher/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    });
  }

  getCourses(token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + '/courses', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    });
  }

  getOrders(token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + '/orders', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  getOrder(id: any, token: any, tenantKey: any) {
    return this.http.get(this.apiUrl + `/orders/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  updateOrder(id: any, token: any, tenantKey: any, data: any) {
    return this.http.put(this.apiUrl + `/updateOrder/${id}`, {data}, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

  deleteOrder(id: any, token: any, tenantKey: any) {
    return this.http.delete(this.apiUrl + `/deleteOrder/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'X-Tenant-Key': tenantKey
      }
    })
  }

}
