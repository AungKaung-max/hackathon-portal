import {
  AppShell,
  Box,
  Group,
  Loader,
  Menu,
  rem,
  Stack,
  Text,
  UnstyledButton,
  useMantineTheme,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import {
  CalendarClock,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  UserCog,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

const data = [
  { link: "/", label: "Dashboard", icon: LayoutDashboard },
  { link: "/groups", label: "Groups", icon: Users },
  { link: "/sessions", label: "Sessions", icon: CalendarClock },
  { link: "/students", label: "Students", icon: GraduationCap },
  { link: "/instructors", label: "Instructors", icon: UserCog },
];

export function Layout() {
  const location = useLocation();
  const theme = useMantineTheme();
  const navigate = useNavigate();
  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = () => {
    setLogoutLoading(true);

    // Simulate API call or async operation
    setTimeout(() => {
      localStorage.removeItem("auth");
      setLogoutLoading(false);
      navigate("/login");
    }, 1500); // 1.5 second delay to show loading
  };

  const links = data.map((item) => {
    const isActive
      = item.link === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.link);

    return (
      <UnstyledButton
        component={Link}
        to={item.link}
        key={item.label}
        style={{
          display: "flex",
          alignItems: "center",
          textDecoration: "none",
          fontSize: theme.fontSizes.sm,
          color: isActive ? theme.colors.blue[7] : theme.colors.gray[7],
          padding: `${rem(10)} ${theme.spacing.sm}`,
          borderRadius: theme.radius.md,
          fontWeight: isActive ? "600" : "500",
          transition: "all 0.15s ease",
          backgroundColor: isActive ? theme.colors.blue[0] : "transparent",
        }}
        onMouseEnter={(e) => {
          if (!isActive) {
            e.currentTarget.style.backgroundColor = theme.colors.gray[0];
            e.currentTarget.style.color = theme.black;
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive) {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = theme.colors.gray[7];
          }
        }}
      >
        <item.icon
          size={18}
          strokeWidth={isActive ? 2.5 : 2}
          style={{
            marginRight: rem(12),
            color: isActive ? theme.colors.indigo[6] : theme.colors.gray[5],
            transition: "color 0.2s ease",
          }}
        />
        <span>{item.label}</span>
      </UnstyledButton>
    );
  });

  return (
    <>
      <Notifications position="top-right" zIndex={10000} />

      <AppShell
        header={{ height: 60 }}
        navbar={{ width: 260, breakpoint: "xs" }}
        padding="md"
      >
        <AppShell.Header
          p="md"
          style={{
            borderBottom: `1px solid ${theme.colors.gray[2]}`,
            background: "#fff",
          }}
        >
          <Group justify="space-between" h="100%">
            <Group gap="xs">
              <Text
                fw={800}
                size="lg"
                c="indigo.7"
                style={{ letterSpacing: "-0.5px" }}
              >
                Appcube Hackathon Bootcamp
              </Text>
            </Group>
            <Group gap="md">
              <Box style={{ textAlign: "right" }}>
                <Text size="sm" fw={600}>
                  Dr. Harrison
                </Text>
                <Text size="xs" c="dimmed">
                  Administrator
                </Text>
              </Box>

              {/* Avatar Menu */}
              <Menu width={200} shadow="md">
                <Menu.Target>
                  <Box
                    w={36}
                    h={36}
                    bg="gray.1"
                    style={{
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: `1px solid ${theme.colors.gray[2]}`,
                      cursor: logoutLoading ? "not-allowed" : "pointer",
                      position: "relative",
                    }}
                  >
                    {logoutLoading
                      ? (
                          <Box
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              height: "100%",
                              width: "100%",
                              background: theme.colors.gray[0],
                            }}
                          >
                            <Loader size="sm" color="blue" />
                          </Box>
                        )
                      : (
                          <img
                            src="https://picsum.photos/seed/admin/40/40"
                            alt="Avatar"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                  </Box>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Item
                    leftSection={<LogOut size={16} />}
                    onClick={handleLogout}
                    disabled={logoutLoading}
                    color={logoutLoading ? "gray" : "red"}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span>Logout</span>
                    {logoutLoading && (
                      <Loader size="xs" color="red" style={{ marginLeft: "8px" }} />
                    )}
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            </Group>
          </Group>
        </AppShell.Header>

        <AppShell.Navbar
          p="md"
          bg="white"
          style={{ borderRight: `1px solid ${theme.colors.gray[2]}` }}
        >
          <Stack gap={4}>
            <Text
              size="xs"
              fw={700}
              c="dimmed"
              tt="uppercase"
              mb={10}
              px="xs"
              style={{ letterSpacing: "0.5px" }}
            >
              Menu
            </Text>
            {links}
          </Stack>
        </AppShell.Navbar>

        <AppShell.Main bg="#FBFBFE">
          <Box p="md">
            <Outlet />
          </Box>
        </AppShell.Main>
      </AppShell>
    </>
  );
}
