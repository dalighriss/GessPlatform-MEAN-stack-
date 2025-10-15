import { TestBed } from '@angular/core/testing';

import { LivreComptabiliterService } from './livre-comptabiliter.service';

describe('LivreComptabiliterService', () => {
  let service: LivreComptabiliterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LivreComptabiliterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
