
import { createColumnHelper } from '@tanstack/react-table';
import { Dropdown, Menu, Popconfirm } from 'antd';
import { useNavigate } from 'react-router-dom';
import { MoreOutlined } from "@ant-design/icons";
import type { manageCourseTableDataType } from '../types/manageCoursePlan-type';

const columnHelper = createColumnHelper<manageCourseTableDataType>();
const useCoursePlanColumn = () => {
    //   const { setGlobalValues } = useGlobalValueStore();
    const navigate = useNavigate();
    const handleManage = (id: number) => {
        // setGlobalValues({ selectedId: id });

        navigate(`/edit-course-plan/${id}`);
    };

    const handleDelete = (id: number) => {
        console.log("delete", id);
    };

    return [
        columnHelper.accessor("sNo", {
            header: () => "S.No.",
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor("subjectId", {
            header: () => "Course Id",
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor("course", {
            header: () => "Course",
            cell: (info) => (
                <div className="truncate w-64" title={info.getValue()}>
                    {info.getValue()}
                </div>
            ),
        }),
        columnHelper.accessor("courseCode", {
            header: () => "Course Code",
            cell: (info) => info.getValue(),
        }),

        columnHelper.display({
            id: "actions",
            header: () => "Actions",
            cell: ({ row }) => {
                const menu = (
                    <Menu
                        items={[
                            {
                                key: "edit",
                                label: "Edit",
                                onClick: () => handleManage?.(row.original.sNo), // Assuming sNo is unique identifier
                            },

                            {
                                key: "delete",
                                label: (
                                    <Popconfirm title="Are you sure you want to delete this?" onConfirm={() => handleDelete?.(row.original.sNo)} okText="Yes" cancelText="No">
                                        <span>Delete</span>
                                    </Popconfirm>
                                ),
                            },
                        ]}
                    />
                );
                return (
                    <Dropdown overlay={menu} trigger={["click"]}>
                        <MoreOutlined className="cursor-pointer text-lg" />
                    </Dropdown>
                );
            },
        }),
    ];
}

export default useCoursePlanColumn
