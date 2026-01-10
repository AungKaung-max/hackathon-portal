import { Group, Stack, Text, Title } from "@mantine/core";

import CsvUploader from "@/components/csv-uploader";

function Instructor() {
  // const [opened, { open, close }] = useDisclosure(false);
  return (
    <Stack gap="xl">
      {/* Header */}
      <Group justify="space-between" align="flex-start">
        <div>
          <Title order={2} fw={700} c="slate.9">
            Instructor
          </Title>
          <Text c="dimmed" size="sm">
            Manage teaching staff and instructor information
          </Text>
        </div>

        <CsvUploader />
      </Group>

    </Stack>
  );
}

export default Instructor;
