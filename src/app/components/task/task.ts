import { Component, OnInit } from '@angular/core';
import { Task,TaskService } from '../../service/task';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-task',
  standalone: true,
  imports: [  CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class TaskComponent implements OnInit{
   tasks: Task[]=[];
    newTask: Task = {
    taskName: '',
    description: '',
    dueDate: '',
    done: false,
    priority: 'LOW'
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }
// loadTasks() {
//     this.taskService.getAllTasks().subscribe(data => {
//       this.tasks = data;
//     });
//   }
loadTasks() {
  this.taskService.getAllTasks().subscribe(data => {
    console.log("DATA:", data);
    console.log("TYPE:", typeof data);
    console.log("IS ARRAY:", Array.isArray(data));
    this.tasks = data;
  });
}
}
