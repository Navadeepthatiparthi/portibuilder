import { Component, OnInit } from '@angular/core';
import { Template } from '../../models/template.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-templates-section',
  templateUrl: './templates-section.component.html',
  styleUrls: ['./templates-section.component.scss']
})
export class TemplatesSectionComponent implements OnInit {
  templates: Template[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.dataService.getTemplates().subscribe(templates => {
      this.templates = templates;
    });
  }
}
