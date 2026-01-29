import React from 'react';
import { Card as MuiCard, CardContent, CardActions, CardHeader } from '@mui/material';

/**
 * MyCard - Custom card component wrapping Material UI Card
 * Part of the UI Core Library
 */
const MyCard = ({
  children,
  title,
  subtitle,
  actions,
  elevation = 2,
  sx = {},
  headerSx = {},
  contentSx = {},
  ...props
}) => {
  return (
    <MuiCard
      elevation={elevation}
      sx={{
        borderRadius: '12px',
        transition: 'all 0.3s ease',
        '&:hover': {
          elevation: 4,
          transform: 'translateY(-2px)',
        },
        ...sx,
      }}
      {...props}
    >
      {title && (
        <CardHeader
          title={title}
          subheader={subtitle}
          sx={{
            '& .MuiCardHeader-title': {
              fontSize: '1.25rem',
              fontWeight: 600,
            },
            ...headerSx,
          }}
        />
      )}
      <CardContent sx={contentSx}>{children}</CardContent>
      {actions && <CardActions sx={{ padding: '16px' }}>{actions}</CardActions>}
    </MuiCard>
  );
};

export default MyCard;
