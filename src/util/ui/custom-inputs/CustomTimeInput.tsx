import { TimePicker, Form } from "antd";

type Props = {
  name: string;
  label: string;
  rules?: any[];
};

const CustomTimeInput: React.FC<Props> = ({ name, label, rules }) => (
  <div className="w-60">
    <label className="text-xs font-semibold text-[#8F8F8F]">
      {label} {rules?.[0]?.required && <span className="text-red-500">*</span>}
    </label>
    <Form.Item name={name} rules={rules}>
      <TimePicker style={{ width: "100%" }} />
    </Form.Item>
  </div>
);

export default CustomTimeInput;
