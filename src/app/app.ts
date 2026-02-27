import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from './service/employee-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  employees: any[] = [];

  constructor(private empService: EmployeeService) {}

  ngOnInit() {
    this.empService.getEmployees().subscribe({
      next: (data) => {
        console.log("DATA:", data);
        this.employees = data;
      },
      error: (err) => {
        console.error("ERROR:", err);
      }
    });
  }
}