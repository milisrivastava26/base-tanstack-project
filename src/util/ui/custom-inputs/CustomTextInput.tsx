import { Input, Form } from "antd";

type Props = {
  name: string;
  label: string;
  placeholder?: string;
  rules?: any[];
  required?: boolean;
};

const CustomTextInput: React.FC<Props> = ({ name, label, placeholder, rules }) => (
  <div className="w-60">
    <label className="text-xs font-semibold text-[#8F8F8F]">
      {label} {rules?.[0]?.required && <span className="text-red-500">*</span>}
    </label>
    <Form.Item name={name} rules={rules}>
      <Input placeholder={placeholder} />
    </Form.Item>
  </div>
);

export default CustomTextInput;
