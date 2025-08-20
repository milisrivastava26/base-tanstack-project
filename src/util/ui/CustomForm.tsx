import React from "react";
import { Form, Row, Space, theme } from "antd";
import type { FormInput } from "../../types/form-type";
import CustomSelectInput from "./custom-inputs/CustomSelectInput";
import CustomCheckboxInput from "./custom-inputs/CustomCheckboxInput";
import CustomDateInput from "./custom-inputs/CustomDateInput";
import CustomTimeInput from "./custom-inputs/CustomTimeInput";
import CustomTextInput from "./custom-inputs/CustomTextInput";
import CustomButton from "./CustomButton";

type formProps = {
    formInputs: FormInput[];
    title: string;
    actionButtonLabel: string;
    onCreate?: () => void;
    icon?: React.ReactNode;
};

const CustomForm: React.FC<formProps> = ({ formInputs, title, actionButtonLabel, onCreate, icon }) => {
    const { token } = theme.useToken();
    const [form] = Form.useForm();

    const formStyle: React.CSSProperties = {
        maxWidth: "none",
        borderRadius: token.borderRadiusLG,
        padding: 24,
    };

    const onFinish = (values: any) => {
        console.log("Received values of form: ", values);
    };

    const renderField = (input: FormInput) => {
        switch (input.type) {
            case "select":
                return <CustomSelectInput {...input} />;
            case "checkbox":
                return <CustomCheckboxInput {...input} />;
            case "date":
                return <CustomDateInput {...input} />;
            case "time":
                return <CustomTimeInput {...input} />;
            default:
                return <CustomTextInput {...input} />;
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-xl border border-gray-100  p-4 mt-4 mb-4">
            <div className="flex justify-between items-center px-2.5">
                <h4 className="text-lg font-semibold">{title}</h4>
                {actionButtonLabel === "Search" && (
                    <CustomButton variant="outline" label="Create" onClick={onCreate} />
                )}
            </div>
            <Form form={form} name="advanced_search" style={formStyle} onFinish={onFinish}>
                <Row gutter={24} className="flex flex-col justify-start gap-6">
                    {formInputs.map((input, index) => (
                        <React.Fragment key={index}>{renderField(input)}</React.Fragment>
                    ))}
                </Row>
                <div style={{ textAlign: "right" }}>
                    <Space size="small">
                        <CustomButton
                            variant="outline"
                            label="Cancel"
                            onClick={() => form.resetFields()}
                        />
                        <CustomButton label={actionButtonLabel} icon={icon} />
                    </Space>
                </div>
            </Form>
        </div>
    );
};

export default CustomForm;
