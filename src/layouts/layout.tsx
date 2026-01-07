import { AppShell, Group, Stack, Text, UnstyledButton } from "@mantine/core";
import { CalendarClock, ClipboardCheck, LayoutDashboard, Users } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

const data = [
  { link: "/", label: "Dashboard", icon: LayoutDashboard },
  { link: "/groups", label: "Groups", icon: Users },
  { link: "/sessions", label: "Sessions", icon: CalendarClock },
  { link: "/attendance", label: "Attendance", icon: ClipboardCheck },
];

export function Layout() {
  const location = useLocation();

  // const links = data.map((item) => (
  //   <UnstyledButton
  //     component={Link}
  //     to={item.link}
  //     key={item.label}
  //     data-active={location.pathname === item.link || undefined}
  //     style={(theme) => ({
  //       display: 'flex',
  //       alignItems: 'center',
  //       textDecoration: 'none',
  //       fontSize: theme.fontSizes.sm,
  //       color: 'white',
  //       padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
  //       borderRadius: theme.radius.sm,
  //       fontWeight: 500,
  //       '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
  //       '&[data-active]': { backgroundColor: theme.colors.blue[7] },
  //     })}
  //   </UnstyledButton>
  // ))

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 240, breakpoint: "sm" }}
      padding="md"
    >
      <AppShell.Header p="md">
        <Group justify="space-between">
          <Text fw={700} size="lg">School Dashboard</Text>
          <Text size="sm" c="dimmed">Teacher</Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md" bg="#2C3E50">
        {/* <Stack gap={4}>{links}</Stack> */}
      </AppShell.Navbar>

      <AppShell.Main bg="#F8F9FA" display="flex" style={{ flexDirection: "column" }}>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
