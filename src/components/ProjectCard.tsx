import { Button, Card, CardActions, CardContent, Chip, Stack, Typography } from "@mui/material";

import type { Project } from "../projects";

export function ProjectCard({ title, description, stack, link }: Project) {
  return (
    <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" component="h2">
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ my: 2 }}>
          {description}
        </Typography>
        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
          {stack.map((item) => (
            <Chip key={item} label={item} size="small" />
          ))}
        </Stack>
      </CardContent>
      <CardActions>
        <Button href={link} target="_blank" rel="noreferrer" aria-label={`Ver código de ${title}`}>
          Ver código
        </Button>
      </CardActions>
    </Card>
  );
}
