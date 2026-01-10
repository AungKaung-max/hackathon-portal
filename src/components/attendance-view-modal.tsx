import {
  ActionIcon,
  Avatar,
  Badge,
  Button,
  Group,
  Modal,
  Paper,
  Stack,
  Table,
  Text,
  Tooltip,
} from "@mantine/core";
import { CheckCircle, Clock, Download, UserCheck, XCircle } from "lucide-react";

function AttendanceViewModal({
  opened,
  onClose,
}: {
  opened: boolean;
  onClose: () => void;
}) {
  console.log(opened, onClose);
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={(
        <Group>
          <UserCheck size={20} />
          <Text fw={600}>Attendance List</Text>
        </Group>
      )}
      size="xl"
      radius="md"
    >
      <Stack gap="md">
        <Group justify="space-between">
          <Group>
            <Badge
              color="green"
              variant="light"
              leftSection={<CheckCircle size={12} />}
            >
              Present:
              {" "}
              {/* presentCount */}
            </Badge>
            <Badge
              color="red"
              variant="light"
              leftSection={<XCircle size={12} />}
            >
              Absent:
              {" "}
              {/* absentCount */}
            </Badge>
            <Badge
              color="yellow"
              variant="light"
              leftSection={<Clock size={12} />}
            >
              Late:
              {" "}
              {/* lateCount */}
            </Badge>
          </Group>
          <Button
            leftSection={<Download size={16} />}
            variant="outline"
            size="sm"
          >
            Export
          </Button>
        </Group>

        <Paper withBorder radius="md">
          <Table verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Student</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Phone</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {/* attendance.map(student => ( */}
              <Table.Tr>
                <Table.Td>
                  <Group gap="sm">
                    <Avatar size="sm" radius="xl">
                      {/* student.avatar */}
                      AK
                    </Avatar>
                    <Text fw={500}>
                      {/* student.name */}
                      Aung Kaung
                    </Text>
                  </Group>
                </Table.Td>
                <Table.Td>{/* student.email */}</Table.Td>
                <Table.Td>
                  {/* student.phone */}
                  {" "}
                  0988345090
                </Table.Td>
                <Table.Td>
                  <Badge
                    // color={/* getStatusColor(student.status) */}
                    variant="light"
                    // leftSection={/* getStatusIcon(student.status) */}
                  >
                    {/* student.status */}
                  </Badge>
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <Tooltip label="Mark Present">
                      <ActionIcon
                        size="sm"
                        // variant={/* student.status === 'present' ? 'filled' : 'subtle' */}
                        color="green"
                        onClick={() => {}}
                      >
                        <CheckCircle size={14} />
                      </ActionIcon>
                    </Tooltip>
                    <Tooltip label="Mark Absent">
                      <ActionIcon
                        size="sm"
                        // variant={/* student.status === 'absent' ? 'filled' : 'subtle' */}
                        color="red"
                        onClick={() => {}}
                      >
                        <XCircle size={14} />
                      </ActionIcon>
                    </Tooltip>
                    {/* <Tooltip label="Mark Late">
                      <ActionIcon
                        size="sm"
                        variant={student.status === 'late' ? 'filled' : 'subtle'}
                        color="yellow"
                        onClick={() => {}}
                      >
                        <Clock size={14} />
                      </ActionIcon>
                    </Tooltip> */}
                  </Group>
                </Table.Td>
              </Table.Tr>
              {/* ) */}
            </Table.Tbody>
          </Table>
        </Paper>

        <Group justify="flex-end">
          <Button variant="filled" onClick={() => {}}>
            Done
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}

export default AttendanceViewModal;
