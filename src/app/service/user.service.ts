import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpEvent, HttpResponse } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { User } from '../model/user';
import { JwtHelperService } from '@auth0/angular-jwt';
import { CustomHttpResponse } from '../model/custom-http-response';


@Injectable({providedIn: 'root'})
export class UserService {
  private host = environment.apiUrl;

  constructor(private http: HttpClient) {}

  public getUsers(): Observable<User[] | HttpErrorResponse> {
    return this.http.get<User[]>('${this.host}/user/list');
  }
  public addUser(fromData: FormData): Observable<User | HttpErrorResponse>{
    return this.http.post<User>('${this.host}/user/add',fromData);
  }
  public updateUser(fromData: FormData): Observable<User | HttpErrorResponse> {
    return this.http.post<User>('${this.host}/user/update',fromData);
  }
  public resetPassword(email: string): Observable<CustomHttpResponse | HttpErrorResponse> {
    return this.http.get<CustomHttpResponse>('${this.host}/user/resetpassword/${email}');
  }
  public updateProfileImage(fromData: FormData): Observable<HttpEvent<User> | HttpErrorResponse> {
    return this.http.post<User>('${this.host}/user/updateProfileImage',fromData,{reportProgress:true,
                 observe: 'events'
    });
  }
   public deleteUser(userId: number): Observable<CustomHttpResponse| HttpErrorResponse>{
    return this.http.delete<CustomHttpResponse>('${this.host}/user/delete/${userId}');
  }
   public addUsersToLocalCache(users: User[]): void {
    localStorage.setItem('users', JSON.stringify(users));
  }
  public getUsersFromLocalCache():User[] {
    if (localStorage.getItem('users')){
      return JSON.parse(localStorage.getItem('users'));
    }
    return null;
  }
  public createUserFormData(loggedInUsername: string, user: User, profileImage: File): FormData {
  const formData = new FormData();

  formData.append('currentUsername', loggedInUsername);
  formData.append('firstName', user.firstName);
  formData.append('lastName', user.lastName);
  formData.append('username', user.username);
  formData.append('email', user.email);
  formData.append('role', user.role);
  formData.append('profileImage', profileImage);
  formData.append('isActive', JSON.stringify(user.active));
  formData.append('isNonLocked', JSON.stringify(user.notLocked));

  return formData;
}

}
