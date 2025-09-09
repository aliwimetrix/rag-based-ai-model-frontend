import { Typography } from "@mui/material"


type TCustomHeadingLayout<T> = {
    heading: T
}

export const CustomHeadingLayout = <T extends string>({ heading }: TCustomHeadingLayout<T>) => {
  return (
    <Typography
            variant="h4"
            sx={{
              mb: 2,
              textAlign: 'center',
              background: "linear-gradient(90deg,#1976d2,#42a5f5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            {heading}
          </Typography>
  )
}

