import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

const projects = [
  {
    title: "BOP Mini Demo",
    description: "Demo de Testes no BOP",
    link: "https://github.com/bernardooduarte/bop-mini-demo",
  },
  {
    title: "MUI Demo App",
    description: "Demo de Material UI com React",
    link: "https://github.com/bernardooduarte/mui-demo",
  },
];

export default function App() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Bernardo Duarte</Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 8 }}>
        <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center" }}>
          <Avatar
            src="https://github.com/bernardooduarte.png"
            sx={{ width: 120, height: 120 }}
          />

          <Typography variant="h3" component="h1">
            Meu Portfólio GitHub
          </Typography>

          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: "600px" }}
          >
            Desenvolvedor criando projetos com React, Material UI, Storybook,
            GitHub e Vercel.
          </Typography>

          <Button
            variant="contained"
            startIcon={<GitHubIcon />}
            href="https://github.com/bernardooduarte"
            target="_blank"
          >
            Ver GitHub
          </Button>
        </Stack>

        <Grid container spacing={3} sx={{ mt: 6 }}>
          {projects.map((project) => (
            <Grid size={{ xs: 12, md: 6 }} key={project.title}>
              <Card>
                <CardContent>
                  <Typography variant="h5">{project.title}</Typography>
                  <Typography color="text.secondary" sx={{ my: 2 }}>
                    {project.description}
                  </Typography>
                  <Button href={project.link} target="_blank">
                    Ver projeto
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}