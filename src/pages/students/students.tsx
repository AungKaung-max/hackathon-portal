import { Avatar, Box, Button, Card, Center, Group, Loader, SimpleGrid, Stack, Table, Text, Title } from "@mantine/core";

// Example student data
const students = [
  {
    id: "1",
    fullName: "Aung Chan Sint",
    email: "aungchan@example.com",
    phoneNumber: "09794822870",
    status: "studying",
    base64: null,
    imageName: null,
    group: "Group A",
    attendancePercentage: 70,
  },
  {
    id: "2",
    fullName: "Toe Toe",
    email: "toe@example.com",
    phoneNumber: "09503370329",
    status: "studying",
    base64: null,
    imageName: null,
    group: "Group B",
    attendancePercentage: 85,
  },
];

function Students() {
  return (
    <Box>
      <Group justify="space-between" align="center" mb="lg">
        <Title order={2} fw={700} c="slate.9">
          Students
        </Title>

        <Button variant="filled">
          + Add Student
        </Button>
      </Group>

      <Card p="xl" radius="md" withBorder>
        <Title order={2} mb="lg">Students List</Title>
        <Table>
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
            {students.map(student => (
              <Table.Tr key={student.id}>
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
