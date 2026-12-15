import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BunnyGrid } from './bunny-grid';

describe('BunnyGrid', () => {
  let component: BunnyGrid;
  let fixture: ComponentFixture<BunnyGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BunnyGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(BunnyGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
