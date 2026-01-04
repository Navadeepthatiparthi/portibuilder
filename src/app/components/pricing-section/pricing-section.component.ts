import { Component, OnInit } from '@angular/core';
import { PricingPlan } from '../../models/pricing-plan.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-pricing-section',
  templateUrl: './pricing-section.component.html',
  styleUrls: ['./pricing-section.component.scss']
})
export class PricingSectionComponent implements OnInit {
  pricingPlans: PricingPlan[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getPricingPlans().subscribe(plans => {
      this.pricingPlans = plans;
    });
  }
}
