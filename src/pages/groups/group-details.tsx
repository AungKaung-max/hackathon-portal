import { Badge, Box, Button, Card, Center, Container, Group, Loader, Paper, SimpleGrid, Stack, Table, Text, Title } from "@mantine/core";
import { ArrowLeft, GraduationCap, Users } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { StudentRow } from "@/components/student-row";
import { TeacherCard } from "@/components/teacher-card";

import { useGetGroupById } from "./query";

// Types based on your JSON

function GroupDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, isPending } = useGetGroupById(id!);

  // // Replace this with your actual API fetching logic (e.g., useEffect or React Query)
  // const group = {
  //   id: "cgyG000001TAPk95tMHI",
  //   name: "Group 1",
  //   students: [
  //     {
  //       base64: null,
  //       email: "aung@mg.com",
  //       fullName: "toe toe",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "c54C000001TBlPHXjChU",
  //       imageName: null,
  //       phoneNumber: "09503370329",
  //       status: "studying",
  //     },
  //     {
  //       base64: null,
  //       email: "lo@mg.com",
  //       fullName: "ko thu",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "c54C000001TBlPHXjChV",
  //       imageName: null,
  //       phoneNumber: "098370329",
  //       status: "studying",
  //     },
  //     {
  //       base64: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAEAGQDASIAAhEBAxEB/8QAGgABAAIDAQAAAAAAAAAAAAAAAAIFAQMEB//EACcQAAIBAwMDBAMBAAAAAAAAAAECAwAEERIhMQUUQRMiI2E0cZFR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/APR5IrmO6lROo3aq7SHTqU6ctnbI8cD6q2CkSbuzYjYbn7pSgpB3XaQIvULldLOcgrlucA5HA8VO17rvkDdQuWDINQJXBOOeKUoOy6SVunW8gup0lRh8isAW/wBBGMH+VoVbg28DtfXBdLlt8qNQKtsdsEDx+hSlBLofcmN/Xvp7nESgGXTzlt9gNzt/BWIjcSWH5s6kMoDArnGR9UpQa78XKlhFf3MeqfV7Sp2wNtwdqlonN0Je9uAwgAwGGCdXJGMZ8UpQcd7Hci3+PqV3E/qOdasud243BGB4/dWnSGna5uxNdSzBSgVX04X2jjAHNKUFrSlKD//Z",
  //       email: "pyaesone.phyo@kbzbank.com",
  //       fullName: "Pyae Sone Phyo",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "c54C000001TBmaVTE9UO",
  //       imageName: "image.png",
  //       phoneNumber: "09766149412",
  //       status: "student",
  //     },
  //     {
  //       base64: null,
  //       email: "aungchan.sint@kbzbank.com",
  //       fullName: "Aung Chan Sint",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "c54C000001TByi7DdtpI",
  //       imageName: null,
  //       phoneNumber: "09794822870",
  //       status: "studying",
  //     },
  //   ],
  //   teachers: [
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "John",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "caym000001TC3izVM4qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "John",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "caym000001TC3izVM4qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "Micheal",
  //       group: "cgyG000001TAPk95tGHI",
  //       id: "caym000001TC3izV54qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "John",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "caym000001TC3izVM4qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "John",
  //       group: "cgyG000001TAPk95tMHI",
  //       id: "caym000001TC3izVM4qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //     {
  //       base64: null,
  //       description: "Developer",
  //       fullName: "Micheal",
  //       group: "cgyG000001TAPk95tGHI",
  //       id: "caym000001TC3izV54qu",
  //       imageName: null,
  //       position: "Instructor",
  //     },
  //   ],
  // };

  return (
    <Container size="md" py="xl">
      <Button variant="transparent" mb="md" mr="lg" onClick={() => navigate(-1)}>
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
            <Paper withBorder p="xl" radius="md" mb="lg" bg="indigo.0">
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
              <Card withBorder radius="md" p="lg" mb="lg">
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
                    <TeacherCard key={teacher.id} teacher={teacher} />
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
                        <Text c="gray.5" ta="center" my="lg" w="100%">
                          No Students Added Yet!
                        </Text>
                      </Table.Td>
                    </Table.Tr>
                  )}
                  {data.students.map(student => (
                    <Table.Tr key={student.id}>
                      <Table.Td>
                        <StudentRow student={student} />
                      </Table.Td>
                      <Table.Td>
                        {/* Contact info is now inside StudentRow */}
                      </Table.Td>
                      <Table.Td>
                        <Badge variant="filled" color="green">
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
