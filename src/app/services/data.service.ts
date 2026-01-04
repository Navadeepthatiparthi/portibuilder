import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Testimonial } from '../models/testimonial.model';
import { PricingPlan } from '../models/pricing-plan.model';
import { Template } from '../models/template.model';

@Injectable({
    providedIn: 'root'
})
export class DataService {

    constructor() { }

    getTestimonials(): Observable<Testimonial[]> {
        const testimonials: Testimonial[] = [
            {
                name: 'Arjun Patel',
                role: 'Frontend Developer',
                company: 'Zomato',
                message: 'Built my portfolio in 18 minutes and got 3 interview calls within a week. The AI suggestions made my project descriptions so much better!',
                image: 'https://i.pravatar.cc/150?img=12',
                rating: 5
            },
            {
                name: 'Priya Sharma',
                role: 'Full-Stack Developer',
                company: 'Flipkart',
                message: 'The code export feature was a game-changer. I could customize everything and host it on my own domain. Recruiters were impressed!',
                image: 'https://i.pravatar.cc/150?img=45',
                rating: 5
            },
            {
                name: 'Rahul Kumar',
                role: 'Backend Developer',
                company: 'PayTM',
                message: 'As a final-year student, I had no idea how to showcase my projects. PortfolioCraft\'s templates and AI guidance were perfect!',
                image: 'https://i.pravatar.cc/150?img=33',
                rating: 5
            }
        ];
        return of(testimonials);
    }

    getPricingPlans(): Observable<PricingPlan[]> {
        const plans: PricingPlan[] = [
            {
                name: 'Free',
                price: 0,
                description: 'Perfect for getting started',
                features: [
                    { text: '1 portfolio', included: true },
                    { text: 'Basic templates', included: true },
                    { text: 'Code export', included: true },
                    { text: '5 AI prompts/month', included: true },
                    { text: 'PortfolioCraft branding', included: false }
                ],
                buttonText: 'Get Started Free',
                buttonClass: 'w-full px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-button hover:border-gray-400 transition-colors whitespace-nowrap'
            },
            {
                name: 'Pro',
                price: 499,
                period: '/month',
                description: 'For serious job seekers',
                isPopular: true,
                features: [
                    { text: 'Unlimited portfolios', included: true },
                    { text: 'Premium templates', included: true },
                    { text: 'Advanced code export', included: true },
                    { text: 'Unlimited AI prompts', included: true },
                    { text: 'Remove branding', included: true },
                    { text: 'Custom domain', included: true },
                    { text: 'Analytics dashboard', included: true }
                ],
                buttonText: 'Upgrade to Pro',
                buttonClass: 'w-full px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-button hover:bg-yellow-300 transition-colors whitespace-nowrap'
            }
        ];
        return of(plans);
    }

    getTemplates(): Observable<Template[]> {
        const templates: Template[] = [
            {
                title: 'Frontend Developer',
                description: 'Perfect for UI/UX focused roles with emphasis on visual projects and design skills',
                icon: 'ri-palette-line',
                iconBgColor: 'bg-blue-100',
                iconColor: 'text-blue-600',
                image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop'
            },
            {
                title: 'Backend Developer',
                description: 'Highlights system architecture, APIs, and technical problem-solving capabilities',
                icon: 'ri-server-line',
                iconBgColor: 'bg-green-100',
                iconColor: 'text-green-600',
                image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop'
            },
            {
                title: 'Full-Stack Developer',
                description: 'Balanced showcase of both frontend and backend skills with end-to-end projects',
                icon: 'ri-stack-line',
                iconBgColor: 'bg-purple-100',
                iconColor: 'text-purple-600',
                image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop'
            }
        ];
        return of(templates);
    }
}
