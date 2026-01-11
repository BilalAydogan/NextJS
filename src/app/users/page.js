import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Avatar,
  Divider,
  Stack,
  Grid2,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default async function Page() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  return (
    <div>
      <h1>Users</h1>
      <Grid2 container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        {data.map((user) => (
          <Card sx={{ maxWidth: 600, mt: 4 }}>
            {/* Header */}
            <CardHeader
              avatar={
                <Avatar sx={{ bgcolor: "primary.main" }}>
                  <PersonIcon />
                </Avatar>
              }
              title={user.name}
              subheader={`@${user.username}`}
            />

            <CardContent>
              <Stack spacing={2}>
                {/* Contact Info */}
                <div>
                  <Typography variant="subtitle2" color="text.secondary">
                    İletişim
                  </Typography>
                  <Typography>Email: {user.email}</Typography>
                  <Typography>Telefon: {user.phone}</Typography>
                  <Typography>
                    Web:{" "}
                    <a href={`https://${user.website}`} target="_blank">
                      {user.website}
                    </a>
                  </Typography>
                </div>

                <Divider />

                {/* Address */}
                <div>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LocationOnIcon fontSize="small" />
                    <Typography variant="subtitle2" color="text.secondary">
                      Adres
                    </Typography>
                  </Stack>

                  <Typography>
                    {user?.address?.street}, {user?.address?.suite}
                  </Typography>
                  <Typography>
                    {user?.address?.city} / {user?.address?.zipcode}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Lat: {user?.address?.geo?.lat}, Lng:{" "}
                    {user?.address?.geo?.lng}
                  </Typography>
                </div>

                <Divider />

                {/* Company */}
                <div>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <BusinessIcon fontSize="small" />
                    <Typography variant="subtitle2" color="text.secondary">
                      Şirket
                    </Typography>
                  </Stack>

                  <Typography fontWeight={500}>
                    {user?.company?.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    "{user?.company?.catchPhrase}"
                  </Typography>
                  <Typography variant="caption">{user?.company?.bs}</Typography>
                </div>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Grid2>
    </div>
  );
}
