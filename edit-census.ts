import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { Crud } from '../../service/crud';

@Component({
  selector: 'app-edit-census',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-census.html',
  styleUrls: ['./edit-census.css']
})
export class EditCensusComponent implements OnInit {
  censusForm: FormGroup;
  id: any;

  constructor(
    public formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private crudService: Crud
  ) {
    this.censusForm = this.formBuilder.group({
      street: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      numberOfPeople: [''],
      year: [''],
      censusTaker: ['']
    });
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.crudService.GetCensus(this.id).subscribe((res: any) => {
      this.censusForm.patchValue({
        street: res.street,
        city: res.city,
        state: res.state,
        zipCode: res.zipCode,
        numberOfPeople: res.numberOfPeople,
        year: res.year,
        censusTaker: res.censusTaker
      });
    });
  }

  onSubmit(): any {
    this.crudService.UpdateCensus(this.id, this.censusForm.value)
      .subscribe({
        next: () => this.router.navigateByUrl('/census-list'),
      error: (err: any) => console.log(err)
      });
  }
}