import { Component, OnInit } from '@angular/core';
import { Testimonial } from '../../models/testimonial.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-testimonials-section',
  templateUrl: './testimonials-section.component.html',
  styleUrls: ['./testimonials-section.component.scss']
})
export class TestimonialsSectionComponent implements OnInit {
  testimonials: Testimonial[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getTestimonials().subscribe(testimonials => {
      this.testimonials = testimonials;
    });
  }

  getStarArray(rating: number): number[] {
    return Array(rating).fill(0);
  }
}
