import {
  Avatar,
  Badge,
  Group,
  Modal,
  Stack,
  Text,
} from "@mantine/core";

import type { GetAllInstructorsResponse } from "@/pages/instructors/schema/get-all-instructors.schema";

function InstructorDetailsModal({
  opened,
  onClose,
  instructor,
}: {
  opened: boolean;
  onClose: () => void;
  instructor: GetAllInstructorsResponse | null;
}) {
  if (!instructor)
    return null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Instructor Details"
      size="md"
      radius="md"
    >
      <Stack gap="lg">
        <Group gap="md">
          <Avatar
            src={instructor.base64}
            size="lg"
            radius="md"
          >
            {instructor.fullName.charAt(0)}
          </Avatar>
          <Stack gap="xs" style={{ flex: 1 }}>
            <Text fw={600} size="lg">
              {instructor.fullName}
            </Text>
            <Badge>{instructor.position}</Badge>
          </Stack>
        </Group>

        <Stack gap="sm">
          <div>
            <Text size="sm" c="dimmed">
              Description
            </Text>
            <Text size="sm" fw={500}>
              {instructor.description}
            </Text>
          </div>

          <div>
            <Text size="sm" c="dimmed">
              Assigned Group
            </Text>
            <Text size="sm" fw={500}>
              {instructor.group || "-"}
            </Text>
          </div>

          <div>
            <Text size="sm" c="dimmed">
              ID
            </Text>
            <Text size="xs" fw={500} c="gray.6">
              {instructor.id}
            </Text>
          </div>
        </Stack>
      </Stack>
    </Modal>
  );
}

export default InstructorDetailsModal;
