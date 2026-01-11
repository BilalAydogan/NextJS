import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid2,
  Typography,
} from "@mui/material";
import Link from "next/link";
export default async function Page({ params }) {
  const { id } = await params;

  const response = await fetch("http://localhost:3000/api/blogs/" + id);
  const blog = await response.json();
  return (
    <Grid2 container>
      <Card sx={{ display: "flex", justifyContent: "space-around" }}>
        <CardMedia
          component="img"
          sx={{ width: "45%" }}
          image={`/img/${blog.img}`}
          alt=""
        ></CardMedia>
        <Box>
          <CardContent>
            <Typography component="div" variant="h6">
              {blog.name}
            </Typography>
            <Typography component="div" variant="subtitle1">
              {blog.description}
            </Typography>
          </CardContent>
        </Box>
      </Card>
    </Grid2>
  );
}
