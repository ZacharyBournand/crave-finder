import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { ConfirmationPopupMessageComponent } from './confirmation-popup-message.component';

describe('ConfirmationPopupMessageComponent', () => {
  let component: ConfirmationPopupMessageComponent;
  let fixture: ComponentFixture<ConfirmationPopupMessageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, RouterTestingModule, MatDialogModule ],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { message: '' } },
        { provide: MatDialogRef, useValue: { close: () => {} } }
      ],
      declarations: [ConfirmationPopupMessageComponent]
    });
    fixture = TestBed.createComponent(ConfirmationPopupMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
