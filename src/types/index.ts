export interface PageSection {
  id: string;
  label: string;
}

export interface FormData {
  email: string;
  name?: string;
}

export interface SubmitResponse {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}
