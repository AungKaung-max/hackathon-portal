import CsvUploader from '@/components/csv-uploader';
import { Group, Stack, Title, Text, Card, Table } from '@mantine/core'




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
  )
}

export default Instructor