import GitHubIcon from "@mui/icons-material/GitHub";
import { Avatar, Box, Button, Container, Grid, Stack, Typography } from "@mui/material";

import { ProjectCard } from "./components/ProjectCard";
import { projects } from "./projects";

export default function App() {
  return (
    <Container component="main" sx={{ py: 8 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={3} sx={{ alignItems: { sm: "center" } }}>
        <Avatar
          src="https://github.com/bernardooduarte.png"
          alt="Foto de Bernardo Duarte"
          sx={{ width: 96, height: 96 }}
        />
        <Box>
          <Typography variant="h3" component="h1">
            Bernardo Duarte
          </Typography>
          <Typography color="text.secondary" sx={{ my: 1 }}>
            Desenvolvedor full stack e estudante de Sistemas de Informação no IF Sudeste MG.
          </Typography>
          <Button
            startIcon={<GitHubIcon />}
            href="https://github.com/bernardooduarte"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </Button>
        </Box>
      </Stack>

      <Grid container spacing={3} sx={{ mt: 5 }}>
        {projects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.title}>
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
