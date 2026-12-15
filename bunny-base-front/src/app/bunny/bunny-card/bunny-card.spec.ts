import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BunnyCard } from './bunny-card';

describe('BunnyCard', () => {
  let component: BunnyCard;
  let fixture: ComponentFixture<BunnyCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BunnyCard],
    }).compileComponents();

    fixture = TestBed.createComponent(BunnyCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
