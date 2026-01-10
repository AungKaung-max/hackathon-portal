import {
  Avatar,
  Badge,
  Card,
  Center,
  Group,
  Modal,
  rem,
  Stack,
  Text,
} from "@mantine/core";
import { CheckCircle, Mail, Phone, User } from "lucide-react";

export type Student = {
  id: string;
  fullName: string;
  base64: string | null;
  email: string;
  phoneNumber: string;
  status: string;
  imageName: string | null;
  group: string;
  attendancePercentage: number;
  attendedSessions?: Array<string>;
};

type StudentDetailsProps = {
  student: Student | null;
  opened: boolean;
  onClose: () => void;
};

export function StudentDetailsModal({ student, opened, onClose }: StudentDetailsProps) {
  if (!student)
    return null;

  return (
    <Modal
      size="auto"
      opened={opened}
      onClose={onClose}
      centered
      padding={0}
      radius="md"
      withCloseButton
      styles={{
        header: {
          position: "absolute",
          top: 0,
          right: 0,
          backgroundColor: "transparent",
          zIndex: 100,
          padding: 0,
          margin: 0,
          minHeight: 0,
        },
        close: {
          margin: rem(8),
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(4px)",
          borderRadius: "50%",
          color: "black",
        },
        content: {
          overflow: "hidden",
        },
      }}
    >
      <Card
        shadow="sm"
        padding="lg"
        radius="md"
        withBorder
        miw="300px"
      >
        <Card.Section>
          <Center p="sm" bg="gray.2">
            <Avatar src={student.base64} size={150} mt="sm" />
          </Center>
        </Card.Section>

        <Stack gap="xs" mt="md">
          <Group justify="space-between" align="flex-start">
            <Group wrap="wrap" flex={1}>
              <User size={20} />
              <Text fw={500}>
                {student.fullName}
              </Text>
            </Group>
            <Badge color="teal">{student.status}</Badge>
          </Group>

          <Group>
            <Mail size={18} />
            <Text size="sm" c="dimmed">{student.email}</Text>
          </Group>
          <Group>
            <Phone size={18} />
            <Text size="sm" c="dimmed">{student.phoneNumber}</Text>
          </Group>
          <Group>
            <Avatar
              size={18}
              radius="xl"
              color="gray"
              bg="none"
              style={{ backgroundColor: "white" }}
            >
              <Text c="dark" size="md" fw="bold">G</Text>
            </Avatar>
            <Text size="sm" c="dimmed">{student.group}</Text>
          </Group>
          <Group>
            <CheckCircle size={18} />
            <Text size="sm" c="dimmed">
              Attendance:
              {student.attendancePercentage}
              %
            </Text>
          </Group>
        </Stack>
      </Card>
    </Modal>
  );
}
