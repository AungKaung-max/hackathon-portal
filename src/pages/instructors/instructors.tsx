import InstructorCreateModal from '@/components/instructor-create-modal';
import { Button, Group, Stack, Title, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks';
import { Plus } from 'lucide-react'


function Instructor() {
  const [opened, { open, close }] = useDisclosure(false);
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
        {/* <Button
          leftSection={<Plus size={18} />}
          variant="filled"
          onClick={open}
          // onClick={sessionModal.open}
        >
          Add Instructor
        </Button> */}

      </Group>

      {/* Instructor Create Modal */}
      {/* <InstructorCreateModal opened={opened} onClose={close} /> */}
    </Stack>
  )
}

export default Instructor