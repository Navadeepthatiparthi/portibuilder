export interface PricingPlan {
    name: string;
    price: number;
    period?: string;
    description: string;
    features: PricingFeature[];
    isPopular?: boolean;
    buttonText: string;
    buttonClass: string;
}

export interface PricingFeature {
    text: string;
    included: boolean;
}
