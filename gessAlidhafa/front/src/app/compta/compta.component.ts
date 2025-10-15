import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LivreComptabiliter } from '../model/livre-comptabiliter';
import { FormsModule } from '@angular/forms';
import { LivreComptabiliterService } from '../services/livre-comptabiliter.service';
import { CommonModule, NgFor } from '@angular/common';


@Component({
  selector: 'app-compta',
  imports: [RouterLink , FormsModule  , CommonModule],
  templateUrl: './compta.component.html',
  styleUrl: './compta.component.css'
})
export class ComptaComponent {

  successMessage ?: string ;
  errorMessage ?: string ;

  dataLivreComptabiliter : LivreComptabiliter = {}
  allLivreComptabiliter : LivreComptabiliter[] = []

  print(){
    window.print();
  }

  constructor(private livreContabiliterServise : LivreComptabiliterService){
    this.getAllLivreComptabiliter();
  }

  getAllLivreComptabiliter(){
    this.livreContabiliterServise.getAllLivreComptabiliter().subscribe({
      next: (response) => {
        this.allLivreComptabiliter = response as LivreComptabiliter[];
        console.log(this.allLivreComptabiliter);
      },
      error: (error) => {
        console.error(error);
      }
    })
  }

  addlivreComptabiliter(){
    console.log(this.dataLivreComptabiliter);
    this.livreContabiliterServise.addLivreComptabiliter(this.dataLivreComptabiliter).subscribe({
      next: (response) => {
        this.successMessage = 'تم الإضافة  بنجاح.';
        console.log(response);
      },
      error: (error) => {
        this.errorMessage = 'حدث خطأ أثناء الإضافة.';
        console.error(error);
      }
    })
  }
  



}
