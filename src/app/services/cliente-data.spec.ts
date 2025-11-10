import { TestBed } from '@angular/core/testing';

import { ClienteData } from './cliente-data';

describe('ClienteData', () => {
  let service: ClienteData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ClienteData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
