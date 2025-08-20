export interface FormInput {
  label: string;
  name: string;
  type: string;
  rules: { required: boolean; message: string }[];
  placeholder: string;
  options?: { label: string; value: string }[];
}