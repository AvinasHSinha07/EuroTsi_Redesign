import React from 'react';

export interface NavLink {
    name: string;
    href: string;
}

export interface Service {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface Testimonial {
    quote: string;
    author: string;
    role: string;
    company: string;
}

export interface FAQItem {
    question: string;
    answer: string;
}

export interface FeatureTab {
    id: string;
    label: string;
    content: {
        title: string;
        description: string;
        features: string[];
        image: string;
    };
}