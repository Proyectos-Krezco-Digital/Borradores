import type React from 'react';

// --- Landing Page Types ---
export interface NavLink {
  name: string;
  href: string;
}

export interface Plan {
  name: string;
  price: number;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Benefit {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface Problem {
    icon: React.ReactNode;
    title: string;
    description: string;
}

// --- Dashboard Types ---
export interface DashboardNavLink {
  name: 'Panel General' | 'Consultorio o EPS' | 'Pacientes';
  icon: React.FC<{ className?: string }>;
}

export interface Stat {
    name: string;
    value: string;
    change?: string;
    changeType?: 'increase' | 'decrease';
    icon: React.FC<{ className?: string }>;
}

export interface Transcription {
    id: string;
    patientId: string;
    patient: string;
    date: string;
    status: 'Completado' | 'Procesando' | 'Error';
    avatar: string;
}

export interface Patient {
    id: string;
    name: string;
    lastVisit: string;
    totalTranscriptions: number;
    avatar: string;
    email: string;
    phone: string;
    dob: string;
    clinicalHistory: string;
    documentNumber: string;
    eps: string;
}

export interface Notification {
    id: string;
    text: string;
    time: string;
    read: boolean;
}

export interface User {
    name: string;
    email: string;
    avatar: string;
    profession: string;
    plan: 'Esencial' | 'Avanzado' | 'Premium';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Consultorio {
    id: string;
    name: string;
    address: string;
    phone: string;
    stats: {
        patients: number;
        transcriptions: number;
    }
}