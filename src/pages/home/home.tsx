import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Grid,
  Group,
  Paper,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  CalendarCheck,
  Clock,
  GraduationCap,
  TrendingUp,
  Users
} from "lucide-react";
import { Link } from "react-router-dom";
import { useGetAllInformations } from "./query";

function Home() {
  const { data: dashboard, isLoading: isDashboardLoading } =
    useGetAllInformations();

  const sessionCount = dashboard?.sessions?.length || 0;
  const studentCount = dashboard?.students?.length || 0;
  const groupCount = dashboard?.groups?.length || 0;
  const averageAttendance = dashboard?.averageAttendance || 0;

  const upcomingSessions = dashboard?.sessions?.slice(0, 3) || [];

  console.log("upcomingSessions",upcomingSessions)

  const recentStudents = dashboard?.students?.slice(0, 4) || [];

  const activeGroups = dashboard?.groups?.slice(0, 4) || [];

  const stats = [
    {
      label: "Total Students",
      value: studentCount,
      icon: GraduationCap,
      color: "indigo",
    },
    {
      label: "Active Groups",
      value: groupCount,
      icon: Users,
      color: "blue",
    },
    {
      label: "Total Sessions",
      value: sessionCount,
      icon: CalendarCheck,
      color: "teal",
    },
    {
      label: "Avg. Attendance",
      value: `${averageAttendance}%`,
      icon: TrendingUp,
      color: "orange",
    },
  ];

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "short" });
    return { day, month };
  };

  // Format time for display
  const formatTime = (timeString: string) => {
    const time = timeString.split(" ")[1]; // Get time part only
    const [hours, minutes] = time.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <Stack gap="xl">
      <div>
        <Title order={2} mb={4}>
          Dashboard Overview
        </Title>
        <Text c="dimmed" size="sm">
          Welcome back, Newbee. Here is what's happening today.
        </Text>
      </div>

      {/* Stats Cards */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="xl">
        {isDashboardLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <Card key={idx} withBorder padding="lg" radius="md">
                <Group justify="space-between">
                  <div style={{ flex: 1 }}>
                    <Skeleton width="80px" height="16px" mb={8} />
                    <Skeleton width="60px" height="32px" />
                  </div>
                  <Skeleton circle width={38} height={38} />
                </Group>
              </Card>
            ))
          : stats.map((stat, idx) => (
              <Card
                key={idx}
                withBorder
                padding="lg"
                radius="md"
                style={{ transition: "transform 0.2s ease" }}
              >
                <Group justify="space-between">
                  <div>
                    <Text size="xs" c="dimmed" fw={700} tt="uppercase">
                      {stat.label}
                    </Text>
                    <Text fw={700} size="xl">
                      {stat.value}
                    </Text>
                  </div>
                  <Box
                    p={8}
                    bg={`${stat.color}.0`}
                    style={{ borderRadius: 8, display: "flex" }}
                  >
                    <stat.icon
                      size={22}
                      color={`var(--mantine-color-${stat.color}-6)`}
                    />
                  </Box>
                </Group>
              </Card>
            ))}
      </SimpleGrid>

      {/* Main Content Grid */}
      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="lg">
        {/* Upcoming Sessions */}
        <Paper p="xl" withBorder radius="md">
          <Group justify="space-between" mb="lg">
            <Title order={4}>Upcoming Sessions</Title>
            <Button component={Link} to="/sessions" variant="light" size="xs">
              View All
            </Button>
          </Group>

          <Stack gap="md">
            {isDashboardLoading ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton key={idx} height={80} radius="md" />
              ))
            ) : upcomingSessions.length > 0 ? (
              upcomingSessions.map((session) => {
                const { day, month } = formatDate(session.date);
                const startTime = formatTime(session.startTime);
                const endTime = formatTime(session.endTime);

                return (
                  <Paper key={session.id} withBorder p="md" radius="md">
                    <Group justify="space-between" align="center">
                      <Group gap="md">
                        <Stack gap={0} align="center">
                          <Text fw={700} size="lg" c="indigo">
                            {day}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {month}
                          </Text>
                        </Stack>
                        <Stack gap={2}>
                          <Text fw={600} size="sm">
                            {session.name}
                          </Text>
                          <Group gap="xs">
                            <Badge
                              size="xs"
                              color={
                                session.deliveryType === "live" ? "red" : "blue"
                              }
                              variant="light"
                            >
                              {session.deliveryType}
                            </Badge>
                            <Text size="xs" c="dimmed">
                              {session.team}
                            </Text>
                          </Group>
                        </Stack>
                      </Group>
                      <Group gap="xs">
                        <Clock size={14} />
                        <Text size="sm">
                          {startTime} - {endTime}
                        </Text>
                        <Badge color="blue" variant="light" size="sm">
                          {session.duration} hr
                        </Badge>
                      </Group>
                    </Group>
                  </Paper>
                );
              })
            ) : (
              <Text ta="center" c="dimmed" py="xl">
                No upcoming sessions found.
              </Text>
            )}
          </Stack>
        </Paper>

        {/* Recent Students */}
        <Paper p="xl" withBorder radius="md">
          <Group justify="space-between" mb="lg">
            <Title order={4}>Recent Students</Title>
            <Button component={Link} to="/students" variant="light" size="xs">
              View All
            </Button>
          </Group>

          <Stack gap="md">
            {isDashboardLoading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} height={60} radius="md" />
              ))
            ) : recentStudents.length > 0 ? (
              recentStudents.map((student) => (
                <Paper key={student.id} withBorder p="md" radius="md">
                  <Group justify="space-between" align="center">
                    <Group gap="md">
                      <Avatar
                        size="md"
                        radius="xl"
                        color="blue"
                        variant="light"
                      >
                        {student.fullName.charAt(0).toUpperCase()}
                      </Avatar>
                      <Stack gap={2}>
                        <Text fw={600} size="sm">
                          {student.fullName}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {student.email}
                        </Text>
                      </Stack>
                    </Group>
                    <Badge
                      color={student.status === "studying" ? "green" : "blue"}
                      variant="light"
                      size="sm"
                    >
                      {student.status}
                    </Badge>
                  </Group>
                </Paper>
              ))
            ) : (
              <Text ta="center" c="dimmed" py="xl">
                No students found.
              </Text>
            )}
          </Stack>
        </Paper>
      </SimpleGrid>

      {/* Groups Section */}
      <Paper p="xl" withBorder radius="md">
        <Group justify="space-between" mb="lg">
          <Title order={4}>Active Groups</Title>
          <Button component={Link} to="/groups" variant="light" size="xs">
            View All
          </Button>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
          {isDashboardLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} height={100} radius="md" />
            ))
          ) : activeGroups.length > 0 ? (
            activeGroups.map((group:any) => (
              <Paper key={group.id} withBorder p="lg" radius="md" ta="center">
                <Box
                  p={12}
                  bg="blue.0"
                  style={{
                    borderRadius: "50%",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 12,
                  }}
                >
                  <Users size={24} color="var(--mantine-color-blue-6)" />
                </Box>
                <Text fw={600} size="md" mb={4}>
                  {group.name}
                </Text>
                <Badge color="blue" variant="light" size="xs">
                  Active
                </Badge>
              </Paper>
            ))
          ) : (
            <Grid.Col span={4}>
              <Text ta="center" c="dimmed" py="xl">
                No groups found.
              </Text>
            </Grid.Col>
          )}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}

export default Home;
