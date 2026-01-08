import { Avatar, Group, Stack, Text } from "@mantine/core";
import { Mail, Phone } from "lucide-react";

type StudentRowProps = {
  student: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    base64?: string | null;
    imageName?: string | null;
    status: string;
  };
};

export function StudentRow({ student }: StudentRowProps) {
  return (
    <Group gap="sm">
      <Avatar src={student.base64} radius="xl" alt={student.imageName || student.id}>
        {student.fullName.charAt(0)}
      </Avatar>
      <Stack gap={2}>
        <Text fw={500} size="sm">{student.fullName}</Text>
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
    </Group>
  );
}
