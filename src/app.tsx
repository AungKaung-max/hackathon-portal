import "@mantine/core/styles.css";
import { MantineProvider,createTheme } from "@mantine/core";

import Router from "./router";

const theme = createTheme({
  primaryColor: 'indigo',
  fontFamily: 'Inter, sans-serif',
  defaultRadius: 'md',
});

function App() {
  return (

    <MantineProvider theme={theme}>
      <Router />
    </MantineProvider>
  );
}

export default App;
