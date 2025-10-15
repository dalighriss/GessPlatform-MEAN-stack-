import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LivreComptabiliterService {
  private ajouterLivreComptabiliterUrl = 'http://localhost:5000/livreComptabilite/ajout';
  private getAllLivreComptabiliterUrl = 'http://localhost:5000/livreComptabilite/afficher';

  constructor( private http : HttpClient) { }

  addLivreComptabiliter(data: any) {
    return this.http.post(this.ajouterLivreComptabiliterUrl, data);
  }

  getAllLivreComptabiliter() {
    return this.http.get(this.getAllLivreComptabiliterUrl);
  }

}
