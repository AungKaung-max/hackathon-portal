import { Avatar, Box, Button, Card, Center, Group, Loader, Table, Text, Title } from "@mantine/core";
import { useState } from "react";

import type { GetAllStudentsResponse } from "@/pages/students/schema/get-all-students.schema";

import CsvUploader from "@/components/csv-uploader";
import { StudentCreateModal } from "@/components/student-create-modal";
import { StudentDetailsModal } from "@/components/student-details-modal";
import { useGetAllStudents } from "@/pages/students/query";

function Students() {
  const { data, isPending } = useGetAllStudents();
  const [studentDetailsModalOpen, setStudentDetailsModalOpen] = useState(false);
  const [studentDetails, setStudentDetails] = useState<(GetAllStudentsResponse & { groupId: string }) | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const handleRowClick = (student: GetAllStudentsResponse) => {
    const studentWithGroupId = {
      ...student,
      groupId: student.group,
    };
    setStudentDetails(studentWithGroupId);
    setStudentDetailsModalOpen(true);
  };

  return (
    <Box>
      <Group justify="space-between" align="center" mb="lg">
        <Title order={2} fw={700} c="slate.9">
          Students
        </Title>

        <Group gap="xs">
          <Button onClick={() => setCreateModalOpen(true)} variant="light" color="indigo">
            + Create Student
          </Button>
          <CsvUploader type="students" />
        </Group>
      </Group>

      <StudentCreateModal opened={createModalOpen} onClose={() => setCreateModalOpen(false)} />
      <StudentDetailsModal onClose={() => setStudentDetailsModalOpen(false)} opened={studentDetailsModalOpen} student={studentDetails} />

      <Card p="xl" radius="md" withBorder>
        <Table highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Student</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th>Phone</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Group</Table.Th>
              <Table.Th>Attendances</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {
              isPending && (
                <Table.Tr>
                  <Table.Td colSpan={6}>
                    <Center style={{ flex: 1, minHeight: "20vh" }}>
                      <Loader color="indigo" size="xl" />
                    </Center>
                  </Table.Td>
                </Table.Tr>
              )
            }

            {data?.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={6}>
                  <Text
                    c="gray.5"
                    ta="center"
                    my="lg"
                    w="100%"
                  >
                    No Students Found!
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}
            {!isPending && data?.map(student => (
              <Table.Tr key={student.id} onClick={() => handleRowClick(student)}>
                <Table.Td>
                  <Group>
                    <Avatar src={student.base64} alt={student.imageName || student.id}>
                      {student.fullName.charAt(0)}
                    </Avatar>
                    {student.fullName}
                  </Group>
                </Table.Td>
                <Table.Td>{student.email}</Table.Td>
                <Table.Td>{student.phoneNumber}</Table.Td>
                <Table.Td>{student.status}</Table.Td>
                <Table.Td>{student.group}</Table.Td>
                <Table.Td align="center">
                  {student.attendancePercentage}
                  %
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Card>
    </Box>

  );
}

export default Students;
