import { Button, Loader } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { Check, XIcon } from "lucide-react";
import { useRef } from "react";
import * as XLSX from "xlsx";

import type { RawStudent, UploadStudentsPayload } from "@/pages/students/schema/upload-students.schema";

import { useUploadStudentsByBatchMutation } from "@/pages/students/query";

export type RawStudentData = {
  FullName: string;
  Email: string;
  Phone: string;
  Status: string;
  Group: string;
};

function CsvUploader() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: uploadStudents, isPending } = useUploadStudentsByBatchMutation();

  const handleUpload = async (transformedPayload: UploadStudentsPayload[]) => {
    try {
      // 2. Use .unwrap() to catch errors in the 'catch' block
      const response = await uploadStudents(transformedPayload);

      // 3. Success Notification
      notifications.show({
        title: "Upload Successful",
        message: response.resMsg || "Students have been imported.",
        color: "teal",
        icon: <Check size={18} />,
        autoClose: 3000,
      });
    }
    catch (error: any) {
      // 4. Error Notification (Triggers on 400, 401, 500, etc.)
      notifications.show({
        title: "Upload Failed",
        message: error?.response.data.resMsg?.includes("duplicate") ? "Users already existed. Please check CSV file." : "Something went wrong during upload",
        color: "red",
        icon: <XIcon size={18} />,
        autoClose: 5000,
      });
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
      const rawData = XLSX.utils.sheet_to_json(worksheet);

      if (rawData.length === 0) {
        notifications.show({
          title: "Upload Failed",
          message: "CSV file is empty!",
          color: "red",
          icon: <XIcon size={18} />,
          autoClose: 5000,
        });
        return;
      }

      // 4. Transform the data (group by Group column)
      const grouped = (rawData as RawStudentData[]).reduce((acc, row) => {
        if (!row.Group)
          return acc;
        if (!acc[row.Group])
          acc[row.Group] = [];
        acc[row.Group].push({
          fullName: row.FullName?.trim(),
          email: row.Email,
          phoneNumber: String(row.Phone).startsWith("0") ? row.Phone : `0${row.Phone}`,
          status: row.Status,
        });
        return acc;
      }, {} as Record<string, RawStudent[]>);

      console.log("Grouped Data:", grouped);

      const transformed: UploadStudentsPayload[] = Object.entries(grouped).map(([groupName, students]) => ({
        groupName,
        students,
      }));

      await handleUpload(transformed);
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <>
      <input
        type="file"
        accept=".xlsx"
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
        {isPending
          ? <Loader color="gray.0" size="sm" />
          : "+ Upload CSV" }
      </Button>
    </>
  );
}

export default CsvUploader;
