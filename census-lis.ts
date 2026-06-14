import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Crud } from '../../service/crud';

@Component({
  selector: 'app-census-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './census-lis.html',
  styleUrls: ['./census-lis.css']
})
export class CensusListComponent implements OnInit {

  CensusRecords: any = [];

  constructor(private crudService: Crud) { }

  ngOnInit(): void {
    this.crudService.GetCensusList().subscribe((res: any) => {
      this.CensusRecords = res;
    });
  }

  onDelete(id: any): any {
    if (confirm("Are you sure you want to delete this census record?")) {
      this.crudService.DeleteCensus(id).subscribe(() => {
        location.reload();
      });
    }
  }
}