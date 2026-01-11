import AttendanceViewModal from "@/components/attendance-view-modal";
import SessionCreateModal from "@/components/session-create-modal";
import SessionEditModal from "@/components/session-edit-modal"; // Assuming you have this
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Flex,
  Group,
  Loader,
  Menu,
  Modal,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Tooltip
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  BookOpen,
  Calendar,
  Clock,
  Edit,
  Filter,
  MoreVertical,
  PlayCircle,
  Plus,
  Tag,
  Trash2,
  UserCheck,
  Users,
  Video
} from "lucide-react";
import { useState } from "react";
import { useGetAllStudents } from "../students/query";
import { useDeleteSessionMutation, useGetAllSessions } from "./query";

function Session() {
  const [openedSession, sessionModal] = useDisclosure(false);
  const [openedAttendance, attendanceModal] = useDisclosure(false);
  const [openedEdit, editModal] = useDisclosure(false);
  const [openedDelete, deleteModal] = useDisclosure(false);

  const { data: SessionData, isPending: SessionIsPending } =
    useGetAllSessions();
  const { data: StudentData } = useGetAllStudents();
  const { mutateAsync: deleteSession, isPending: isDeleting } = useDeleteSessionMutation();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [sessionToEdit, setSessionToEdit] = useState<any>(null);
  const [sessionToDelete, setSessionToDelete] = useState<any>(null);

  let allSessions: any = [];
  if (SessionData) {
    allSessions = SessionData.flatMap(dayData =>
      dayData.sessions.map(session => ({
        ...session,
        day: dayData.day,
        date: dayData.date,
      })),
    );
  }

  const sessionDates = SessionData
    ? Array.from(new Set(SessionData.map(d => d.date)))
    : [];

  const filteredSessions
    = !selectedDate || selectedDate === "all"
      ? allSessions
      : allSessions.filter((session: any) => session.date === selectedDate);

  const studentCount = StudentData ? StudentData.length : 0;

  const handleOpenEdit = (session: any) => {
    setSessionToEdit(session);
    editModal.open();
  };

  const handleOpenDelete = (session: any) => {
    setSessionToDelete(session);
    deleteModal.open();
  };

  const handleDelete = () => {
    if (sessionToDelete?.id) {
      setTimeout(async () => {
        await deleteSession(sessionToDelete.id);
        deleteModal.close();
        setSessionToDelete(null);
      }, 500);

    }
  };

  return (
    <Stack gap="xl">
      {/* Header */}
      <Group justify="space-between" align="flex-start">
        <div>
          <Title order={2} fw={700} c="slate.9">
            Sessions
          </Title>
          <Text c="dimmed" size="sm">
            Manage and schedule student learning sessions
          </Text>
        </div>
        <Button
          leftSection={<Plus size={18} />}
          variant="filled"
          onClick={sessionModal.open}
        >
          Add Session
        </Button>
      </Group>

      {/* filter bar */}
      <Paper p="md" radius="md" withBorder>
        <Group justify="space-between">
          <Group>
            <Filter size={20} color="blue" />
            <Text fw={500}>Filter by Date</Text>
          </Group>
          <Group>
            <Select
              placeholder="Choose a date"
              style={{ width: 200 }}
              data={[
                { value: "all", label: "All Dates" },
                ...sessionDates.map(date => ({ value: date, label: date })),
              ]}
              value={selectedDate}
              onChange={setSelectedDate}
              leftSection={<Calendar size={16} />}
            />
            <Badge color="blue" variant="light">
              {filteredSessions.length}
              {" "}
              {filteredSessions.length === 1 ? "Session" : "Sessions"}
            </Badge>
          </Group>
        </Group>
      </Paper>

      {/* loading */}
      {SessionIsPending && (
        <Center style={{ flex: 1, minHeight: "60vh" }}>
          <Stack align="center" gap="sm">
            <Loader color="indigo" size="md" />
          </Stack>
        </Center>
      )}

      {/* Sessions Grid */}
      {!SessionIsPending && SessionData && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {filteredSessions.map((session: any) => (
            <Card
              key={session.id}
              padding="lg"
              radius="md"
              withBorder
              shadow="sm"
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Top Section: Day, Date & Delivery Type */}
              <Flex justify="space-between" align="flex-start" mb="md">
                <Stack gap={4}>
                  <Badge size="sm" radius="sm" mb="md">
                    {session.day}
                  </Badge>
                  <Group gap="xs" align="center">
                    <Calendar
                      size={14}
                      style={{ color: "var(--mantine-color-gray-6)" }}
                    />
                    <Text size="sm" c="dimmed">
                      {session.date}
                    </Text>
                  </Group>
                </Stack>

                <Flex gap="xs">
                  <Badge
                    color={session.deliveryType === "live" ? "red" : "blue"}
                    variant={
                      session.deliveryType === "live" ? "light" : "light"
                    }
                    size="sm"
                    radius="sm"
                    leftSection={
                      session.deliveryType === "live"
                        ? (
                          <PlayCircle size={12} style={{ marginRight: 4 }} />
                        )
                        : (
                          <Video size={12} style={{ marginRight: 4 }} />
                        )
                    }
                  >
                    {session.deliveryType}
                  </Badge>

                  <Menu shadow="md" width={150}>
                    <Menu.Target>
                      <ActionIcon variant="subtle" color="gray" size="sm">
                        <MoreVertical size={16} />
                      </ActionIcon>
                    </Menu.Target>
                    <Menu.Dropdown>
                      {/* <Menu.Item
                        leftSection={<Edit size={14} />}
                        onClick={() => handleOpenEdit(session)}
                      >
                        Edit
                      </Menu.Item>
                      <Menu.Divider /> */}
                      <Menu.Item
                        leftSection={<Trash2 size={14} />}
                        color="red"
                        onClick={() => handleOpenDelete(session)}
                      >
                        Delete
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </Flex>
              </Flex>

              {/* Title */}
              <Text
                fw={600}
                size="md"
                mb="md"
                c="slate.9"
                style={{
                  lineHeight: 1.3,
                  minHeight: "2.6em",
                }}
              >
                {session.name}
              </Text>

              {/* Category Badge */}
              <Group mb="md" gap="xs">
                <Tag
                  size={14}
                  style={{ color: "var(--mantine-color-blue-5)" }}
                />
                <Badge variant="light" size="sm" radius="sm">
                  {session.category}
                </Badge>
              </Group>

              {/* Details Grid */}
              <Stack gap="xs" style={{ flex: 1 }}>
                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <Clock
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Time
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.time}
                    </Text>
                  </Box>
                </Group>

                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <Users
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Team
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.team}
                    </Text>
                  </Box>
                </Group>

                <Group gap="xs" wrap="nowrap" align="flex-start">
                  <BookOpen
                    size={16}
                    style={{
                      color: "var(--mantine-color-blue-5)",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  />
                  <Box style={{ flex: 1 }}>
                    <Text size="xs" c="dimmed" mb={2}>
                      Duration
                    </Text>
                    <Text size="sm" c="dark.7" fw={500}>
                      {session.duration}
                    </Text>
                  </Box>
                </Group>
                {/* Attendance Section */}
                <Paper
                  withBorder
                  p="sm"
                  radius="sm"
                  mt="xs"
                  bg="gray.0"
                >
                  <Group justify="space-between">
                    <Group gap="xs">
                      <UserCheck
                        size={16}
                        style={{ color: "var(--mantine-color-blue-5)" }}
                      />
                      <Text size="sm" fw={500}>
                        Attendance
                      </Text>
                    </Group>
                    <Group gap="xs">
                      <Badge size="xs" variant="light">
                        {studentCount} Total
                      </Badge>
                    </Group>
                  </Group>

                  {/* Student Avatars Preview */}
                  {StudentData && StudentData.length > 0 && (
                    <Group gap="xs" mt="xs">
                      {StudentData.slice(0, 5).map(student => (
                        <Tooltip
                          key={student.id}
                          label={`${student.fullName} (${student.status})`}
                        >
                          <Avatar
                            size="sm"
                            radius="xl"
                            color="blue"
                            variant="light"
                            style={{
                              cursor: "pointer",
                            }}
                            onClick={() => {
                              setSelectedSessionId(session.id);
                              attendanceModal.open();
                            }}
                          >
                            {student.fullName.charAt(0).toUpperCase()}
                          </Avatar>
                        </Tooltip>
                      ))}
                      {StudentData.length > 5 && (
                        <Badge
                          variant="subtle"
                          size="sm"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                              setSelectedSessionId(session.id);
                              attendanceModal.open();
                            }}
                        >
                          +
                          {StudentData.length - 5}
                          {" "}
                          more
                        </Badge>
                      )}
                    </Group>
                  )}
                </Paper>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}

      {/* Modals */}
      <SessionCreateModal opened={openedSession} onClose={sessionModal.close} />

      <AttendanceViewModal
        opened={openedAttendance}
        onClose={attendanceModal.close}
        sessionId={selectedSessionId}
      />

      {/* Edit Modal */}
      {sessionToEdit && (
        <SessionEditModal
          opened={openedEdit}
          onClose={() => {
            editModal.close();
            setSessionToEdit(null);
          }}
          session={sessionToEdit}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        opened={openedDelete}
        onClose={() => {
          if (!isDeleting) {
            deleteModal.close();
            setSessionToDelete(null);
          }
        }}
        title="Delete Session"
        centered
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <Stack gap="md">
          <Text>
            Are you sure you want to delete the session "
            <Text component="span" fw={600}>
              {sessionToDelete?.name}
            </Text>
            "?
          </Text>
          <Text size="sm" c="dimmed">
            This will permanently remove the session and all associated attendance records.
            This action cannot be undone.
          </Text>

          <Group justify="flex-end" mt="xl">
            <Button
              variant="default"
              onClick={() => {
                deleteModal.close();
                setSessionToDelete(null);
              }}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              loading={isDeleting}
              variant="light"
              color="red"
              leftSection={<Trash2 size={16} />}
            >
              {isDeleting ? <Loader size="sm" /> : "Delete Session"}
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}

export default Session;