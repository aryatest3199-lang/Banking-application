import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  // ================= CREATE USER =================
  createUser(formValue: any, files: any): Observable<any> {
    const formData = new FormData();

    // ✅ Append normal fields
    Object.keys(formValue).forEach((key) => {
      if (key !== 'documents') {
        const value = formValue[key];

        if (typeof value === 'object' && value !== null) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      }
    });

    // ✅ Append files (CRITICAL FIX)
    Object.keys(files).forEach((key) => {
      if (files[key]) {
        formData.append(key, files[key]);
      }
    });

    // 🔍 DEBUG
    console.log('FORMDATA:');
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    return this.http.post(`${this.baseUrl}/register`, formData);
  }

  // ================= GET USERS =================
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  login(data: any) {
    console.log("data", data)
    return this.http.post(`${this.baseUrl}/login`, data);
  }
}
