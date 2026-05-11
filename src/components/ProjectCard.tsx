import { Button, Card, CardContent, Typography } from "@mui/material";

type ProjectCardProps = {
  title: string;
  description: string;
  link: string;
};

export function ProjectCard({ title, description, link }: ProjectCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h5">{title}</Typography>
        <Typography color="text.secondary" sx={{ my: 2 }}>
          {description}
        </Typography>
        <Button href={link} target="_blank">
          Ver projeto
        </Button>
      </CardContent>
    </Card>
  );
}