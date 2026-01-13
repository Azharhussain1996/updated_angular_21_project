
    import { TestBed, ComponentFixture } from '@angular/core/testing';
    import { Manage-equipmentComponent } from './manage-equipment.component';

    describe('Manage-equipmentComponent', () => {
      let component: Manage-equipmentComponent;
      let fixture: ComponentFixture<Manage-equipmentComponent>;

      beforeEach(() => {
        TestBed.configureTestingModule({
          declarations: [Manage-equipmentComponent]
        });
        fixture = TestBed.createComponent(Manage-equipmentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
      });

      it('should create', () => {
        expect(component).toBeTruthy();
      });
    });
    