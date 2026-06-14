import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Crud } from '../../service/crud';

@Component({
  selector: 'app-add-census',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-census.html',
  styleUrls: ['./add-census.css']
})
export class AddCensusComponent implements OnInit {
  censusForm!: FormGroup;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private crudService: Crud
  ) {
    // This creates the form group your HTML is looking for
    this.censusForm = this.fb.group({
      address: [''],
      city: [''],
      state: [''],
      zip: [''],
      peopleCount: [''],
      year: [''],
      censusTaker: ['']
    });
  }

  ngOnInit(): void { }

  onSubmit(): void {
    this.crudService.AddCensus(this.censusForm.value).subscribe({
      next: () => {
        this.router.navigate(['/census-list']);
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }
}