import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-auth-modal',
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.scss']
})
export class AuthModalComponent implements OnInit, OnDestroy {
  isOpen = false;
  isSignup = false;
  email = '';
  password = '';
  username = '';
  error = '';

  private subs: Subscription[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.subs.push(this.auth.isModalOpen$.subscribe(v => this.isOpen = v));
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  close() {
    this.auth.closeModal();
    this.clear();
  }

  toggleToSignup() {
    this.isSignup = true;
    this.error = '';
  }

  toggleToSignin() {
    this.isSignup = false;
    this.error = '';
  }

  async submit() {
    this.error = '';
    try {
      if (this.isSignup) {
        if (this.username.trim().length < 3) {
          this.error = 'Username must be at least 3 characters long';
          return;
        }
        if (this.password.length < 6) {
          this.error = 'Password must be at least 6 characters long';
          return;
        }
        await this.auth.signUp(this.email, this.password, this.username);
      } else {
        await this.auth.signIn(this.email, this.password);
      }
      this.close();
    } catch (e: any) {
      this.error = e?.message || 'Authentication failed';
    }
  }

  private clear() {
    this.email = '';
    this.password = '';
    this.username = '';
    this.error = '';
    this.isSignup = false;
  }
}
