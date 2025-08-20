import { Select, Form } from "antd";

type Option = { label: string; value: string };
type Props = {
  name: string;
  label: string;
  placeholder?: string;
  rules?: any[];
  options?: Option[];
};

const CustomSelectInput: React.FC<Props> = ({ name, label, placeholder, rules, options }) => (
  <div className="w-60">
    <label className="block text-xs font-semibold text-[#8F8F8F] mb-1">
      {label} {rules?.[0]?.required && <span className="text-red-500">*</span>}
    </label>
    <Form.Item name={name} rules={rules} className="mb-0">
      <Select
        placeholder={placeholder}
        className="w-full"
      >
        {options?.map(opt => (
          <Select.Option key={opt.value} value={opt.value}>
            {opt.label}
          </Select.Option>
        ))}
      </Select>
    </Form.Item>
  </div>
);

export default CustomSelectInput;
