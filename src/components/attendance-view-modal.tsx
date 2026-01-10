import {
  Avatar,
  Badge,
  Button,
  Group,
  Modal,
  Paper,
  Skeleton,
  Stack,
  Table,
  Text,
} from "@mantine/core";
import { CheckCircle, Download, UserCheck, XCircle } from "lucide-react";
import { exportAttendanceToExcel } from "@/utils/excelExport";
import { useEffect, useState } from "react";

import { useAttendSession } from "@/pages/sessions/query";

export type StudentAttendance = {
  attendanceStatus: string;
  email: string;
  fullName: string;
  group: string;
  id: string;
  imageName: string | null;
  phoneNumber: string;
  status: string;
};

export type AttendanceData = {
  category: string;
  date: string;
  deliveryType: string;
  duration: number;
  endTime: string;
  id: string;
  moduleLevel: string;
  name: string;
  startTime: string;
  students: StudentAttendance[];
  team: string;
};

function AttendanceViewModal({
  opened,
  onClose,
  sessionId,

}: {
  opened: boolean;
  onClose: () => void;
  sessionId: string | null;

}) {
  const [attendanceData, setAttendanceData] = useState<AttendanceData | null>(null);
  const { mutateAsync: attend, isPending } = useAttendSession();

  useEffect(() => {
    if (sessionId && opened) {
      attend(sessionId).then((result) => {
        setAttendanceData(result as AttendanceData);
      });
    }
  }, [sessionId, opened, attend]);

  const data = attendanceData;
  const students = data?.students || [];
  const presentCount = students.filter(s => s.attendanceStatus === "present").length;
  const absentCount = students.filter(s => s.attendanceStatus === "absent").length;


    const handleExportExcel = () => {
    if (data) {
      exportAttendanceToExcel(data);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={(
        <Group>
          <UserCheck size={20} />
          <Text fw={600}>Attendance List</Text>
        </Group>
      )}
      size="xl"
      radius="md"
    >
      <Stack gap="md">
        <Group justify="space-between">
          <Group>
            {isPending
              ? (
                  <>
                    <Skeleton height={24} width={80} />
                    <Skeleton height={24} width={80} />
                  </>
                )
              : (
                  <>
                    <Badge
                      color="green"
                      variant="light"
                      leftSection={<CheckCircle size={12} />}
                    >
                      Present:
                      {" "}
                      {presentCount}
                    </Badge>
                    <Badge
                      color="red"
                      variant="light"
                      leftSection={<XCircle size={12} />}
                    >
                      Absent:
                      {" "}
                      {absentCount}
                    </Badge>
                  </>
                )}
          </Group>
          <Button
            leftSection={<Download size={16} />}
            variant="outline"
            size="sm"
            onClick={handleExportExcel}
          >
            Export
          </Button>
        </Group>

        <Paper withBorder radius="md">
          <Table verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Student</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Phone</Table.Th>
                <Table.Th>Status</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {isPending
                ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <Table.Tr key={index}>
                        <Table.Td>
                          <Group gap="sm">
                            <Skeleton circle height={32} />
                            <Skeleton height={16} width={120} />
                          </Group>
                        </Table.Td>
                        <Table.Td><Skeleton height={16} width={200} /></Table.Td>
                        <Table.Td><Skeleton height={16} width={120} /></Table.Td>
                        <Table.Td><Skeleton height={24} width={80} /></Table.Td>
                      </Table.Tr>
                    ))
                  )
                : (
                    students.map(student => (
                      <Table.Tr key={student.id}>
                        <Table.Td>
                          <Group gap="sm">
                            <Avatar size="sm" radius="xl">
                              {student.fullName.charAt(0).toUpperCase()}
                            </Avatar>
                            <Text fw={500}>{student.fullName}</Text>
                          </Group>
                        </Table.Td>
                        <Table.Td>{student.email}</Table.Td>
                        <Table.Td>{student.phoneNumber}</Table.Td>
                        <Table.Td>
                          <Badge
                            color={student.attendanceStatus === "present" ? "green" : "red"}
                            variant="light"
                            leftSection={student.attendanceStatus === "present" ? <CheckCircle size={12} /> : <XCircle size={12} />}
                          >
                            {student.attendanceStatus}
                          </Badge>
                        </Table.Td>
                      </Table.Tr>
                    ))
                  )}
            </Table.Tbody>
          </Table>
        </Paper>

        <Group justify="flex-end">
          <Button variant="filled" onClick={() => attend(sessionId!)} disabled={isPending}>
            Refresh
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}

export default AttendanceViewModal;
