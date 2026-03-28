import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApodDetail } from './apod-detail';

describe('ApodDetail', () => {
  let component: ApodDetail;
  let fixture: ComponentFixture<ApodDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApodDetail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApodDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
