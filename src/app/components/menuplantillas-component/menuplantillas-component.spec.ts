import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuplantillasComponent } from './menuplantillas-component';

describe('MenuplantillasComponent', () => {
  let component: MenuplantillasComponent;
  let fixture: ComponentFixture<MenuplantillasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MenuplantillasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuplantillasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
