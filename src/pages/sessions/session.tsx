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
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Title,
  Tooltip,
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
  Video,
} from "lucide-react";
import { useState } from "react";

import AttendanceViewModal from "@/components/attendance-view-modal";
import SessionCreateModal from "@/components/session-create-modal";

import { useGetAllStudents } from "../students/query";
import { useGetAllSessions } from "./query";

function Session() {
  const [openedSession, sessionModal] = useDisclosure(false);
  const [openedAttendance, attendanceModal] = useDisclosure(false);
  const { data: SessionData, isPending: SessionIsPending }
    = useGetAllSessions();
  const { data: StudentData, isPending: StudentIsPending }
    = useGetAllStudents();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  let allSessions: any = [];
  if (SessionData) {
    allSessions = SessionData.flatMap(dayData =>
      dayData.sessions.map(session => ({
        ...session,
        day: dayData.day,
        date: dayData.date,
        // dayOfWeek: dayData.dayOfWeek,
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
                      {" "}
                      •
                      {session.dayOfWeek}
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
                      <Menu.Item
                        leftSection={<Edit size={14} />}
                        onClick={() => console.log("Edit", session.id)}
                      >
                        Edit
                      </Menu.Item>
                      <Menu.Divider />
                      <Menu.Item
                        leftSection={<Trash2 size={14} />}
                        color="red"
                        onClick={() => console.log("delete", session.id)}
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
                      <Badge size="xs" color="green" variant="light">
                        12 Present
                      </Badge>
                      <Badge size="xs" color="red" variant="light">
                        3 Absent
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
                            color="green"
                            style={{
                              border: "2px solid var(--mantine-color-green-6)",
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
                          onClick={attendanceModal.open}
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
                {/* Attendance Section */}
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}

      {/* model over Layout for add session */}

      <SessionCreateModal opened={openedSession} onClose={sessionModal.close} />

      <AttendanceViewModal
        opened={openedAttendance}
        onClose={attendanceModal.close}
        sessionId={selectedSessionId}
      />
    </Stack>
  );
}

export default Session;
