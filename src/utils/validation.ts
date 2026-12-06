export type AttendanceChoice = '' | 'yes' | 'no';

export interface RsvpFormValues {
  name: string;
  phone: string;
  attendance: AttendanceChoice;
  message: string;
}

export interface RsvpValidationErrors {
  name?: string;
  phone?: string;
  attendance?: string;
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function validateRsvpForm(values: RsvpFormValues): RsvpValidationErrors {
  const errors: RsvpValidationErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (values.attendance !== 'yes' && values.attendance !== 'no') {
    errors.attendance = 'Please select whether you will be attending.';
  }

  return errors;
}
