import React, { use } from "react";
import {
  TextInput,
  PasswordInput,
  Button,
  Paper,
  Title,
  Container,
  Group,
  Stack,
  Box,
  Text,
  Divider,
  Grid,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  LogIn,
  ShieldCheck,
  GraduationCap,
  Eye,
  EyeOff,
  BookOpen,
  Users,
  Calendar,
  Clock,
} from "lucide-react";
import { useAdminLoginMutation } from "./query";

const Login = () => {
  const [loading, setLoading] = React.useState(false);
  const { mutateAsync: AdminLogin, isPending } = useAdminLoginMutation();

  const form = useForm({
    initialValues: {
      email: "",
      password: "",
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const navigate = useNavigate();

  const handleLogin = async (values: { email: string; password: string }) => {
    setLoading(true);

    try {
      const response = await AdminLogin({
        email: values.email,
        password: values.password,
      });

      console.log("resonse", response);

      if (response.loginSuccess) {
        localStorage.setItem("login", "true");
        navigate("/");
      } else {
        form.setErrors({
          email: "Invalid email or password",
          password: "Invalid email or password",
        });
      }
    } catch (error) {
      console.error("Login failed:", error);
      form.setErrors({
        email: "Invalid email or password",
        password: "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      fluid
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        margin: 0,
      }}
    >
      <Container size="xl" w="100%" p="xl">
        <Paper
          withBorder
          shadow="md"
          p={{ base: "lg", md: "xl" }}
          radius="lg"
          style={{
            background: "white",
            maxWidth: "1000px",
            margin: "0 auto",
            border: "1px solid #e2e8f0",
          }}
        >
          <Grid columns={24} gutter={0}>
            {/* Left side - Form */}
            <Grid.Col span={{ base: 24, md: 12 }} p="xl">
              <Stack gap="xl">
                <Group gap="sm" justify="center" mb="md">
                  <Box
                    p={12}
                    style={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <GraduationCap size={32} color="white" />
                  </Box>
                  <Box>
                    <Text
                      fw={900}
                      size="xl"
                      style={{
                        letterSpacing: "-0.5px",
                      }}
                      c="indigo.7"
                    >
                      Appcube Hackathon Bootcamp
                    </Text>
                    <Text size="xs" c="dimmed" fw={500}>
                      Training Management System
                    </Text>
                  </Box>
                </Group>

                <Box>
                  <Title order={2} fw={800} mb={4} c="indigo.7">
                    Welcome Back
                  </Title>
                  <Text c="gray.6" mb="xl">
                    Sign in to your administrator account
                  </Text>
                </Box>

                <form onSubmit={form.onSubmit(handleLogin)}>
                  <Stack gap="md">
                    <TextInput
                      label={
                        <Group gap="xs">
                          <Mail size={14} />
                          <Text size="sm" fw={500}>
                            Email Address
                          </Text>
                        </Group>
                      }
                      placeholder="you@example.com"
                      leftSection={<Mail size={18} color="#3b82f6" />}
                      size="md"
                      radius="md"
                      withAsterisk
                      styles={{
                        input: {
                          border: "1px solid #e2e8f0",
                          transition: "all 0.2s",
                          "&:focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                          },
                        },
                      }}
                      {...form.getInputProps("email")}
                    />

                    <PasswordInput
                      label={
                        <Group gap="xs">
                          <Lock size={14} />
                          <Text size="sm" fw={500}>
                            Password
                          </Text>
                        </Group>
                      }
                      placeholder="••••••••"
                      leftSection={<Lock size={18} color="#3b82f6" />}
                      size="md"
                      radius="md"
                      withAsterisk
                      visibilityToggleIcon={({ reveal }) =>
                        reveal ? <EyeOff size={18} /> : <Eye size={18} />
                      }
                      styles={{
                        input: {
                          border: "1px solid #e2e8f0",
                          transition: "all 0.2s",
                          "&:focus": {
                            borderColor: "#3b82f6",
                            boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)",
                          },
                        },
                      }}
                      {...form.getInputProps("password")}
                    />

                    <Button
                      fullWidth
                      size="md"
                      radius="md"
                      type="submit"
                      loading={loading}
                      leftSection={<LogIn size={20} />}
                      style={{
                        background: "#3b82f6",
                        border: "none",
                        height: "48px",
                        fontSize: "16px",
                        fontWeight: 600,
                        marginTop: "1rem",
                      }}
                    >
                      Sign In
                    </Button>
                  </Stack>
                </form>

                <Text size="sm" c="gray.6" ta="center" mt="lg">
                  <ShieldCheck
                    size={14}
                    style={{ marginRight: "6px", verticalAlign: "middle" }}
                  />
                  Your credentials are securely encrypted
                </Text>
              </Stack>
            </Grid.Col>

            {/* Right side - Features */}
            <Grid.Col
              span={{ base: 24, md: 12 }}
              p={0}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                position: "relative",
                background: "#f8fafc",
              }}
            >
              <Box
                style={{
                  background: "#f8fafc",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "3rem 2rem",
                  borderLeft: "1px solid #e2e8f0",
                }}
              >
                <Box
                  style={{
                    width: "200px",
                    height: "200px",
                    background: "white",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "2rem",
                    border: "4px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <GraduationCap size={80} color="#3b82f6" />
                </Box>

                <Title order={3} fw={700} mb="md" c="indigo.7" ta="center">
                  Comprehensive Session Management
                </Title>

                <Stack gap="lg" ta="left" px="lg" w="100%">
                  <Paper p="md" withBorder style={{ background: "white" }}>
                    <Group gap="md">
                      <Box
                        p={8}
                        style={{
                          background: "#dbeafe",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Calendar size={20} color="#1d4ed8" />
                      </Box>
                      <Box>
                        <Text fw={600} size="sm" c="gray.8">
                          Schedule Sessions
                        </Text>
                        <Text size="xs" c="gray.6">
                          Plan and organize training sessions efficiently
                        </Text>
                      </Box>
                    </Group>
                  </Paper>

                  <Paper p="md" withBorder style={{ background: "white" }}>
                    <Group gap="md">
                      <Box
                        p={8}
                        style={{
                          background: "#fef3c7",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Users size={20} color="#d97706" />
                      </Box>
                      <Box>
                        <Text fw={600} size="sm" c="gray.8">
                          Manage Groups
                        </Text>
                        <Text size="xs" c="gray.6">
                          Organize students into study groups
                        </Text>
                      </Box>
                    </Group>
                  </Paper>

                  <Paper p="md" withBorder style={{ background: "white" }}>
                    <Group gap="md">
                      <Box
                        p={8}
                        style={{
                          background: "#dcfce7",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <BookOpen size={20} color="#059669" />
                      </Box>
                      <Box>
                        <Text fw={600} size="sm" c="gray.8">
                          Track Progress
                        </Text>
                        <Text size="xs" c="gray.6">
                          Monitor student learning and attendance
                        </Text>
                      </Box>
                    </Group>
                  </Paper>

                  <Paper p="md" withBorder style={{ background: "white" }}>
                    <Group gap="md">
                      <Box
                        p={8}
                        style={{
                          background: "#e0e7ff",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Clock size={20} color="#4f46e5" />
                      </Box>
                      <Box>
                        <Text fw={600} size="sm" c="gray.8">
                          Time Management
                        </Text>
                        <Text size="xs" c="gray.6">
                          Optimize session durations and schedules
                        </Text>
                      </Box>
                    </Group>
                  </Paper>
                </Stack>

                <Box
                  mt="2rem"
                  p="md"
                  style={{
                    background: "#f1f5f9",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    width: "100%",
                  }}
                >
                  <Text size="sm" ta="center" fw={500} c="gray.7">
                    Streamlined training management for modern educational
                    institutions
                  </Text>
                </Box>
              </Box>
            </Grid.Col>
          </Grid>
        </Paper>
      </Container>
    </Container>
  );
};

export default Login;
