import { Component, OnInit } from '@angular/core';
import { BdmService } from '../bdm.service';
import { ClientRequirements } from 'src/app/Models/client-requirements';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-bdm-client-requirements',
  templateUrl: './bdm-client-requirements.component.html',
  styleUrls: ['./bdm-client-requirements.component.scss']
})
export class BdmClientRequirementsComponent implements OnInit {

  clientRequirements: ClientRequirements[] = [];

  // Form models
  newReq: ClientRequirements = new ClientRequirements();
  selectedReq: ClientRequirements = {} as ClientRequirements;

  // Pagination
  pageSize: number = 10;
  currentPage: number = 1;

  constructor(private bdmService: BdmService) {}

  ngOnInit(): void {
    this.loadClientRequirements();
  }

  loadClientRequirements(): void {
    this.bdmService.getAllRequirements().subscribe({
      next: (data: ClientRequirements[]) => {
        this.clientRequirements = data;
      },
      error: (err: any) => console.error('Error loading client requirements', err)
    });
  }

  // Submit new client requirement
  submitRequirement(): void {
    if (!this.newReq) return;

    this.bdmService.saveClientRequirements(this.newReq).subscribe({
      next: (savedReq: ClientRequirements) => {
        this.clientRequirements.unshift(savedReq);
        this.currentPage = 1;
        this.newReq = new ClientRequirements();
      },
      error: (err) => {
        console.error('Failed to save requirement:', err);
        alert('Failed to save client requirement. Please try again.');
      }
    });
  }

  // Edit handler (binds data and shows modal)
  editRequirement(req: ClientRequirements): void {
    this.selectedReq = { ...req }; // shallow clone to prevent mutation
    const modal = new bootstrap.Modal(document.getElementById('updateRequirementModal')!);
    modal.show();
  }

  updateRequirement(): void {
    this.bdmService.updateClientRequirement(this.selectedReq).subscribe({
      next: (updatedReq: ClientRequirements) => {
        const index = this.clientRequirements.findIndex(r => r.id === updatedReq.id);
        if (index !== -1) {
          this.clientRequirements[index] = updatedReq;
        }
        bootstrap.Modal.getInstance(document.getElementById('updateRequirementModal')!)?.hide();
      },
      error: (err) => {
        console.error('Error updating requirement:', err);
        alert('Failed to update requirement. Try again.');
      }
    });
  }

  // Delete handler (binds data and shows modal)
  deleteRequirement(req: ClientRequirements): void {
    this.selectedReq = req;
    const modal = new bootstrap.Modal(document.getElementById('deleteRequirementModal')!);
    modal.show();
  }

  confirmDelete(): void {
    const id = this.selectedReq.id;
    if (!id) return;

    this.bdmService.deleteClientRequirement(id).subscribe({
      next: () => {
        this.clientRequirements = this.clientRequirements.filter(r => r.id !== id);
        bootstrap.Modal.getInstance(document.getElementById('deleteRequirementModal')!)?.hide();
      },
      error: (err: any) => {
        console.error('Error deleting requirement:', err);
        alert('Failed to delete requirement. Try again.');
      }
    });
  }

  // Pagination
  get paginatedRequirements(): ClientRequirements[] {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.clientRequirements.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.clientRequirements.length / this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}
