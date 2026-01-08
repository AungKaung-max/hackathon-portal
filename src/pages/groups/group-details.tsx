import { Avatar, Badge, Box, Button, Card, Center, Container, Group, Loader, Paper, SimpleGrid, Stack, Table, Text, Title } from "@mantine/core";
import { ArrowLeft, GraduationCap, Mail, Phone, Users } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { useGetGroupById } from "./query";

// Types based on your JSON

function GroupDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, isPending } = useGetGroupById(id!);

  return (
    <Container size="md" py="xl">
      <Button
        variant="transparent"
        mb="md"
        mr="lg"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={20} style={{ marginRight: ".5rem" }} />
        Back
      </Button>

      {isPending && (
        <Center style={{ flex: 1, minHeight: "60vh" }}>
          <Loader color="indigo" size="xl" />
        </Center>
      )}

      {!isPending && data
        && (
          <>
            <Paper
              withBorder
              p="xl"
              radius="md"
              mb="lg"
              bg="indigo.0"
            >
              <Group justify="space-between">
                <Stack gap={4}>
                  <Title order={1} c="indigo.9">{data.name}</Title>
                  <Group gap="xs">
                    <Users size={16} color="gray" />
                    <Text c="dimmed" size="sm">
                      {data.students.length}
                      {" "}
                      Students enrolled
                    </Text>
                  </Group>
                </Stack>
                <Badge size="xl" variant="filled" color="indigo">Active</Badge>
              </Group>
            </Paper>

            <SimpleGrid cols={{ sm: 1 }} mb="lg">
              {/* 2. Teacher Info Section */}
              <Card
                withBorder
                radius="md"
                p="lg"
                mb="lg"
              >
                <Group mb="lg" justify="space-between">
                  <Group gap="xs">
                    <GraduationCap size={20} color="var(--mantine-color-indigo-filled)" />
                    <Text fw={700} size="lg">Instructors</Text>
                  </Group>
                  <Badge variant="dot">
                    {data.teachers.length}
                    {" "}
                    Assigned
                  </Badge>
                </Group>

                {data.teachers.length === 0 && <Text m="sm" c="gray.5" ta="center">No Instructors Added Yet!</Text>}

                <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xl">

                  {data.teachers.map(teacher => (
                    <Group key={teacher.id} align="flex-start" wrap="nowrap">
                      <Avatar
                        size="xl"
                        radius="md"
                        src={teacher.base64}
                        color="indigo"
                        variant="light"
                        alt={teacher.imageName || teacher.id}
                      >
                        {teacher.fullName.charAt(0)}
                      </Avatar>

                      <Stack gap={2}>
                        <Text fw={600} size="md" lh={1.2}>{teacher.fullName}</Text>
                        <Text
                          size="xs"
                          c="indigo.7"
                          fw={700}
                          tt="uppercase"
                        >
                          {teacher.position}
                        </Text>
                        <Text size="sm" c="dimmed" lineClamp={2}>
                          {teacher.description}
                        </Text>
                      </Stack>

                    </Group>
                  ))}
                </SimpleGrid>
              </Card>
            </SimpleGrid>

            <Card withBorder radius="md" p={0}>
              <Box p="md">
                <Title order={4}>Students List</Title>
              </Box>
              <Table verticalSpacing="md" horizontalSpacing="md">
                <Table.Thead bg="gray.0">
                  <Table.Tr>
                    <Table.Th>Student</Table.Th>
                    <Table.Th>Contact</Table.Th>
                    <Table.Th>Status</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {data.students.length === 0 && (
                    <Table.Tr>
                      <Table.Td colSpan={3}>
                        <Text
                          c="gray.5"
                          ta="center"
                          my="lg"
                          w="100%"
                        >
                          No Students Added Yet!
                        </Text>
                      </Table.Td>
                    </Table.Tr>
                  )}

                  {data.students.map(student => (
                    <Table.Tr key={student.id}>
                      <Table.Td>
                        <Group gap="sm">
                          <Avatar src={student.base64} radius="xl" alt={student.imageName || student.id}>
                            {student.fullName.charAt(0)}
                          </Avatar>
                          <Text fw={500} size="sm">{student.fullName}</Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Stack gap={2}>
                          <Text size="xs" display="flex" style={{ alignItems: "center" }}>
                            <Mail size={12} style={{ marginRight: 4 }} />
                            {" "}
                            {student.email}
                          </Text>
                          <Text size="xs" display="flex" style={{ alignItems: "center" }}>
                            <Phone size={12} style={{ marginRight: 4 }} />
                            {" "}
                            {student.phoneNumber}
                          </Text>
                        </Stack>
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="filled  " color="green">
                          {student.status}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>
          </>
        )}
    </Container>
  );
}

export default GroupDetails;
