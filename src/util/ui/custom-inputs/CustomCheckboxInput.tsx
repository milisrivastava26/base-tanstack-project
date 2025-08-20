import { Checkbox, Form } from "antd";

type Option = { label: string; value: string };
type Props = {
  name: string;
  label: string;
  rules?: any[];
  options?: Option[];
};

const CustomCheckboxInput: React.FC<Props> = ({ name, label, rules, options }) => (
  <div className="w-60">
    <label className="text-xs font-semibold text-[#8F8F8F]">
      {label} {rules?.[0]?.required && <span className="text-red-500">*</span>}
    </label>
    <Form.Item name={name} rules={rules} valuePropName="checked">
      <Checkbox.Group options={options} />
    </Form.Item>
  </div>
);

export default CustomCheckboxInput;
