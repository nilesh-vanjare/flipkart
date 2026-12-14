import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EcomService {

  BaseUrl = `http://localhost:3000/ecomerce`; 

 

  constructor(private http : HttpClient) { }

   
  getAllEcom():Observable<any>{
    return this.http.get<any>(this.BaseUrl)

  }


  // getAllEcom(): Observable<any>{
  //   return this.http.get<any>(this.BaseUrl)
  // }

}
