import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Task{
  id?: number;
  taskName: string;
  description: string;
  dueDate: string;
  done: boolean;
  priority: string;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = 'http://localhost:8080/api/task';
  constructor(private http:HttpClient){}
  getAllTasks():Observable<Task[]>{
    return this.http.get<Task[]>(this.apiUrl);
  }
}
