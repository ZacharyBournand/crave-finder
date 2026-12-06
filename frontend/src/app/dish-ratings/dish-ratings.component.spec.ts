import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { DishRatingsComponent } from './dish-ratings.component';

describe('DishRatingsComponent', () => {
  let component: DishRatingsComponent;
  let fixture: ComponentFixture<DishRatingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, RouterTestingModule ],
      declarations: [ DishRatingsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DishRatingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
