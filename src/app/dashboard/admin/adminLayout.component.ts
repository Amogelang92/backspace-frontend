import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterModule} from '@angular/router';
import {SidebarComponent} from '../../layout/sidebar/sidebar.component';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [FormsModule,SidebarComponent,RouterModule,
    ReactiveFormsModule,CommonModule],
  templateUrl: './adminLayout.component.html',
  styleUrl: './adminLayout.component.css'
})
export class AdminLayoutComponent {
  }
