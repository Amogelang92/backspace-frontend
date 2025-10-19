import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterModule} from '@angular/router';

import {CommonModule} from '@angular/common';
import {DashboardService} from '../../../../shared/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule,RouterModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './adminDashboard.component.html',
  styleUrl: './adminDashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {

  counts = {
    customers: 0,
    products: 0,
    orders: 0
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getCounts().subscribe({
      next: (data) => this.counts = data,
      error: (err) => console.error('Error loading counts', err)
    });
  }

}
