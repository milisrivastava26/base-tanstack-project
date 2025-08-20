import type { manageCourseTableDataType } from "../types/manageCoursePlan-type";

export const manageCoursePlanSearchFields = [
  {
    label: "Course",
    name: "Course",
    type: "select",
    rules: [{ required: true, message: "Input something!" }],
    placeholder: "Select",
    options: [
      { label: "B-Tech", value: "B-Tech" },
      { label: "M-Tech", value: "M-Tech" },
      { label: "MCA", value: "MCA" },
      { label: "MBA", value: "MBA" },
    ],
  },
  {
    label: "Course Plan Title",
    name: "coursePlanTitle",
    type: "text",
    rules: [{ required: true, message: "Input something!" }],
    placeholder: "placeholder text",
  },
];

export const manageCourseTableData: manageCourseTableDataType[] = [
  { sNo: 1, subjectId: 101, course: "Mathematics", courseCode: 1001 },
  { sNo: 2, subjectId: 102, course: "Physics", courseCode: 1002 },
  { sNo: 3, subjectId: 103, course: "Chemistry", courseCode: 1003 },
  { sNo: 4, subjectId: 104, course: "Biology", courseCode: 1004 },
  { sNo: 5, subjectId: 105, course: "Computer Science", courseCode: 1005 },
  { sNo: 6, subjectId: 106, course: "English Literature", courseCode: 1006 },
  { sNo: 7, subjectId: 107, course: "History", courseCode: 1007 },
  { sNo: 8, subjectId: 108, course: "Geography", courseCode: 1008 },
  { sNo: 9, subjectId: 109, course: "Economics", courseCode: 1009 },
  { sNo: 10, subjectId: 110, course: "Political Science", courseCode: 1010 },
];
