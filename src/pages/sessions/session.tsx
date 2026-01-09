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
<<<<<<< HEAD
  Tooltip,
=======
>>>>>>> 58df88e3f077f637881e121f70999a4df50c6447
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
<<<<<<< HEAD
import { useGetAllSessions } from "./query";
import { useState } from "react";
import AttendanceViewModal from "@/components/attendance-view-modal";

function Session() {
  const [openedSession, sessionModal] = useDisclosure(false);
  const [openedAttendance, attendanceModal] = useDisclosure(false);
  const { data, isPending } = useGetAllSessions();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  let allSessions: any = [];
  if (data) {
    allSessions = data.flatMap((dayData) =>
      dayData.sessions.map((session) => ({
        ...session,
        day: dayData.day,
        date: dayData.date,
        // dayOfWeek: dayData.dayOfWeek,
      }))
    );
  }

  const sessionDates = data ? Array.from(new Set(data.map((d) => d.date))) : [];

  const filteredSessions =
    !selectedDate || selectedDate === "all"
      ? allSessions
      : allSessions.filter((session: any) => session.date === selectedDate);
=======

import SessionCreateModal from "@/components/session-create-modal";

const scheduleData = [
  {
    day: "DAY1",
    date: "12-Jan-26",
    dayOfWeek: "Monday",
    sessions: [
      {
        id: "day1-session1",
        name: "Program Introduction, Making Group, Profile Set Up",
        category: "Introduction",
        time: "02:00 p.m. to 04:00 p.m. (MMT)",
        deliveryType: "Live",
        duration: "2 hr",
        team: "Mini Apps / HW",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY2",
    date: "13-Jan-26",
    dayOfWeek: "Tuesday",
    sessions: [
      {
        id: "day2-session1",
        name: "Introduction of Mini Apps",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "0.5 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
      {
        id: "day2-session2",
        name: "Mini App Management Console Introduction",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "1 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY3",
    date: "14-Jan-26",
    dayOfWeek: "Wednesday",
    sessions: [
      {
        id: "day3-session1",
        name: "AppCube Platform Introduction",
        category: "Basic Concepts and Platform Introduction",
        time: "Convenient time",
        deliveryType: "Online",
        duration: "1.5 hr",
        team: "iLearning",
        moduleLevel: "Introduction",
      },
    ],
  },
  {
    day: "DAY4",
    date: "15-Jan-26",
    dayOfWeek: "Thursday",
    sessions: [
      {
        id: "day4-session1",
        name: "AppCube Backend Development: Object",
        category: "Basic Concepts and Platform Introduction",
        time: "02:00 p.m. to 03:30 p.m. (MMT)",
        deliveryType: "Live",
        duration: "1.5 hr",
        team: "HW",
        moduleLevel: "Introduction",
      },
    ],
  },
];

function Session() {
  const [opened, { open, close }] = useDisclosure(false);

  const allSessions = scheduleData.flatMap(dayData =>
    dayData.sessions.map(session => ({
      ...session,
      day: dayData.day,
      date: dayData.date,
      dayOfWeek: dayData.dayOfWeek,
    })),
  );
>>>>>>> 58df88e3f077f637881e121f70999a4df50c6447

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

      {/*filter bar */}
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
                ...sessionDates.map((date) => ({ value: date, label: date })),
              ]}
              value={selectedDate}
              onChange={setSelectedDate}
              leftSection={<Calendar size={16} />}
            />
            <Badge color="blue" variant="light">
              {filteredSessions.length}{" "}
              {filteredSessions.length === 1 ? "Session" : "Sessions"}
            </Badge>
          </Group>
        </Group>
      </Paper>

      {/* loading */}
      {isPending && (
        <Center style={{ flex: 1, minHeight: "60vh" }}>
          <Stack align="center" gap="sm">
            <Loader color="indigo" size="md" />
          </Stack>
        </Center>
      )}

      {/* Sessions Grid */}
<<<<<<< HEAD

      {!isPending && data && (
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {filteredSessions.map((session: any) => (
            <Card
              key={session.id}
              padding="lg"
              radius="md"
              withBorder
              shadow="sm"
=======
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {allSessions.map(session => (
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
                <Badge
                  color="blue"
                  size="sm"
                  radius="sm"
                  variant="light"
                  mb="md"
                >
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
                  color={session.deliveryType === "Live" ? "red" : "blue"}
                  variant={session.deliveryType === "Live" ? "filled" : "light"}
                  size="sm"
                  radius="sm"
                  leftSection={
                    session.deliveryType === "Live"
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
>>>>>>> 58df88e3f077f637881e121f70999a4df50c6447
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
                      {session.date} • {session.dayOfWeek}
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
                      session.deliveryType === "live" ? (
                        <PlayCircle size={12} style={{ marginRight: 4 }} />
                      ) : (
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
                <Paper withBorder p="sm" radius="sm" mt="xs" bg="gray.0">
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
                  <Group gap="xs" mt="xs">
                    <Avatar
                      size="sm"
                      radius="xl"
                      color="green"
                      style={{
                        border: "2px solid var(--mantine-color-green-6)",
                        cursor: "pointer",
                      }}
                      onClick={attendanceModal.open}
                    >
                      JS
                    </Avatar>
                    <Avatar
                      size="sm"
                      radius="xl"
                      color="green"
                      style={{
                        border: "2px solid var(--mantine-color-green-6)",
                        cursor: "pointer",
                      }}
                    >
                      MJ
                    </Avatar>
                    <Avatar
                      size="sm"
                      radius="xl"
                      color="red"
                      style={{
                        border: "2px solid var(--mantine-color-red-6)",
                        cursor: "pointer",
                      }}
                    >
                      AL
                    </Avatar>
                    <Avatar
                      size="sm"
                      radius="xl"
                      color="green"
                      style={{
                        border: "2px solid var(--mantine-color-green-6)",
                        cursor: "pointer",
                      }}
                    >
                      TW
                    </Avatar>

                    <Badge
                      variant="subtle"
                      size="sm"
                      style={{ cursor: "pointer" }}
                    >
                      +2 more
                    </Badge>
                  </Group>
                </Paper>
                {/* Attendance Section*/}
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}

<<<<<<< HEAD
      {/* model over Layout for add session*/}
=======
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
            </Stack>
          </Card>
        ))}
      </SimpleGrid>
      {/* model over Layout for add session */}
>>>>>>> 58df88e3f077f637881e121f70999a4df50c6447

      <SessionCreateModal opened={openedSession} onClose={sessionModal.close} />

      <AttendanceViewModal opened={openedAttendance} onClose={attendanceModal.close} />
    </Stack>
  );
}

export default Session;
