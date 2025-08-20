import React from 'react'
import CustomForm from '../../util/ui/CustomForm'
import { manageCoursePlanSearchFields, manageCourseTableData } from '../../data/manageCoursePlan-data'
import useCoursePlanColumn from '../../columns/useCoursePlanColumn';
import { CustomTable } from '../../util/ui/custom-table/CustomTable';

const ManageCoursePlan:React.FC = () => {
    const columns = useCoursePlanColumn();
  return (
    <div>
        <CustomForm actionButtonLabel='Search' formInputs={manageCoursePlanSearchFields} title='Manage Course Plan (Subject)'/>
        <CustomTable data={manageCourseTableData} columns={columns} />
    </div>
  )
}

export default ManageCoursePlan