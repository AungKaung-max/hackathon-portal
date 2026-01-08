import { Avatar, Stack, Text } from "@mantine/core";

type TeacherCardProps = {
  teacher: {
    id: string;
    fullName: string;
    position: string;
    description: string;
    base64?: string | null;
    imageName?: string | null;
  };
};

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <Stack align="center" gap={2}>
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
      <Text fw={600} size="md" lh={1.2}>{teacher.fullName}</Text>
      <Text size="xs" c="indigo.7" fw={700} tt="uppercase">
        {teacher.position}
      </Text>
      <Text size="sm" c="dimmed" lineClamp={2}>
        {teacher.description}
      </Text>
    </Stack>
  );
}
