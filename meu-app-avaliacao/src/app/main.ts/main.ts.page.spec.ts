import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainTsPage } from './main.ts.page';

describe('MainTsPage', () => {
  let component: MainTsPage;
  let fixture: ComponentFixture<MainTsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MainTsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
