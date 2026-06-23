import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentTsPage } from './component.ts.page';

describe('ComponentTsPage', () => {
  let component: ComponentTsPage;
  let fixture: ComponentFixture<ComponentTsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ComponentTsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
