import { Injectable } from '@angular/core';
import { Census } from './census';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Crud {

  REST_API: string = 'http://localhost:8000/api';
  httpHeaders = new HttpHeaders().set('Content-Type', 'application/json');

  constructor(private httpClient: HttpClient) { }

  AddCensus(data: Census): Observable<any> {
    let API_URL = `${this.REST_API}/add-census`;
    return this.httpClient.post(API_URL, data).pipe(catchError(this.handleError));
  }

  GetCensusList(): Observable<any> {
    return this.httpClient.get(`${this.REST_API}`);
  }

  GetCensus(id: any): Observable<any> {
    let API_URL = `${this.REST_API}/get-census/${id}`;
    return this.httpClient.get(API_URL, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  UpdateCensus(id: any, data: Census): Observable<any> {
    let API_URL = `${this.REST_API}/update-census/${id}`;
    return this.httpClient.put(API_URL, data, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  DeleteCensus(id: any): Observable<any> {
    let API_URL = `${this.REST_API}/delete-census/${id}`;
    return this.httpClient.delete(API_URL, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  handleError(error: HttpErrorResponse) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.log(errorMessage);
    return throwError(errorMessage);
  }
}