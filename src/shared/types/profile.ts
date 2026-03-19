export interface Profile {
  id: string;
  groupId: string | null;
  billingFirstName: string;
  billingLastName: string;
  billingEmail: string;
  billingPhone: string | null;
  billingAddress1: string;
  billingAddress2: string | null;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry: string;
  shippingSameAsBilling: boolean;
  shippingFirstName: string | null;
  shippingLastName: string | null;
  shippingAddress1: string | null;
  shippingAddress2: string | null;
  shippingCity: string | null;
  shippingState: string | null;
  shippingZip: string | null;
  shippingCountry: string | null;
  cardNumber: string; // encrypted at rest
  cardExpMonth: string;
  cardExpYear: string;
  cardCvv: string; // encrypted at rest
  cardholderName: string;
  cardBrand: CardBrand | null;
  onlyCheckoutOnce: boolean;
  tags: string[];
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  lastUsedAt: string | null;
}

export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover';

export interface ProfileGroup {
  id: string;
  name: string;
  color: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileInput {
  groupId?: string | null;
  billingFirstName: string;
  billingLastName: string;
  billingEmail: string;
  billingPhone?: string | null;
  billingAddress1: string;
  billingAddress2?: string | null;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry?: string;
  shippingSameAsBilling?: boolean;
  shippingFirstName?: string | null;
  shippingLastName?: string | null;
  shippingAddress1?: string | null;
  shippingAddress2?: string | null;
  shippingCity?: string | null;
  shippingState?: string | null;
  shippingZip?: string | null;
  shippingCountry?: string | null;
  cardNumber: string;
  cardExpMonth: string;
  cardExpYear: string;
  cardCvv: string;
  cardholderName: string;
  onlyCheckoutOnce?: boolean;
  tags?: string[];
  notes?: string | null;
}

export interface ProfileGroupInput {
  name: string;
  color?: string;
}

export interface GenerateProfilesOptions {
  count: number;
  groupId?: string;
  region: 'US' | 'UK' | 'CA' | 'AU';
  emailDomain: string;
  emailPattern: 'first.last' | 'firstlast' | 'flast' | 'firstl' | 'random';
  generateFields: {
    firstName: boolean;
    lastName: boolean;
    email: boolean;
    phone: boolean;
    address: boolean;
  };
}
