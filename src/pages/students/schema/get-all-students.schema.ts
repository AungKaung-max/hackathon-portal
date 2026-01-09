import type { Student } from "@/pages/groups/schema/group-details.schema";

export type GetAllStudentsResponse = Student & {
  group: string;
  attendancePercentage: number;
};
