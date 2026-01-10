import { Button, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useRef } from "react";
import * as XLSX from "xlsx";

import type { RawInstructor, UploadInstructorsPayload } from "@/pages/instructors/schema/upload-instructors.schema";
import type { RawStudent, UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { useUploadInstructorsByBatchMutation } from "@/pages/instructors/query";
import { useUploadStudentsByBatchMutation } from "@/pages/students/query";

export type RawStudentData = {
  FullName: string;
  Email: string;
  Phone: string;
  Status: string;
  Group: string;
};

export type RawInstructorData = {
  FullName: string;
  Position: string;
  Description: string;
  Phone: string;
  Group: string | null;
};

type UploadType = "students" | "instructors";

type CsvUploaderProps = {
  type: UploadType;
};

function CsvUploader({ type }: CsvUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: uploadStudents, isPending: isStudentPending } = useUploadStudentsByBatchMutation();
  const { mutateAsync: uploadInstructors, isPending: isInstructorPending } = useUploadInstructorsByBatchMutation();

  const isPending = type === "students" ? isStudentPending : isInstructorPending;

  const handleUpload = async (transformedPayload: UploadStudentsPayload[] | UploadInstructorsPayload) => {
    try {
      if (type === "students") {
        await uploadStudents(transformedPayload as UploadStudentsPayload[]);
      }
      else {
        await uploadInstructors(transformedPayload as UploadInstructorsPayload);
      }
    }
    catch {
      // Error notifications are handled by the mutation hooks
      console.error("Upload error occurred");
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file)
      return;

    const reader = new FileReader();

    reader.onload = async (e) => {
      const data = e.target?.result;

      // 1. Read the workbook
      const workbook = XLSX.read(data, { type: "binary" });

      // 2. Grab the first sheet
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // 3. Convert to JSON
      const rawData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
      console.log("Raw Data:", rawData);

      if (rawData.length === 0) {
        notifications.show({
          title: "Upload Failed",
          message: "CSV file is empty!",
          color: "red",
          autoClose: 5000,
        });
        return;
      }

      try {
        if (type === "students") {
          // 4a. Transform student data (group by Group column)
          const grouped = (rawData as RawStudentData[]).reduce(
            (acc, row) => {
              if (!row.Group)
                return acc;
              if (!acc[row.Group])
                acc[row.Group] = [];
              acc[row.Group].push({
                fullName: row.FullName?.trim(),
                email: row.Email,
                phoneNumber: String(row.Phone).startsWith("0") ? row.Phone : `0${row.Phone}`,
                status: row.Status,
              } as RawStudent);
              return acc;
            },
            {} as Record<string, RawStudent[]>,
          );

          const transformed: UploadStudentsPayload[] = Object.entries(grouped).map(([groupName, students]) => ({
            groupName,
            students,
          }));

          await handleUpload(transformed);
        }
        else {
          /// 4b. No transformation/grouping for instructors
          // We map the raw CSV rows directly to the expected RawInstructor format
          const instructors: RawInstructor[] = (rawData as RawInstructorData[]).map(row => ({
            fullName: row.FullName?.trim(),
            position: row.Position,
            description: row.Description,
            phoneNumber: String(row.Phone).startsWith("0") ? row.Phone : `0${row.Phone}`,
            // We keep the group as a simple property if needed, but don't nest the data
            groupName: row.Group || null,
          }));

          // Send the flat list directly to your handler
          await handleUpload(instructors);
        }
      }
      catch {
        notifications.show({
          title: "Upload Failed",
          message: "Error processing CSV file. Please check the format.",
          color: "red",
          autoClose: 5000,
        });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <>
      <input
        type="file"
        accept=".csv"
        style={{ display: "none" }}
        ref={fileInputRef}
        onChange={handleFileUpload}
      />

      <Button
        disabled={isPending}
        style={{ width: "130px" }}
        variant="filled"
        onClick={handleButtonClick}
      >
        {isPending ? <Loader color="gray.0" size="sm" /> : "+ Upload CSV"}
      </Button>
    </>
  );
}

export default CsvUploader;
