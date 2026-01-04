import { Component, OnDestroy } from '@angular/core';
import { ScrollService } from '../../services/scroll.service';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnDestroy {
    isMobileMenuOpen = false;
    userName: string | null = null;
    private subs: Subscription[] = [];

    constructor(private scrollService: ScrollService, private auth: AuthService) {
        this.subs.push(this.auth.user$.subscribe(user => {
            if (user) {
                this.userName = user.displayName || (user.email ? user.email.split('@')[0] : null);
            } else {
                this.userName = null;
            }
        }));
    }

    toggleMobileMenu(): void {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    scrollTo(elementId: string): void {
        this.scrollService.scrollToElement(elementId);
        this.isMobileMenuOpen = false;
    }

    openAuthModal(): void {
        this.auth.openModal();
    }

    async signOut(): Promise<void> {
        await this.auth.signOut();
    }

    ngOnDestroy(): void {
        this.subs.forEach(s => s.unsubscribe());
    }
}
