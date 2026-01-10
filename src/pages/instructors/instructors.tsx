<<<<<<< HEAD
import CsvUploader from '@/components/csv-uploader';
import { Group, Stack, Text, Title } from '@mantine/core';
=======
import { Avatar, Box, Button, Card, Center, Group, Loader, Table, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useState } from "react";
>>>>>>> c7cb90e2db52fa208d76fe4c997ab10f7ab3db16

import type { GetAllInstructorsResponse } from "@/pages/instructors/schema/get-all-instructors.schema";

import CsvUploader from "@/components/csv-uploader";
import { InstructorCreateModal } from "@/components/instructor-create-modal";
import InstructorDetailsModal from "@/components/instructor-details-modal";
import { useGetAllInstructors } from "@/pages/instructors/query";

function Instructors() {
  const { data, isPending } = useGetAllInstructors();
  const [opened, { open, close }] = useDisclosure(false);
  const [createModalOpen, { open: openCreateModal, close: closeCreateModal }] = useDisclosure(false);
  const [selectedInstructor, setSelectedInstructor] = useState<GetAllInstructorsResponse | null>(null);

  const handleRowClick = (instructor: GetAllInstructorsResponse) => {
    setSelectedInstructor(instructor);
    open();
  };

  const isEmpty = !isPending && (!data || data.length === 0);

  return (
    <Box>
      <Group justify="space-between" align="center" mb="lg">
        <Title order={2} fw={700} c="slate.9">
          Instructors
        </Title>
        <Group gap="xs">
          <Button onClick={openCreateModal} variant="light" color="indigo">
            + Create Instructor
          </Button>
          <CsvUploader type="instructors" />
        </Group>
      </Group>

      <InstructorCreateModal opened={createModalOpen} onClose={closeCreateModal} />

      <Card p="xl" radius="md" withBorder>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Instructor</Table.Th>
              <Table.Th>Position</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Group</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {isPending && (
              <Table.Tr>
                <Table.Td colSpan={4}>
                  <Center style={{ flex: 1, minHeight: "20vh" }}>
                    <Loader color="indigo" size="xl" />
                  </Center>
                </Table.Td>
              </Table.Tr>
            )}

            {isEmpty && (
              <Table.Tr>
                <Table.Td colSpan={4}>
                  <Text
                    c="gray.5"
                    ta="center"
                    my="lg"
                    w="100%"
                  >
                    No Instructors Found!
                  </Text>
                </Table.Td>
              </Table.Tr>
            )}

            {!isPending && data?.map(instructor => (
              <Table.Tr
                key={instructor.id}
                onClick={() => handleRowClick(instructor)}
                style={{ cursor: "pointer" }}
              >
                <Table.Td>
                  <Group gap="sm">
                    <Avatar src={instructor.base64} alt={instructor.imageName || instructor.id}>
                      {instructor.fullName.charAt(0)}
                    </Avatar>
                    <Text size="sm">{instructor.fullName}</Text>
                  </Group>
                </Table.Td>
                <Table.Td>{instructor.position}</Table.Td>
                <Table.Td>{instructor.description}</Table.Td>
                <Table.Td>{instructor.group || "-"}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Card>

      <InstructorDetailsModal opened={opened} onClose={close} instructor={selectedInstructor} />
    </Box>
  );
}

export default Instructors;
